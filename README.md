# Mandir System — Shri Padmavatipuri Dham, Panna

Bilingual (हिंदी / English) temple website. Content comes from the original padmavatipuridham.org export.

## Run locally
Open a separate PowerShell terminal for each service:

```powershell
# Terminal 1: frontend on http://localhost:5173
cd frontend
npm install
npm run dev
```

```powershell
# Terminal 2: API gateway on http://localhost:8080
cd gateway
npm install
npm start
```

```powershell
# Terminal 3: donation API
cd services/donation-service
npm install
# Optional Sandbox checkout credentials (set them in this terminal only)
$env:CASHFREE_ENVIRONMENT = "sandbox"
$env:CASHFREE_APP_ID = "your_sandbox_app_id"
$env:CASHFREE_SECRET_KEY = "your_sandbox_secret_key"
$env:PUBLIC_APP_URL = "http://localhost:5173"
$env:DONATION_ALLOWED_ORIGINS = "http://localhost:5173,http://localhost:3000"
npm start
```

```powershell
# Terminal 4: contact form (optional)
cd services/notification-service
npm install
npm start
```

Contact form emails need SMTP_HOST / SMTP_USER / SMTP_PASS on notification-service.
For the complete Docker deployment, copy `.env.example` to `.env` and run
`docker compose up --build` from the project root.

## Cashfree donations
Online donations use Cashfree hosted Checkout. Copy `.env.example` to `.env`, then set
`CASHFREE_APP_ID` and `CASHFREE_SECRET_KEY` from the Cashfree **Sandbox** dashboard.
Do not commit `.env` or share these credentials in chat. The application defaults to
Sandbox mode; it does not switch to production unless `CASHFREE_ENVIRONMENT=production`
is explicitly set.

Set `PUBLIC_APP_URL` to the public frontend origin and include that origin in
`DONATION_ALLOWED_ORIGINS`. For local Docker, the defaults use `http://localhost:3000`.
For Vite development, set `PUBLIC_APP_URL=http://localhost:5173` and include
`http://localhost:5173` in `DONATION_ALLOWED_ORIGINS` in the donation-service process
environment. Production requires HTTPS and the production app ID/secret, a whitelisted
Cashfree domain, and matching production origins. Restart the donation service after
changing environment values.

## Status
Done: frontend (Home, Temples, Kamdar Lineage, Gallery, Donate, Contact), language switch, gateway, notification-service, Cashfree donation service.
Stubs (health endpoint only): auth, user, temple, booking, event, gallery, blog, search, audit, admin.
