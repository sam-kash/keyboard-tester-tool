<!-- NOT generated. This file is yours to edit. make_sites.py never overwrites it. -->

# Keyboard Tester — progress

**Status:** core tool live on pages.dev for review (noindexed); no GitHub repo yet
**Last session:** 2026-11-15
**Next task:** confirm GitHub account → `gh auth login` → private repo → Cloudflare Pages; then Step 0 (competitor + domain)

## Decisions (fill these in, they are referenced by every later session)

| Decision | Value |
|---|---|
| Target competitor | |
| Why beatable | |
| Domain (qualified EMD) | |
| Domain bought? | no |
| Design language | vercel (default) |
| Locales shipped | en |
| **GitHub account** (operator has 3 — confirm!) | |
| GitHub repo (must be **private**) | |
| **LIVE? (custom domain connected)** | **no** — while `no`, commit straight to `main`. Once `yes`, branch-preview-merge is mandatory |
| Launch date | |
| Cloudflare Pages URL | https://keyboard-tester-78w.pages.dev (classic Pages, direct upload — **no Git integration**; redeploy: `npm run build && npx wrangler pages deploy dist --project-name keyboard-tester --branch main`, no `--force`) |

## Phases

- [ ] **Step 0** — competitor chosen + weaknesses documented, domain decided
- [ ] **Setup** — git init, GitHub repo, Astro scaffold, Cloudflare Pages live, noindex headers
- [ ] **Skills** — astro-docs MCP, tailwind-4-docs, getdesign vercel installed in this folder
  - [x] astro-docs MCP — project scope, `.mcp.json` in this folder (approve it on first `claude` run here)
  - [x] tailwind-4-docs — installed in `.agents/skills/` (symlinked into `.claude/skills/`). **Docs snapshot NOT synced** — it needs the operator to accept tailwindcss.com's licence: `python .agents/skills/tailwind-4-docs/scripts/sync_tailwind_docs.py --accept-docs-license`
  - [x] getdesign vercel → `DESIGN.md` in this folder (operator asked for Vercel). Fixed one corrupted line in it (stray text in `label-sm` fontWeight)
  - [x] User-scope plugins (shared by all sites, verified 2026-11-15): superpowers, context7, frontend-design, modern-web-guidance, chrome-devtools-mcp, remember, claude-code-setup, claude-seo, impeccable, ui-ux-pro-max, ponytail, accesslint
  - [x] `gh` CLI 2.104.0 installed via winget — **not authenticated**: operator runs `gh auth login` with the chosen account (3 accounts — confirm which)
  - [ ] context7 MCP needs a one-time sign-in: run `/mcp` → context7 → authenticate
- [x] **Core tool** — working, client-side, above the fold (2026-11-15, verified locally in Chrome desktop + 390px mobile)
  - Windows full-size ANSI (104 keys) + MacBook ANSI (76 testable; fn + Touch ID shown dashed as undetectable). Auto-selects Mac board on Mac
  - States: held (ink) vs registered (blue). Counters: tested/total, held now, most at once (rollover/NKRO). Last key (key/code/location), key log, reset
  - Keys matched by `event.code` (physical position, works on any OS language layout)
  - Hardware quirks handled: PrtSc keyup-only on Windows; macOS drops keyups while ⌘ held → release all on ⌘ up; window blur releases all
  - preventDefault on everything except: focused controls (Tab/Enter/Space/arrows) and Tab once tested (no keyboard trap)
  - Light/dark: two-state toggle per modern-web-guidance `dark-mode-toggle`, tokens via `light-dark()` + media fallback
  - Layout data: `src/data/keyboards.ts`; self-check `node scripts/check-layouts.ts`
  - Ideas not built yet: TKL / 60% / ISO / full-size Mac boards, key-repeat/chatter detection, latency/polling readout
- [ ] **PAA research** — 15-25 questions recorded verbatim in docs/paa-research.md
- [ ] **Pages** — one per distinct intent, internally linked
- [ ] **Content** — 800-1200 words per tool page
- [ ] **FAQ + JSON-LD** — 10-15 PAA-sourced questions
- [ ] **Required pages** — about, contact, privacy, terms, 404, 500
- [ ] **Assets** — logo, favicon set, OG images
- [ ] **Technical** — sitemap, robots (incl. AI bots), canonicals, schema
- [ ] **i18n** — locales added, hreflang reciprocal
- [ ] **Performance** — CrUX targets met, Lighthouse 100 mobile
- [ ] **Accessibility** — accesslint clean
- [ ] **Pre-launch gate** — every box in SEO-BRIEF section 12
- [ ] **Launch** — domain connected, noindex removed, GSC + Bing verified
- [ ] **Post-launch** — AEO baseline recorded, GSC annotation added

## Session log

<!-- one line per session: date - what changed - what is next -->
- 2026-11-15 — Email verified, deployed. Live: https://keyboard-tester-78w.pages.dev (`x-robots-tag: noindex` confirmed). Cloudflare account: the single account on the Sankalpanhce login.
- 2026-11-15 — Deploy attempt via `wrangler pages deploy` (direct upload, no GitHub). wrangler 4.162 delegates Pages to Workers by default; that path fails for static dirs, so use `--force` for classic Pages (`*.pages.dev`, matches `_headers`). **Blocked: Cloudflare account email not verified (API code 8000077).** Logged-in account has exactly one Cloudflare account. After verifying: `npx wrangler pages project create keyboard-tester --production-branch main --force` then `npx wrangler pages deploy dist --project-name keyboard-tester --branch main --force`.
- 2026-11-15 — Built the core tool (Astro 7.4 + Tailwind 4.3, Vercel design), `public/_headers` noindex in place. Needs Node ≥22.23.4: **an nvm Node 22.15 shadows the system Node 24.12 in Git Bash** — prefix commands with `export PATH="/c/Program Files/nodejs:$PATH"` or `nvm install 24`. No canonical yet (domain undecided). Next: GitHub account + deploy.
- 2026-11-15 — Added astro-docs MCP (project scope), installed gh CLI; user-scope plugins already present. Next: Step 0 (competitor + domain), then `gh auth login` + confirm account.
