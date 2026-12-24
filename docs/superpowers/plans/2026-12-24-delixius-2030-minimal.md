# Delixius 2030 Minimal Landing Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the `/` landing page of `apps/event-catering-order-form` as a calm, minimal, 2030-feeling editorial page with choreographed entry animations, preserving Delixius colors, assets, and `/order` conversion.

**Architecture:** Keep the existing TanStack Router file route and `listMenu()` loader; extract shared entry-animation primitives into a small component module so the route stays declarative; add minimal CSS keyframes/reduced-motion rules without touching theme variables.

**Tech Stack:** React, TanStack Router, TanStack Query, Tailwind CSS, framer-motion, lucide-react (all already in the project).

**Spec:** `docs/superpowers/specs/2026-12-24-delixius-2030-minimal-design.md`

## Global Constraints

- Keep all theme system variables in `apps/event-catering-order-form/src/index.css` verbatim (do not remove any variable).
- Same palette: `--background` warm cream, `--foreground`/`--primary` deep teal, `--secondary`/`--accent` soft neutrals; no dark-mode flip, neon, glassmorphism, or glow.
- No new dependencies; no invented stats, phone numbers, WhatsApp numbers, or testimonials.
- Keep existing image URLs, menu data (`listMenu`), `Reviews` component, and all `/order` links working.
- Respect `prefers-reduced-motion`: entry animations must render final state statically.

## Review Focus

- Reduced-motion users: content must be fully visible with no opacity-0 trap — verify `useReducedMotion` handling in Task 2, plus CSS `@media (prefers-reduced-motion: reduce)` in Task 1.
- Empty menu data (`data.length === 0`): page must still render a clean minimal state with an order CTA — verify Task 3's Menu section.
- Mobile viewport: nav links, hero headline sizing, hairline rows, FAQ, and sticky CTA must not overlap or clip — verify Task 3's responsive classes.
- Scroll/nav anchor targets (`#menu`, `#why`, `#how`, `#faq`) with fixed nav: add `scroll-mt-*` so headings aren't covered — verify Task 3.
- Animation re-entry: sections must not flicker or disappear on rapid scroll — verify `whileInView` `once: true` in Task 2 and Task 3.

---

### Task 1: Minimal CSS base and reduced-motion rules

**Files:**
- Modify: `apps/event-catering-order-form/src/index.css`

**Interfaces:**
- Produces: smooth scroll, selection styling, `@keyframes` for subtle entry/line-draw motion, and `@media (prefers-reduced-motion: reduce)` override. All existing `:root` theme variables unchanged.

- [ ] **Step 1: Add minimal motion + reduced-motion CSS below the existing custom CSS line**

Add keyframes for a hairline draw (`scale-x`) and a soft text settle, plus a `@media (prefers-reduced-motion: reduce)` block disabling `scroll-behavior: smooth` and animations. Keep `.font-script` and the `branding-pill` rule intact.

- [ ] **Step 2: Verify CSS constraints**

Run a search for `--background`, `--foreground`, `--primary` in `apps/event-catering-order-form/src/index.css`. Expected: all theme variables still present. Confirm no `@media (prefers-reduced-motion: reduce)` was already present that would conflict.

- [ ] **Step 3: Commit**

```bash
git add apps/event-catering-order-form/src/index.css
git commit -m "style: add minimal entry motion and reduced-motion rules"
```

### Task 2: Shared entry-animation primitives

**Files:**
- Create: `apps/event-catering-order-form/src/components/EntryMotion.tsx`

**Interfaces:**
- Consumes: `framer-motion` (`motion`, `useReducedMotion`, `type Variants`).
- Produces: `EntryReveal({ children, className, delay }: { children: ReactNode; className?: string; delay?: number })` rendering a single `motion.div` wrapper, plus exported `entryVariants` and `entryStagger` used by Task 3. When reduced motion is active, `EntryReveal` renders a plain `div` with no transform/opacity animation.

- [ ] **Step 1: Implement `EntryReveal` and variants in `apps/event-catering-order-form/src/components/EntryMotion.tsx`**

