# Portfolio platform roadmap

Personal engineering portfolio for Cenk Kıran. Domain: `https://cenkkiran.com`. Hosting: Coolify. Cloudflare is DNS and proxy.

This file tracks locked decisions, phase status, and remaining assumptions. Update it as phases complete.

## Identity

Electrical and electronics engineering student focused on embedded systems and signal processing. Software supports that work. The site stays a personal engineering portfolio; later content and tools should strengthen the portfolio.

## Phase status

| Phase | Name | Status |
| --- | --- | --- |
| 1 | Multi-page portfolio foundation | Complete |
| 2 | Content engine (MDX, articles, learning paths) | Not started |
| 3 | Engineering calculators | Not started |
| 4 | Uses, affiliate, optional collaboration content | Not started |
| 5 | Accounts, saved calculations, payments | Not started |
| 6 | Measurement and conversion optimization | Not started |

## Phase 1 locked decisions

- First delivery is Phase 1 only: a publishable multi-page portfolio.
- Stack: Next.js App Router. The previous Vite SPA is migrated.
- Visual language stays: IBM Plex, existing color tokens, theme toggle, 3D bench hero.
- Homepage keeps the 3D hero, then a short intro and selected projects.
- Full case studies: Cibik and smart plant monitoring. Truth or Dare AI, PromptSharper, and the planned DSP project stay as cards.
- Services page lists five offerings without prices: project idea consulting, mobile SaaS, automation, electrical and electronics, and embedded systems with signal processing. Contact collects internship, project, and collaboration requests.
- Default language is English. The TR/EN control switches to the same page in the other locale.
- Contact form sends mail through Resend to `cenk33m@gmail.com`.
- Measurement in Phase 1: technical SEO and Google Search Console. PostHog waits for Phase 2.
- Case study copy is drafted from existing site descriptions and will be edited later.

## Phase 1 information architecture

- `/` redirects to `/en`
- `/en`, `/tr` — home
- `/en/about`, `/tr/about` — story and experience
- `/en/projects`, `/tr/projects` — project list
- `/en/projects/cibik`, `/tr/projects/cibik`
- `/en/projects/smart-plant-monitoring`, `/tr/projects/smart-plant-monitoring`
- `/en/services`, `/tr/services` — service catalog
- `/en/contact`, `/tr/contact`

URL path segments stay in English. Only the page content is translated.

## Later phases (not in current build)

- Phase 2: MDX content system, `/engineering`, learning paths, first articles
- Phase 3: voltage divider and related engineering calculators
- Phase 4: `/uses`, affiliate disclosures
- Phase 5: user accounts, saved calculations, paid features
- Phase 6: SEO and conversion review from real data

## Remaining assumptions

- Experience lives on the About page.
- Empty GitHub, LinkedIn, CV, university, and city fields stay hidden.
- Gradiqa is not part of this site.
- Truth or Dare AI and PromptSharper remain listed without leading the identity.
- Resend needs a verified sender on `cenkkiran.com`. Until that is configured, the form reports a delivery error.
- Search Console verification is completed in the Google account after deploy; the app can emit a verification meta tag from env.
- 3D model credits stay in the footer.
- Phase 1 content stays in typed content modules. MDX arrives in Phase 2.
- No automatic IP or browser-language redirects.

## Environment

- `RESEND_API_KEY` — Resend API key
- `RESEND_FROM_EMAIL` — verified sender, for example `Cenk Kıran <hello@cenkkiran.com>`
- `CONTACT_TO_EMAIL` — defaults to `cenk33m@gmail.com`
- `NEXT_PUBLIC_SITE_URL` — defaults to `https://cenkkiran.com`
- `GOOGLE_SITE_VERIFICATION` — optional Search Console HTML tag token

Package manager: Bun. Install with `bun install`, run with `bun run dev` / `bun run build` / `bun run start`. Docker and Coolify use `oven/bun:1.4.5`; Bun 1.3.x cannot load the Next.js 16 Turbopack runtime on Linux.
