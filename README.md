# ClearVision Eye Clinic & Little Stars Pediatric Clinic

One-page site for the two clinics, built with Next.js (static export), Tailwind CSS, Motion and a small
react-three-fiber hero scene.

- Live: https://clearvisionlittlestars.visibleclinic.com (GitHub Pages, deployed from `main` by
  `.github/workflows/deploy.yml`)
- All clinic content (services, opening hours, contact details) lives in `src/content/clinic.ts`.
  Contact fields left empty are hidden, and booking buttons appear once a phone number or email is set.

## Develop

```bash
npm ci
npm run dev        # http://localhost:9002
npm run typecheck
npm run lint
npm run build      # static export in out/
```
