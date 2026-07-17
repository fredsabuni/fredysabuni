# Fredy Sabuni — Personal Website

Editorial-brutalist portfolio for Fredy Sabuni, technology consultant and product
leader. Built with Next.js 15 (App Router), TypeScript, Tailwind v4, Motion, and Lenis.

## Design direction

- **Navy primary, terracotta accent.** The reference design used a warm-black
  ramp; here it is remapped onto a navy ramp (`#0a1020` base) while keeping the
  warm off-white text — the temperature tension makes the accent (`#d98a5f`) read
  hot. Palette is contrast-checked for WCAG AA in both themes.
- **Type:** Archivo 900 for uppercase display, IBM Plex Sans for body, IBM Plex
  Mono for labels and nav.
- **Motion is the story.** Signature expo-out curve `cubic-bezier(.22,1,.36,1)`
  throughout: Lenis smooth scroll, masked headline reveals, scroll-triggered
  fades and staggers, a scroll-driven timeline spine, animated stat counters,
  magnetic CTAs, and route transitions. All gated by `prefers-reduced-motion`,
  with a `<noscript>` fallback that forces content visible.

## Structure

```
src/
  app/                 route per page (/, about, what-i-do, experience, projects, contact)
  lib/content.ts       single source of truth for all copy — edit here
  components/
    motion.tsx         Reveal, Stagger, MaskText, Counter, Magnetic, Parallax
    ui.tsx             Container, PageHeader, Kicker, Tag, StatusDot
    nav / footer / smooth-scroll / page-transition / theme-toggle
    home/ experience/ contact/   page-specific sections
```

To change any text, edit `src/lib/content.ts` — every page reads from it.

## Develop

```bash
npm run dev      # http://localhost:3000
npm run build    # production build (all routes static)
npm start        # serve the build
```

## Notes / TODO

- The contact form has **no backend yet** — it composes a `mailto:` on submit.
  Swap `handleSubmit` in `components/contact/form.tsx` for a POST to an API route
  when a mail service is wired.
- A few CV items were left as reasonable defaults (e.g. CityBuild role → "Founding
  Team"). Confirm and adjust in `content.ts`.
- Placeholder favicon/OG image; add real assets under `src/app/` and `public/`.
