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

Build with the included Dockerfile, or use Nixpacks with Bun:

- Install: `bun install`
- Build: `bun run build`
- Start: `bun run start`

Set the environment variables above, then attach `kimdir.cenkkiran.com`.
