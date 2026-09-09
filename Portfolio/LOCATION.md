# Portfolio Location & Setup

## Current Location

Your portfolio is located at:

```
/home/claude/Portfolio
```

This is the server-side directory where all files were created.

## File Structure

```
/home/claude/Portfolio/
├── app/                     ← Pages and layouts
│   ├── page.tsx            (Home/Profile page)
│   ├── layout.tsx          (Root layout)
│   ├── globals.css         (Styles)
│   └── projects/
│       ├── page.tsx        (Projects grid)
│       └── [slug]/page.tsx (Individual project)
├── components/             ← React components
│   ├── Navbar.tsx
│   └── Footer.tsx
├── data/                   ← Your content
│   ├── profile.ts          (Bio, skills, education)
│   └── projects.ts         (All 5 projects)
├── public/                 ← Images
│   ├── vince/              (Profile photos)
│   └── projects/           (Project screenshots)
├── package.json            ← Dependencies
├── tsconfig.json           ← TypeScript config
├── tailwind.config.ts      ← Tailwind config
├── next.config.js          ← Next.js config
├── README.md               ← Documentation
└── QUICKSTART.md           ← Quick start guide
```

## How to Copy to D:/ Drive (Windows)

### Option 1: Copy the entire folder

1. Open File Explorer
2. Navigate to where you want to copy (D:/Portfolio or D:/your-projects/)
3. Copy the entire `/home/claude/Portfolio` folder there

### Option 2: Use Command Line

```bash
# Windows PowerShell
Copy-Item -Path "\\path\to\home\claude\Portfolio" -Destination "D:\" -Recurse

# Or use git to clone (if you push to GitHub first)
cd D:/
git clone https://github.com/YOUR_USERNAME/portfolio.git
```

## Next Steps

### 1. Copy to Local Machine

Make sure the folder is on your D:/ drive (or wherever you want to work):
```
D:/Portfolio
```

### 2. Install Dependencies

```bash
cd D:/Portfolio
npm install
```

### 3. Add Images

Place images in:
- `D:/Portfolio/public/vince/profile.jpg` (your photo)
- `D:/Portfolio/public/projects/thesis.png` (and 4 others)

### 4. Run Locally

```bash
npm run dev
```

Visit: http://localhost:3000

### 5. Deploy to Vercel

```bash
git add .
git commit -m "Initial portfolio"
git push
```

Then connect to Vercel (free).

## Important Files to Edit

These are the only files you'll normally edit:

| File | Purpose |
|------|---------|
| `data/profile.ts` | Your bio, email, skills, education |
| `data/projects.ts` | Your 5 projects |
| `public/vince/profile.jpg` | Your profile photo |
| `public/projects/*.png` | Project screenshots |

Everything else is configuration (don't touch unless you know what you're doing).

## Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Check TypeScript errors
npx tsc --noEmit
```

## Quick Access Links

- **Home Page:** http://localhost:3000
- **Projects:** http://localhost:3000/projects
- **Profile Data:** `data/profile.ts`
- **Projects Data:** `data/projects.ts`
- **Navbar:** `components/Navbar.tsx`
- **Footer:** `components/Footer.tsx`

## All Set!

Your portfolio is complete and ready to deploy. Just:
1. Copy folder to D:/
2. Run `npm install`
3. Add images
4. Run `npm run dev`
5. Deploy to Vercel

That's it! 🚀
