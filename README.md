# Cenk Kıran — portfolio

Personal engineering portfolio for [kimdir.cenkkiran.com](https://kimdir.cenkkiran.com).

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
- `NEXT_PUBLIC_SITE_URL` — `https://kimdir.cenkkiran.com`
- `GOOGLE_SITE_VERIFICATION` — optional Search Console token

## Deploy on Coolify

Build with the included Dockerfile. It uses Bun 1.4.5 because Next.js 16 production builds fail on Bun 1.3.x in Linux containers.

Nixpacks is also possible if the Coolify host Bun is 1.4 or newer:

- Install: `bun install`
- Build: `bun run build`
- Start: `bun server.js` after a standalone build, or `bun run start`

Set the environment variables above, then attach `kimdir.cenkkiran.com`.

Healthcheck path: `/api/health`

Coolify HTTP health checks run inside the container and need `curl` or `wget`. The runner image installs `curl`. In Coolify set:

- Method: `GET`
- Scheme: `http`
- Host: `localhost`
- Port: `3000`
- Path: `/api/health`