Define `entryEase = [0.22, 1, 0.36, 1]`, `entryVariants` (hidden: `opacity: 0, y: 18, filter: 'blur(6px)'`; visible: `opacity: 1, y: 0, filter: 'blur(0px)'` with duration 0.8), `entryStagger` (`staggerChildren: 0.1`), and `EntryReveal` using `useReducedMotion()` to bypass animation. Use `whileInView` with `viewport={{ once: true, margin: '-60px' }}` for scroll reveals.

- [ ] **Step 2: Verify no animation traps**

Check that when `useReducedMotion()` is true, `EntryReveal` returns `<div className={className}>{children}</div>` with no `initial` opacity 0. Confirm `entryStagger` is exported for Task 3.

- [ ] **Step 3: Commit**

```bash
git add apps/event-catering-order-form/src/components/EntryMotion.tsx
git commit -m "feat: add shared entry animation primitives"
```

### Task 3: Minimal editorial rebuild of the `/` route

**Files:**
- Modify: `apps/event-catering-order-form/src/routes/index.tsx`

**Interfaces:**
- Consumes: `listMenu` from `../lib/menu.functions`, `Reviews` from `../components/Reviews`, `EntryReveal`, `entryVariants`, `entryStagger` from `../components/EntryMotion`, `Button` from `@project/components/ui/button`, `cn` from `@project/components/lib/utils`.
- Produces: the `Route = createFileRoute('/')(...)` export with the same `head` meta and `loader: ({ context }) => context.queryClient.query(menuQuery)`.

- [ ] **Step 1: Replace the route file with the minimal editorial composition**

Keep `menuQuery`, `Route.head`, and `Route.loader` identical. Remove card shadows, rounded-3xl widgets, pill badges, colored icon tiles, decorative blurs, and the parallax overlay stack. Use a single restrained visual grammar: full-bleed hero with one gradient veil, hairline `border-t`/`border-b` rules, generous `py-24`/`py-32` spacing, oversized `font-serif` headings, small uppercase tracking eyebrows, one primary teal CTA.

- [ ] **Step 2: Implement choreographed entry animations**

Hero: staged mount sequence via `motion` with `initial`/`animate` — eyebrow line draw, headline word/line clip + blur-to-sharp reveal, subtitle, CTA row, and micro-trust row, each staggered (`delay` 0.05–0.55). Subsequent sections: `EntryReveal` with `entryStagger` for lists/rows, `once: true`, respecting reduced motion. Remove constant/looping animations (animated scroll-dot, infinite floats).

- [ ] **Step 3: Implement sections in spec order, minimal form**

Nav (fixed, transparent over hero → hairline + blurred cream on scroll, text links + one CTA) → Hero → Trust row (4 hairline-separated text items, no icon tiles) → Occasions (2x2 or 4-column typographic rows with thin rule) → Why us (image + text + restrained checklist) → Menu (clean grid with hairline top rules, category/name/price, graceful empty state with `/order` CTA) → How it works (3 numbered rows separated by hairlines) → FAQ (minimal text accordion using `AnimatePresence` height animation) → `Reviews` (unchanged import/render) → Final CTA (single oversized serif statement + one button) → Footer (logo, links, copyright) → Mobile sticky CTA (single hairline bar, appears after scroll).

- [ ] **Step 4: Verify links, anchors, and no leftover decoration**

Search `apps/event-catering-order-form/src/routes/index.tsx` for `shadow-`, `rounded-3xl`, `blur-2xl`, `animate={{ y: [`, and `h-13`. Expected: no matches (except intentional `blur(6px)` in animation or `backdrop-blur` on nav). Confirm every anchor target (`#trust`, `#menu`, `#why`, `#how`, `#faq`) exists and all `Link to="/order"` remain.

- [ ] **Step 5: Verify compilation as far as the environment allows**

Run from `apps/event-catering-order-form`: `npm run build`. Note: dependencies are not installed in this workspace (`node_modules` missing), so expect a missing-dependency failure; if that occurs, report it honestly and instead verify syntax/JSX balance and imports statically. Do not claim a passing build.

- [ ] **Step 6: Commit**

```bash
git add apps/event-catering-order-form/src/routes/index.tsx
git commit -m "feat: rebuild Delixius home as minimal 2030 editorial landing page"
```
