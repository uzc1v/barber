/**
 * Booking system logic
 */

import CONFIG from './config.js';
import { getBookings, saveBookings, getBarbers, getServices } from './storage.js';
import { getCurrentUser } from './auth.js';


/** Local YYYY-MM-DD (avoid UTC shift from toISOString) */
export function localDateStr(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}


export function getAvailableSlots(barberId, dateStr) {
  const barbers = getBarbers();
  const barber = barbers.find(b => b.id === barberId);
  if (!barber || !barber.workingHours) return [];

  const date = new Date(dateStr + 'T00:00:00');
  const dayKeys = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  const dayKey = dayKeys[date.getDay()];
  const hours = barber.workingHours[dayKey];
  if (!hours) return [];

  const bookings = getBookings().filter(
    b => b.barberId === barberId && b.date === dateStr && ['pending', 'confirmed'].includes(b.status)
  );
  const bookedTimes = new Set(bookings.map(b => b.time));

  const slots = [];
  const [openH, openM] = hours.open.split(':').map(Number);
  const [closeH, closeM] = hours.close.split(':').map(Number);
  let current = openH * 60 + openM;
  const end = closeH * 60 + closeM;
  const duration = CONFIG.slotDuration;

  const now = new Date();
  const isToday = dateStr === localDateStr(now);
  const leadMinutes = CONFIG.bookingLeadHours * 60;

  while (current + duration <= end) {
    const h = Math.floor(current / 60);
    const m = current % 60;
    const time = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
    let available = !bookedTimes.has(time);

    if (isToday) {
      const slotMinutes = h * 60 + m;
      const nowMinutes = now.getHours() * 60 + now.getMinutes();
      if (slotMinutes < nowMinutes + leadMinutes) available = false;
    }

    slots.push({ time, available });
    current += duration;
  }
  return slots;
}

export function createBooking({ barberId, serviceId, date, time, customerName, customerPhone, notes = '' }) {
  const user = getCurrentUser();
  const services = getServices();
  const service = services.find(s => s.id === serviceId);
  if (!service) return { success: false, error: 'Service not found' };

  // Server-side style check: slot still free?
  const slots = getAvailableSlots(barberId, date);
  const slot = slots.find(s => s.time === time);
  if (!slot || !slot.available) {
    return { success: false, error: 'Bu vaqt band. Boshqa vaqt tanlang.' };
  }

  const bookings = getBookings();
  const id = 'bk-' + Date.now();
  const booking = {
    id,
    customerId: user?.id || null,
    customerName: customerName || user?.name || '',
    customerPhone: customerPhone || user?.phone || '',
    barberId,
    serviceId,
    date,
    time,
    status: 'pending',
    price: service.price,
    createdAt: new Date().toISOString(),
    notes,
  };
  bookings.push(booking);
  saveBookings(bookings);
  return { success: true, booking };
}

export function updateBookingStatus(bookingId, status, actorRole) {
  const allowed = {
    barber: ['confirmed', 'cancelled', 'completed'],
    admin: ['confirmed', 'cancelled', 'completed', 'pending'],
    customer: ['cancelled'],
  };
  if (!allowed[actorRole]?.includes(status)) {
    return { success: false, error: 'Permission denied' };
  }

  const bookings = getBookings();
  const idx = bookings.findIndex(b => b.id === bookingId);
  if (idx === -1) return { success: false, error: 'Booking not found' };

  // Customer can only cancel their own pending/confirmed
  if (actorRole === 'customer') {
    const user = getCurrentUser();
    if (bookings[idx].customerId !== user?.id) {
      return { success: false, error: 'Permission denied' };
    }
    if (!['pending', 'confirmed'].includes(bookings[idx].status)) {
      return { success: false, error: 'Cannot cancel this booking' };
    }
  }

  bookings[idx].status = status;
  bookings[idx].updatedAt = new Date().toISOString();
  saveBookings(bookings);
  return { success: true, booking: bookings[idx] };
}

export function getBookingsForUser(userId, role) {
  const bookings = getBookings();
  if (role === 'admin') return bookings;
  if (role === 'barber') return bookings.filter(b => b.barberId === userId);
  return bookings.filter(b => b.customerId === userId);
}