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
