# LUMORA security baseline

## Implemented in this scaffold
- Helmet security headers and a restrictive baseline Content Security Policy.
- Exact-origin CORS allowlist with credentials.
- Request body size limits and schema validation using Zod.
- MongoDB operator sanitization and Mongoose schema constraints.
- Rate limiting on API, authentication and enquiry endpoints.
- Argon2id password hashing.
- HttpOnly, Secure-in-production, SameSite=Strict session cookies.
- Short-lived access JWTs and server-side refresh-session hashes.
- CSRF double-submit token required on state-changing auth routes.
- Role checks for admin product creation and enquiry listing.
- Generic login and password-reset responses.
- Password reset token stored as a SHA-256 hash, expires and is single-use.
- Session invalidation on password reset.
- No browser localStorage token persistence.
- Non-root API container and private MongoDB network.

## Required before production
1. Implement refresh-session rotation/reuse detection and revoke all sessions when token reuse is detected.
2. Configure a real transactional email provider; do not expose reset tokens in production logs.
3. Add email verification, MFA/passkeys for administrators, account recovery controls and admin step-up authentication.
4. Add distributed rate limiting (Redis-backed) and bot protection at the edge/WAF.
5. Add audit events to durable append-only storage; alert on admin changes, credential stuffing and unusual access.
6. Configure production TLS, HSTS at the reverse proxy, secure DNS, WAF and strict origin policy.
7. Use a dedicated least-privilege MongoDB application user, TLS to MongoDB, encrypted backups and tested restores.
8. Add dependency/SCA scanning, secret scanning, SAST, DAST, SBOM generation and signed build artifacts in CI.
9. Add security tests for authorization boundaries, CSRF, XSS, injection, brute force, reset-token replay and session revocation.
10. Add privacy policy, retention schedule, consent and applicable Indian data-protection compliance review.
11. Configure trusted proxy addresses precisely before enabling `trust proxy`; current sample assumes one trusted proxy in production.
12. Review CSP and remove any allowances not required by the deployed frontend.

## Important notes
This is a starter implementation, not a penetration-tested or production-certified system. Security depends on deployment configuration, secrets, email delivery, database permissions, monitoring and ongoing patching.
