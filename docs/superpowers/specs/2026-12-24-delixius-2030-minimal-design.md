# Delixius — 2030 Minimal Landing Page (Short Design)

## Intent
Rebuild the `/` home page of `apps/event-catering-order-form` so it feels like a 2030 luxury website: calm, minimal, precise, with choreographed entry animations. Keep the Delixius identity (deep teal + warm cream, quiet editorial serif) and the `/order` conversion path.

## Goals
- Minimal visual system: generous whitespace, hairline dividers, flat surfaces, no card-heavy shadows/badges/pills clutter.
- Strong choreographed **entry animations**: staged hero reveal on load (mask/clip, blur-to-sharp, staggered lines) and clean scroll-entry reveals for each section; respect `prefers-reduced-motion`.
- Keep the business sections from the prior pass (trust points, why us, FAQ, contact band) but restyle them as quiet editorial rows/columns rather than widgets.
- Keep all existing content, images, menu query (`listMenu`), `Reviews` component, and `/order` links intact.

## Non-goals / Anti-goals
- No neon, glassmorphism, glow, dark-mode flip, or sci-fi clichés.
- No invented business numbers, phone numbers, or testimonials.
- No heavy scroll-jacking or constant motion that fights readability.

## Constraints
- Same theme tokens in `src/index.css` (`--background`, `--foreground`, `--primary`, etc.); do not remove theme variables.
- Same stack: React + TanStack Router + Tailwind + framer-motion; no new dependencies.
- Mobile-first, accessible contrast, working nav/mobile CTA.

## Approaches
- **A. Future-minimal Delixius (chosen):** keep cream + deep teal; strip back to flat editorial layout, hairlines, oversized type, huge breathing room, crisp mask/blur entry animations. Feels next-gen while staying Delixius.
- **B. Dark 2030 flagship:** near-black + ivory, subtle glass/glow. Most “2030,” but breaks the established palette/vibe.
- **C. Pure Swiss-minimal light:** near-white, strict grid, minimal imagery. Very modern, loses the warm catering feel.

## Builder's calls (settled here)
- Trim visual noise: replace shadowed cards and pills with borderless rows, thin rules, and typographic hierarchy; keep one primary CTA color.
- Section order: Nav → Hero → Quiet trust row → Occasions (editorial list) → Why us (image + text) → Menu (clean grid, hairlines) → How it works (numbered rows) → FAQ (minimal accordion) → Reviews (existing component) → Final CTA → Footer.
- Entry animation spec: hero elements stagger in on mount with clip-path/blur + soft y; each subsequent section reveals once with a light clip/blur fade; subtle image scale settle; reduced-motion renders statically.
- Keep mobile sticky CTA but simplify to a single hairline bar.
