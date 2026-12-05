# Uncle Charles Can Help — Next.js + Motion 1-Page Website

> **Client:** Charles Geer (`duffergp@outlook.com` | `(702) 824-4811`)  
> **Brand:** Uncle Charles Can Help  
> **Stack:** Next.js App Router, React 19, TypeScript, Tailwind CSS v4, `motion/react`, `@phosphor-icons/react`

---

## Key Architecture & Craft

- **60fps GPU-Composited Motion (`motion-foundations` + `motion-patterns` + `fixing-motion-performance`):**
  - Shared `motionTokens` & `springs` presets (`src/lib/motion-tokens.ts`).
  - Strictly animates `transform` (`translate`, `scale`, `scaleX`, `rotateX/Y`) and `opacity` — zero layout thrashing, zero scroll event listeners mutating React state.
  - Shared-element `layoutId` sliding pills on the Book Edition selector and Merchandise Category filter.
  - Mouse-only 3D spring book pedestal (`pointerType === "mouse"` guard) so mobile touch scrolling stays 100% native and lag-free.
  - Full `prefers-reduced-motion` support and visibility-paused micro-animations.
- **100% Real Photography:** Curated, verified, watermark-free real camera photography stored locally in `public/images/` (zero AI-generated images).
- **Complete Business Flywheel on 1 Page:**
  1. **Home Hero + Perforated Reader Pass Ticket** (instant email lead capture + Chapter 1 preview)
  2. **Books on Amazon + Upcoming Volumes II & III**
  3. **Cups, Hats & T-Shirts Storefront** with slide-over **Shopping Bag Drawer**
  4. **Courses & 1-on-1 Coaching Roadmap + Founding Reader Waitlist**
  5. **The Porch Blog Bento Showcase + Built-In Article Reader Modal**
  6. **About Charles Geer & Direct Contact (`duffergp@outlook.com` | `(702) 824-4811`)**

---

## Local Development

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
```
