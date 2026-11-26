# Architecture

```text
Browser / Angular SPA
   | HTTPS + SameSite cookies + CSRF header
   v
Reverse proxy / WAF / TLS termination
   | strict origin allowlist
   v
Express API
   |-- Auth and session service
   |-- Product catalogue API
   |-- Enquiry API
   |-- Validation / authorization / audit hooks
   v
MongoDB (private network, least-privilege credentials)
```

## Suggested next increments
- Product detail pages, product variants, price-on-request and downloadable datasheets.
- Dealer onboarding with approval workflow and separate dealer permissions.
- Admin dashboard with audit history, product media management and enquiry pipeline.
- Product image storage in object storage with signed upload URLs and malware scanning.
- Transactional email templates, verification and password recovery.
- Search indexing and analytics with privacy controls.
