# LUMORA — Full-stack lighting platform starter

A monorepo starter for the LUMORA LED lighting website and commerce platform.

## Stack
- Angular 22 standalone frontend, strict TypeScript, functional HTTP interceptor and route guards.
- Node.js 26 LTS, Express 5 API.
- MongoDB + Mongoose.
- Argon2id password hashing, signed short-lived access tokens, server-side refresh session records, HttpOnly cookies and CSRF header validation.
- Zod request validation, Helmet, CORS allowlist, rate limits and Mongo operator sanitization.

Version guidance checked 19 November 2026:
- Angular 22 is the current active major release line.
- Node.js 26 is Active LTS. Do not use Node 27 Alpha in production.
- Pin exact dependency versions and update them through a reviewed lockfile before deployment.

## Requirements
- Node.js 26 LTS and npm
- MongoDB 8.x (or managed MongoDB service)

## Run locally
1. Copy `apps/api/.env.example` to `apps/api/.env`.
2. Generate three independent secrets, each at least 32 random bytes:
   `node -e "console.log(require('node:crypto').randomBytes(48).toString('base64url'))"`
3. Set `MONGODB_URI`, `WEB_ORIGIN`, and the secrets in `.env`.
4. Install dependencies from the repository root: `npm install`.
5. Start MongoDB locally.
6. Start API: `npm run dev:api`.
7. In another terminal, run `npm --workspace apps/web install` and `npm --workspace apps/web start`.
8. Open `http://localhost:4200`.

## Routes
Frontend:
- `/` home
- `/about`, `/products`, `/solutions`, `/projects`, `/contact`
- `/login`, `/register`, `/forgot-password`, `/reset-password`
- `/account` authenticated sample route
- `/admin` admin-only sample route

API:
- `GET /health`
- `GET /api/auth/csrf`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/refresh`
- `POST /api/auth/logout`
- `GET /api/auth/me`
- `POST /api/auth/forgot-password`
- `POST /api/auth/reset-password`
- `GET /api/products`
- `POST /api/products` (admin)
- `POST /api/enquiries`
- `GET /api/enquiries` (admin)
- `GET /api/categories`
- `POST /api/categories` (admin)
- `GET /api/applications`
- `POST /api/applications` (admin)
- `GET /api/wattage`
- `POST /api/wattage` (admin)
- `GET /api/colorTemperature`
- `POST /api/colorTemperature` (admin)

## Before production
Read `docs/SECURITY.md`. This repository is a development scaffold. It is not production-ready or penetration-tested. In particular, configure email delivery, token rotation/reuse detection, MFA/passkeys for privileged users, Redis-backed rate limits, durable audit logging, CI security scanning, TLS, backups and deployment secrets. Create the first admin using a controlled one-time provisioning script; never expose public admin registration.
