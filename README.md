# Lokman Hakim Muhd — Engineering Portfolio

Live site: **[lokmanportfolio.netlify.app](https://lokmanportfolio.netlify.app)**

Human-centric **Editorial Story** portfolio highlighting enterprise work across **Google Cloud Platform (GCP)**, **AIOps**, **AI-Native SDLC (Multica)**, **GenAI integrations**, and **Regulated Banking Automation**—built for 30-second recruiter clarity and NDA-safe architecture storytelling (*Problem → Architecture → Outcome*).

---

## Routes & Architecture

| Route | Purpose |
| :--- | :--- |
| `/` | Editorial homepage: outcome hero, key impact strip (`RM150M` BI, `94%` faster reporting, `98%` audit cut, `100%` SLA), clickable **Case Study** modals, manager recommendation, and focused career/stack timeline |
| `/projects` | Detailed Problem → Architecture → Outcome cards for Multica AI SDLC, Gemini KEDB, Enterprise GenAI/Cisco ISE, and Bank Islam BI automation |
| `/experience` | Full enterprise timeline (Cloud Engineer, Graduate Trainee 4 rotations, Digital Intern) + UiTM honors |
| `/training` | Verified industry certifications (**Microsoft PL-300**, HackerRank SQL, DataCamp) & active GCP roadmap |
| `/links` | Dedicated **Off the Clock** hub (cleanly separated from engineering work): PruBSN Takaful guide & Homemade Baked Lasagna order links |

---

## Tech Stack

- **Frontend:** React 18 · TypeScript · Vite · Tailwind CSS · shadcn/ui · Lucide Icons
- **Routing & Hosting:** React Router (`netlify.toml` SPA rewrite `/* -> /index.html 200`) · Auto-deployed on Netlify
- **Repo Discipline:** [`AGENTS.md`](AGENTS.md) enforces strict type-check & build verification before pushing and zero internal employer disclosures.

---

## Local Development

```bash
npm install
npx tsc --noEmit
npm run build
npm run dev
```

*(Note: Frontend contact/feedback forms use client-side EmailJS keys configured for `lokmanportfolio.netlify.app`.)*
