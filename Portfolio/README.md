# Vince Gonato's Portfolio

A modern, data-driven portfolio website built with Next.js, TypeScript, and Tailwind CSS.

## Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Hosting**: Vercel
- **Content**: TypeScript data files (no database needed)

## Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx           # Root layout with navbar and footer
│   ├── page.tsx             # Home/profile page
│   ├── projects/
│   │   ├── page.tsx         # Projects grid
│   │   └── [slug]/page.tsx  # Individual project page
│   ├── resume/page.tsx      # Print-ready résumé
│   └── globals.css          # Global styles
├── components/
│   ├── Navbar.tsx           # Site navigation
│   ├── PrintButton.tsx      # Résumé print control
│   └── Footer.tsx           # Footer
├── data/
│   ├── profile.ts           # Profile, bio, skills, education
│   └── projects.ts          # All 5 projects
└── public/projects/         # Project previews
├── next.config.js
├── tailwind.config.ts
└── tsconfig.json
```

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
cd Portfolio
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Updating Content

All content is stored in the `/data` folder. You can easily update without touching React code.

### Add a New Project

Edit `data/projects.ts` and add to the `projects` array:

```typescript
{
  id: "unique-id",
  title: "Project Title",
  subtitle: "Subtitle",
  description: "Description",
  problem: "Problem it solves",
  solution: "How you solved it",
  techStack: ["Tech1", "Tech2"],
  image: "/projects/image.png",
  github: "https://github.com/link",
  status: "Active",
  featured: false,
  learnings: ["Learning 1"],
  keyFeatures: ["Feature 1"],
}
```

### Update Profile

Edit `data/profile.ts` to update:
- Bio
- Email
- Phone
- Skills
- Strengths
- Open to roles

### Add Project Screenshots

1. Save images to `/public/projects/`
2. Update `image` field in `data/projects.ts`

## Deployment

### Deploy to GitHub Pages

The repository includes a GitHub Actions workflow that builds this app as a
static site and deploys it to GitHub Pages when changes are pushed to `main`.
In the repository settings, set **Pages → Build and deployment → Source** to
**GitHub Actions**. The portfolio will be available at
`https://vincerg.github.io/Portfolio/`.

The app is configured for the repository's `/Portfolio` Pages path in the
workflow; local development continues to use the root path.

## Features

✅ Responsive design (mobile, tablet, desktop)
✅ Light/dark theme toggle with saved preference
✅ Featured projects on home page
✅ Project grid with detail pages and source links
✅ Individual project pages with full details
✅ Skills, education, and strengths sections
✅ SEO optimized metadata
✅ Fast performance (Next.js optimized)
✅ Print-ready résumé page (browser Save as PDF)
✅ Project previews sourced from related repositories

## Customization

### Colors

Edit `tailwind.config.ts` to customize colors.

### Typography

Font family is configured in `app/globals.css`.

### Layout

Modify components in `/components/` folder.

## License

© 2024 Vince Russel H. Gonato. All rights reserved.
