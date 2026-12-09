# Shalwin CS — Portfolio (`shalwincs.github.io`)

Personal developer portfolio for **Shalwin CS** — Flutter Developer specializing in Clean Architecture, Domain-Driven Design (DDD), SOLID principles, and enterprise mobile systems.

## Stack

- **Framework:** Next.js (App Router, TypeScript, `output: 'export'`)
- **Styling:** Tailwind CSS (dark-first deep-space blue/violet + cyan accent, with light toggle)
- **Motion & 3D:** Framer Motion + lazy-loaded Three.js WebGL starfield (desktop only, respects `prefers-reduced-motion` and low-end devices)
- **Content Source:** All copy, skills, experience, and case studies live in [`data/content.ts`](./data/content.ts)

## Local Development

```bash
npm install
npm run dev
```

Build static export into `./out`:

```bash
npm run build
```

## TODO Before Sharing Widely

- Place your phone-redacted resume PDF at `public/resume.pdf`
- Optionally set `flutterDemo.liveUrl` in `data/content.ts` once your Flutter Web demo is deployed
- Optionally add public Play Store links to `externalUrl` on the Published Apps case study in `data/content.ts`
