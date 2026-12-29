# Prowider (core)

## Setup (PowerShell 5.1)
    Copy-Item .env.example .env   # then edit .env
    npm install
    npx prisma migrate dev --name init
    npm run seed
    npm run dev

Customer form: /request-service. Sign in: /login (admin from ADMIN_EMAIL / ADMIN_PASSWORD).

## API
- POST /api/register: provider sign-up (pending approval)
- PATCH /api/admin/users/{userId} `{"providerId":1}`: admin approves and links (find userId with `npx prisma studio`)
- POST /api/leads: public enquiry; GET: admin sees all, provider sees own

## Allocation and concurrency
One transaction locks the lead and candidate providers (in id order), checks quota, rotates a stored cursor and writes 3 assignments, or leaves the lead PENDING. Quota months are UTC.

## Not built yet
Dashboards, landing, register, password reset and unauthorized pages, test tools, SSE, subscriptions, webhooks, notifications and retry, Tailwind, remember-me, database/integration tests, OpenAPI, Render guide.

## Rate limiting limits
Counters live in one server process: they reset on restart and are not shared between instances. Public routes key on `x-forwarded-for`, which can be faked without a trusted proxy. Login keys on email, so others can temporarily block an account.
