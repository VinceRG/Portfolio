# Portfolio Quick Start Guide

Your portfolio website is now fully built! Here's how to get it running.

## What's Been Created ✅

```
Portfolio/
├── app/
│   ├── page.tsx              ✓ Home/Profile page (COMPLETED)
│   ├── layout.tsx            ✓ Root layout (COMPLETED)
│   ├── globals.css           ✓ Global styles (COMPLETED)
│   └── projects/
│       ├── page.tsx          ✓ Projects grid (COMPLETED)
│       └── [slug]/page.tsx   ✓ Individual project pages (COMPLETED)
├── components/
│   ├── Navbar.tsx            ✓ Navigation (COMPLETED)
│   └── Footer.tsx            ✓ Footer (COMPLETED)
├── data/
│   ├── profile.ts            ✓ Profile & skills (COMPLETED)
│   └── projects.ts           ✓ All 5 projects (COMPLETED)
├── public/
│   ├── vince/                📁 (Create & add profile photo)
│   └── projects/             📁 (Add project screenshots)
├── package.json              ✓ (COMPLETED)
├── tsconfig.json             ✓ (COMPLETED)
├── tailwind.config.ts        ✓ (COMPLETED)
└── README.md                 ✓ (COMPLETED)
```

## Next Steps

### Step 1: Install Dependencies

```bash
cd Portfolio
npm install
```

Takes ~2-3 minutes.

### Step 2: Add Profile Photo

1. Save your photo as `profile.jpg` (800x800px minimum)
2. Place it in `/public/vince/profile.jpg`
3. Update `data/profile.ts` if using different filename

### Step 3: Add Project Screenshots

1. Take screenshots of each project (800x600px minimum)
2. Save as PNG or JPG
3. Place in `/public/projects/`:
   - thesis.png
   - gabay.png
   - ollama.png
   - plantmate.png
   - blender-poster.png

### Step 4: Run Locally

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000)

**You should see:**
- ✓ Your profile section
- ✓ Featured projects (3 projects on home)
- ✓ Tech skills grid
- ✓ Education section
- ✓ Navigation bar
- ✓ Footer
- ✓ Projects page (all 5 projects)
- ✓ Individual project pages (click any project)

## Customization

### Update Your Bio
Edit `data/profile.ts`:
```typescript
bio: "Your new bio here..."
email: "your-email@gmail.com"
phone: "+63 1234567890"
```

### Add/Remove Featured Projects
Edit `data/projects.ts`:
```typescript
featured: true,  // Makes it show on home page
```

### Update Tech Skills
Edit `data/profile.ts`:
```typescript
export const techSkills = {
  languages: ["Python", "JavaScript", "Your New Lang"],
  frameworks: ["Flask", "Next.js", "Your Framework"],
  // ...
}
```

## Build for Production

```bash
npm run build
npm start
```

## Deploy to Vercel (Free)

### Option 1: Via GitHub (Easiest)

1. Push to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repo
5. Click "Deploy"
6. Done! Your site is live

### Option 2: Via CLI

```bash
npm i -g vercel
vercel
```

## File Structure Explained

| Folder | Purpose |
|--------|---------|
| `app/` | Next.js pages and layouts |
| `components/` | Reusable React components |
| `data/` | Your content (profile, projects) |
| `public/` | Images and static files |

## Common Issues

### "npm install" fails
```bash
# Try deleting node_modules and package-lock.json
rm -rf node_modules package-lock.json
npm install
```

### Images not showing
- Check file is in `/public/projects/` or `/public/vince/`
- Check filename matches in data files (case-sensitive)
- Restart dev server: `npm run dev`

### Changes not showing
- Hard refresh: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)
- Check browser console for errors

## What's Included

✅ **Profile Page** — Bio, skills, education, strengths
✅ **Featured Projects** — 3 featured projects on home
✅ **Projects Grid** — All 5 projects with filtering
✅ **Project Pages** — Individual pages with full details
✅ **Responsive Design** — Works on mobile, tablet, desktop
✅ **Dark Theme** — Professional dark UI with blue accents
✅ **SEO Ready** — Metadata configured
✅ **Fast** — Next.js optimization included

## Next: Deploy to Vercel

Once you have images in place:

```bash
git add .
git commit -m "Add portfolio content"
git push origin main
```

Then connect to Vercel for free hosting.

## Support

- Check `README.md` for more details
- See `HOW-TO-UPDATE-PORTFOLIO.md` for content updates
- Next.js docs: https://nextjs.org/docs

---

**Your portfolio is ready!** Just add images and deploy. 🚀
