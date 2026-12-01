# PC Parts Depot

An online shop for PC components (graphics cards, processors, memory, storage and more), built with Next.js, TypeScript and MongoDB. Customers can browse by category, search, add parts to a cart, check out with PayPal and track their orders. Admins get a dashboard with sales charts and can manage orders.

> This started from a Next.js e-commerce course project (cart, checkout, auth and PayPal flow). I then extended it with the admin dashboard and order management, search, category navigation, the hero carousel, dark mode and the PC parts catalogue.

## Features

**Shop**
- Product listing, product pages and category sidebar navigation
- Search box
- Hero carousel of featured products
- Shopping cart with quantity changes, saved in local storage (Zustand)
- Light and dark themes, responsive layout

**Checkout and accounts**
- Registration and sign-in with NextAuth (v5), passwords hashed with bcrypt
- Shipping address and payment method steps
- PayPal payments (sandbox mode for the demo, so no real money changes hands)
- Order details and order history pages, plus a user profile page

**Admin**
- Admin-only routes protected by middleware
- Dashboard with sales and order charts (Chart.js)
- Orders list, with "mark as delivered"

## Tech stack

Next.js 14 (App Router) · React 18 · TypeScript · MongoDB with Mongoose · NextAuth v5 · PayPal REST API · Zustand · SWR · React Hook Form · Tailwind CSS with daisyUI · Chart.js · Vercel

## Running it locally

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev
```

Open http://localhost:3000.

### Environment variables

| Variable | What it's for |
|---|---|
| `MONGODB_URI` | MongoDB connection string (MongoDB Atlas free tier works) |
| `AUTH_SECRET` | Secret used by NextAuth to sign sessions |
| `PAYPAL_API_URL` | `https://api-m.sandbox.paypal.com` for sandbox testing |
| `PAYPAL_CLIENT_ID` | PayPal sandbox app client ID |
| `PAYPAL_APP_SECRET` | PayPal sandbox app secret |
| `NEXT_PUBLIC_APP_NAME` | Shop name shown in the UI |
| `NEXT_PUBLIC_APP_DESC` | Short description used in the page metadata |

Never commit real values. `.env` and `.env*.local` are already in `.gitignore`.

### Demo data

`lib/data.ts` holds the sample catalogue and two demo users:

| Email | Password | Role |
|---|---|---|
| admin@example.com | 123456 | Admin |
| user@example.com | 123456 | Customer |

These are for local testing only. Change them before using the shop with real data.

Product images are simple illustrations made for this demo, not photos of the real products.
