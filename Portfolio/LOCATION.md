# Portfolio Location & Setup

The portfolio application is in the `Portfolio` directory of this repository.

## Run locally

```powershell
cd "C:\Users\Vince\git folder\Portfolio\Portfolio"
npm install
npm run dev
```

Open http://localhost:3000.

## Useful routes

- `/` — Home and profile
- `/projects` — Project list
- `/projects/[slug]` — Project details
- `/resume` — Print-ready résumé; use **Print / Save as PDF**

## Updating content

- `data/profile.ts` contains the profile, contact details, skills, and education.
- `data/projects.ts` contains project descriptions, technologies, and verified source links.
- `public/projects/` contains the local project previews.
