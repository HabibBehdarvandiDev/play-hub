# PlayHub - Modern Internet & Gaming Cafe Management System

PlayHub is a full-featured web application designed for managing internet/gaming cafes (game centers).
It supports PC bookings, real-time play sessions, wallet & payments, tournaments, loyalty tiers, support tickets, maintenance logs, and more.

Built with Next.js 15 (App Router), Prisma ORM, MySQL, Tailwind CSS, and modern authentication patterns.

## Core Features

- Hybrid authentication (email/password + OAuth: Google, Discord, etc.)
- Role-based access control (RBAC) + attribute-based access control (ABAC)
- Wallet system with Iranian payment gateways (Zarinpal, Novinopay)
- Tiered PC configurations with variable hourly rates (based on GPU/CPU/RAM)
- Real-time PC monitoring (CPU, RAM, GPU, network usage)
- Prepaid & postpaid bookings + active play sessions
- Tournament system (registration, brackets, matches, prizes)
- Dynamic loyalty tiers (Bronze → Platinum) with multipliers & perks
- Referral system with rewards
- Support tickets with threaded messages & attachments
- Admin tasks & PC maintenance logs
- Announcements & in-app user notifications
- API token system for secure integrations
- Full audit logging for critical actions

## Tech Stack

- Frontend & Backend: Next.js 15 (App Router + Server Components)
- Styling: Tailwind CSS
- Database: MySQL 8+ (via Prisma ORM)
- Authentication: Auth.js / NextAuth.js (credentials + OAuth)
- Payments: Zarinpal / Novinopay
- UUID handling: BINARY(16) in MySQL with string conversion helpers
- Real-time (optional): WebSockets / Pusher / Socket.io
- Deployment: Vercel (frontend/API) + PlanetScale/Railway/Fly.io (database)

## Project Structure

play-hub/
├── app/                    Next.js App Router (pages & layouts)
│   ├── api/                API routes
│   ├── dashboard/          Protected user/admin pages
│   └── layout.tsx
├── lib/                    Shared utilities & helpers
│   ├── prisma.ts           Prisma client instance
│   ├── uuid-utils.ts       UUID ↔ BINARY(16) conversion
│   └── auth.ts             Auth helpers
├── prisma/                 Prisma schema & migrations
│   └── schema.prisma
├── components/             Reusable UI components
├── types/                  TypeScript shared types
├── public/                 Static assets
└── README.md

## Getting Started

### Prerequisites

- Node.js 20+
- MySQL 8+ (local, PlanetScale, Railway, etc.)
- npm / yarn / pnpm

### Installation

1. Clone the repo
   git clone https://github.com/yourusername/play-hub.git
   cd play-hub

2. Install dependencies
   npm install
   # or yarn install / pnpm install

3. Copy env file
   cp .env.example .env

4. Fill in .env (important keys)
   DATABASE_URL="mysql://user:password@localhost:3306/play-hub?..."
   NEXTAUTH_SECRET=super-long-random-secret
   NEXTAUTH_URL=http://localhost:3000
   ZARINPAL_MERCHANT_ID=...
   # Add any other gateway keys

5. Sync schema to database
   npx prisma db push
   # or use migrations: npx prisma migrate dev --name init

6. (Optional) Seed initial data
   npx ts-node prisma/seed.ts

7. Start development server
   npm run dev

   → Open http://localhost:3000

## Available Scripts

- npm run dev          → start development server
- npm run build        → create production build
- npm run start        → run production build
- npx prisma studio    → open visual database editor
- npx prisma db push   → sync Prisma schema to DB
- npx prisma migrate dev → create & apply migration

## Deployment

- Frontend + API: Vercel (recommended)
- Database: PlanetScale (serverless MySQL), Railway, Neon, Supabase, or self-hosted
- Set all .env variables in Vercel dashboard
- Add build command: prisma generate && prisma db push (or migrate)

## Security Notes

- Never commit .env or secrets
- Use strong NEXTAUTH_SECRET
- Rate-limit login, top-up, booking endpoints
- Validate all inputs (Zod recommended)
- Audit logs capture admin changes
- Use prepared statements (Prisma handles this)

## Contributing

Feel free to open issues or submit pull requests.
For major changes, please discuss in an issue first.

## License

MIT License

Built with ❤️ for gaming cafe owners and players.
