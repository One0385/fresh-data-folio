# AGENTS.md

Portfolio website (`https://lokmanportfolio.netlify.app`), Vite + React + TypeScript + Tailwind + shadcn/ui.

## Commands
- Type-check: `npx tsc --noEmit`
- Production build: `npm run build`
- Both must pass cleanly before committing. Pushing to `origin main` auto-deploys to Netlify (`lokmanportfolio`).

## Hard Constraints
- **Confidentiality:** Never expose internal URLs, code, or proprietary metrics from Hong Leong Bank or Bank Islam; present enterprise work as high-level Problem -> Architecture -> Impact case studies.
- **Assets:** Preserve existing uploaded/bundled assets in `public/lovable-uploads/` and `src/assets/`.
- **Human-Centric UX:** Every CTA must lead somewhere real (no "Coming Soon" dead ends, disabled placeholder cards, or broken light/dark contrast).
- **Content Separation:** Keep personal/fun items (Takaful, Lasagna, Spotify, NGL) clearly separated from core Cloud/AI engineering sections.
