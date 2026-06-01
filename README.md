# FlowReach — Sales & Customer Automation

AI-powered customer acquisition and communication platform for SMEs. Built with **Next.js 16**, **Prisma (SQLite)**, **Auth.js**, and **OpenAI** (optional).

## What's included (production-ready demo)

| Module | Features |
|--------|----------|
| **Auth** | Email/password login, protected dashboard, JWT sessions |
| **CRM** | Leads, pipeline statuses, AI lead scoring, notes, tags |
| **Conversations** | Multi-channel inbox, manual + AI replies, suggest/auto-reply |
| **Campaigns** | Activate, pause, complete campaigns with metrics |
| **Appointments** | Book demos linked to leads |
| **AI Agents** | Toggle calling / WhatsApp / follow-up agents |
| **Webhooks** | WhatsApp Cloud API + Twilio inbound (ready for real keys) |
| **Demo tools** | Simulate inbound messages from Settings |

Without API keys, the app runs in **demo AI mode** (smart canned responses + heuristic scoring).

## Quick start

```bash
cd sales-automation
npm install
npm run db:setup    # creates SQLite DB + seeds demo data
npm run dev
```

| URL | Purpose |
|-----|---------|
| http://localhost:3000 | Marketing site |
| http://localhost:3000/login | Sign in |
| http://localhost:3000/dashboard | App (after login) |

### Demo credentials

- **Email:** `demo@flowreach.app`
- **Password:** `demo1234`

## Environment variables

Copy `.env.example` to `.env` (a working `.env` is created on setup):

```bash
DATABASE_URL="file:./dev.db"
AUTH_SECRET="your-32-char-secret"
NEXTAUTH_URL="http://localhost:3000"

# Optional — enables live AI & external channels
OPENAI_API_KEY=
TWILIO_ACCOUNT_SID=
TWILIO_AUTH_TOKEN=
TWILIO_PHONE_NUMBER=
WHATSAPP_VERIFY_TOKEN=flowreach_verify_token
WHATSAPP_ACCESS_TOKEN=
```

Restart the dev server after changing `.env`.

## Try the full flow (no external APIs)

1. Sign in with demo credentials.
2. Open **Settings → Simulate inbound message** — send a WhatsApp test message.
3. Open **Conversations** — see the thread; if Maya (WhatsApp agent) is enabled, an **AI auto-reply** is sent.
4. Use **AI suggest reply** or **Send as AI** on any thread.
5. **Leads** → open a lead → **AI rescore**.
6. **Appointments** → **Book appointment**.
7. **Campaigns** → **Activate** / **Pause** a campaign.

## Webhooks (when you add real keys)

| Endpoint | Service |
|----------|---------|
| `GET/POST /api/webhooks/whatsapp` | Meta WhatsApp Cloud API |
| `POST /api/webhooks/twilio` | Twilio SMS/voice inbound |

WhatsApp verification uses `WHATSAPP_VERIFY_TOKEN` (default: `flowreach_verify_token`).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Run production build |
| `npm run db:setup` | Push schema + seed database |
| `npm run db:seed` | Re-seed demo data |

## Project structure

```
prisma/schema.prisma   # SQLite models
prisma/seed.ts         # Demo workspace + data
src/auth.ts            # Auth.js config
src/middleware.ts      # Protect /dashboard
src/lib/data/store.ts # Data access layer
src/lib/ai/            # OpenAI + demo fallbacks
src/app/api/           # Webhooks + demo inbound API
```

## Deploy notes

1. Switch `DATABASE_URL` to PostgreSQL for production.
2. Set a strong `AUTH_SECRET`.
3. Add `OPENAI_API_KEY`, Twilio, and WhatsApp env vars.
4. Point Meta/Twilio webhooks to your deployed URLs.

## Tech stack

- Next.js 16 (App Router, Server Actions)
- Prisma 5 + SQLite
- Auth.js (NextAuth v5) credentials provider
- Tailwind CSS 4
- OpenAI SDK (optional)
