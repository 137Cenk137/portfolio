# Cenk Kıran — portfolio

Personal engineering portfolio for [cenkkiran.com](https://cenkkiran.com).

## Develop

```bash
bun install
bun run dev
```

Open [http://localhost:3000](http://localhost:3000). `/` redirects to `/en`.

## Environment

Copy `.env.example` to `.env.local` and fill in:

- `RESEND_API_KEY`
- `RESEND_FROM_EMAIL` — a sender on a verified `cenkkiran.com` domain
- `CONTACT_TO_EMAIL` — defaults to `cenk33m@gmail.com`
- `NEXT_PUBLIC_SITE_URL` — `https://cenkkiran.com`
- `GOOGLE_SITE_VERIFICATION` — optional Search Console token

## Deploy on Coolify

Build with the included Dockerfile. It uses Bun 1.4.5 because Next.js 16 production builds fail on Bun 1.3.x in Linux containers. The runner image installs `curl` so Coolify HTTP health checks can run.

Attach these domains to the same Coolify application:

- `https://cenkkiran.com` — canonical
- `https://www.cenkkiran.com` — redirects to apex
- `https://kimdir.cenkkiran.com` — redirects to apex

Set `NEXT_PUBLIC_SITE_URL=https://cenkkiran.com`, then redeploy.

Healthcheck path: `/api/health`

- Method: `GET`
- Scheme: `http`
- Host: `localhost`
- Port: `3000`
- Path: `/api/health`

## Cloudflare

This app is deployed on Coolify. Cloudflare is DNS and proxy, not a second app host.

1. Point `cenkkiran.com`, `www`, and optionally `kimdir` to the Coolify server.
2. Proxy status: Proxied.
3. SSL/TLS mode: Full (strict).
4. Origin certificate must be valid for every attached hostname. A 526 means Cloudflare cannot complete SSL with Coolify.
5. Optional: Cloudflare redirect rule from `www` to apex. The app already redirects `www` and `kimdir` to `https://cenkkiran.com`.
