# Uncle Charles Can Help — Full Multi-Page Website

> **Client:** Charles Geer (`duffergp@outlook.com` | `(702) 824-4811`)  
> **Brand:** Uncle Charles Can Help  
> **Stack:** Next.js App Router, React 19, TypeScript, Tailwind CSS v4, `motion/react`, `@phosphor-icons/react`

---

## Pages & Route Map

- **`/` (`src/app/page.tsx`)** — Editorial Home Hub: Asymmetric Hero + Perforated Reader Pass Ticket, Flagship Amazon Book & Upcoming Volumes preview, Courses & Coaching waitlist preview, Porch Blog Bento showcase, About Charles Geer, and Direct Contact strip.
- **`/books` (`src/app/books/page.tsx`)** — Complete Publishing Ledger: Interactive Amazon format picker (`Paperback / Hardcover / Kindle`), 6-chapter expandable guide, browser Sample Chapter reader, Upcoming Volumes II & III launch alert form, and bulk/book-club inquiry callout.
- **`/coaching` (`src/app/coaching/page.tsx`)** — Courses & Kitchen-Table Coaching: Interactive format explorer (`Track 01: 4-Module Self-Paced Playbook` & `Track 02: 3-Step 1-on-1 Coaching`), Founding Cohort Waitlist (`25% Founding Reader credit`), and Coaching FAQ accordion.
- **`/blog` (`src/app/blog/page.tsx`)** — The Porch Blog Archive: Featured lead dispatch, `layoutId` category tabs (`Decision Making`, `Momentum & Craft`, `Reader Mailbag`, `Everyday Habits`), live keyword search, and Tuesday Porch Letter subscription.
- **`/blog/[slug]` (`src/app/blog/[slug]/page.tsx`)** — Individual Static Article Pages: Full drop-cap prose, Kitchen-Table Rule callout, in-article perforated Reader Pass email capture, Amazon Book CTA, and related dispatches.
- **`/about` (`src/app/about/page.tsx`)** — About Charles Geer: Origin story, study photography, 4 Kitchen-Table Principles, 4-stage platform roadmap, and speaking/podcast invitation.
- **`/contact` (`src/app/contact/page.tsx`)** — Direct Desk & Reader Mailbag: Clickable `duffergp@outlook.com` & `(702) 824-4811` channels and a 3-mode inquiry form (`Ask Uncle Charles` anonymous blog mailbag, `Books & Speaking`, `Coaching & General`).

---

## Local Development

```bash
npm install
npm run dev
npm run build
```
