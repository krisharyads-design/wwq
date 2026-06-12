# MALTOS

MALTOS is a futuristic luxury 3D e-commerce platform built with Next.js 15, React 19, TypeScript, Tailwind CSS, React Three Fiber, Drei, Framer Motion, GSAP, Auth.js, Prisma, and payment route foundations for Stripe, Razorpay, and PayPal.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production build

```bash
npm run build
```

## Environment

Copy `.env.example` to `.env` and fill:

- `DATABASE_URL`
- `AUTH_SECRET`
- OAuth provider credentials
- Stripe, Razorpay, and PayPal credentials

## Database

```bash
npm run prisma:generate
npm run prisma:migrate
```

## Deploy

The app is Vercel-ready as a Next.js project. Add the environment variables in Vercel before using live auth, database, booking, and payment APIs.
