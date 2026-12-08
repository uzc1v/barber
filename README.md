# BARBER — Professional Barber Platform

Premium, multi-user barber booking platform built with **vanilla HTML5, CSS3 and JavaScript**.  
Luxury Dark UI (Black + Gold). Fully responsive. Demo mode works offline with localStorage.

## Features

- **Home** — Hero, featured barbers, popular services, how it works, reviews, stats
- **Barber search** — Filters by name, city, rating, price, verified status + sorting
- **Barber profiles** — Bio, services, portfolio, working hours, reviews, book CTA
- **Online booking** — Multi-step: service → date → time → confirm (slot conflict check)
- **Customer dashboard** — Bookings history, cancel, profile edit
- **Barber dashboard** — Accept/reject/complete bookings, stats, services
- **Super Admin panel** — Manage barbers (verify/block), customers, bookings, services, reviews
- **Auth** — Register / Login / Logout with roles: Customer, Barber, Admin
- **i18n** — Uzbek, Russian, English
- **Responsive** — Mobile-first, hamburger menu, adaptive grids & dashboards
- **Demo data** — Seeded automatically on first load

## Demo accounts

| Role     | Email                 | Password    |
|----------|-----------------------|-------------|
| Admin    | admin@barberly.uz     | admin123    |
| Barber   | rustam@barberly.uz    | barber123   |
| Customer | ali@example.com       | customer123 |

## Quick start

1. Unzip `BARBERLY.zip`
2. Open `index.html` in a modern browser  
   **or** serve with any static server:

```bash
# Python
python -m http.server 8080

# Node
npx serve .

# VS Code Live Server, etc.
```

3. Navigate to `http://localhost:8080`

> Because the project uses ES modules (`type="module"`), opening via `file://` may be blocked by browser CORS. Prefer a local server.

## Project structure

```
BARBERLY/
├── index.html              # Home
├── barbers.html            # Search & filters
├── barber-profile.html     # Individual profile
├── booking.html            # Booking flow
├── login.html
├── register.html
├── dashboard.html          # Customer dashboard
├── admin/
│   └── index.html          # Super Admin panel
├── barber/
│   └── dashboard.html      # Barber dashboard
├── css/
│   ├── main.css            # Entry (imports all)
│   ├── variables.css
│   ├── base.css
│   ├── components.css
│   ├── layout.css
│   ├── home.css
│   ├── pages.css
│   └── animations.css
├── js/
│   ├── app.js              # Bootstrap
│   └── modules/
│       ├── config.js
│       ├── demoData.js
│       ├── storage.js
│       ├── auth.js
│       ├── booking.js
│       ├── i18n.js
│       └── ui.js
├── assets/
│   ├── images/
│   └── icons/
└── README.md
```

## Supabase / Firebase (production)

The architecture is ready for a real backend. Demo mode uses `localStorage`.

### Supabase setup (recommended)

1. Create a project at [supabase.com](https://supabase.com)
2. Enable Email Auth
3. Create tables, for example:

```sql
-- profiles (extends auth.users)
create table profiles (
  id uuid references auth.users primary key,
  name text,
  phone text,
  role text check (role in ('customer','barber','admin')) default 'customer',
  avatar_url text,
  created_at timestamptz default now()
);

-- barbers, services, bookings, reviews ...
-- Add RLS policies so only the correct roles can read/write
```

4. In `js/modules/config.js`:

```js
demoMode: false,
supabase: {
  url: 'https://YOUR_PROJECT.supabase.co',
  anonKey: 'YOUR_ANON_KEY',  // public anon key only
}
```

5. Replace storage/auth calls with Supabase client methods.  
   **Never** put the service_role key in frontend code.

### Role-based access

- Frontend redirects by role after login.
- Critical actions (booking slot check, status changes, admin operations) are designed to be validated server-side.
- In demo mode validation is client-side for convenience; in production move it to Edge Functions / RLS.

## Deploy

- **Netlify / Vercel / GitHub Pages**: deploy the folder as a static site.
- Set the publish directory to the project root (where `index.html` lives).
- No build step required.

## Tech notes

- No React/Vue/Angular — pure vanilla JS modules
- CSS custom properties for theming
- Mobile-first responsive layout
- Smooth scroll-reveal and micro-interactions
- Accessible focus states and semantic HTML

## License

MIT — free to use and modify for commercial or personal projects.

---

**BARBERLY** — Find Your Perfect Barber.
