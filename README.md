# Magpie Café — Website

A professional animated showcase website for **Magpie Café**, Gujrat, Pakistan.
Built with React 19, Vite, Tailwind CSS, and Framer Motion.

---

## Prerequisites

Before you start, install these on your computer:

| Tool | Download Link |
|------|--------------|
| **Node.js** (v18 or newer) | https://nodejs.org |
| **npm** (comes with Node.js) | included with Node |
| **VS Code** (recommended editor) | https://code.visualstudio.com |

To verify Node.js is installed, open a terminal and run:
```
node --version
```
You should see something like `v20.x.x`.

---

## Running in VS Code (Step by Step)

### Step 1 — Open the folder
1. Open **VS Code**
2. Click **File → Open Folder**
3. Select the `magpie-cafe` folder (this folder, the one containing `package.json`)

### Step 2 — Open the terminal inside VS Code
- Press `` Ctrl + ` `` (backtick) — this opens the built-in terminal
- Or go to **Terminal → New Terminal** from the menu bar

### Step 3 — Install dependencies
In the terminal, type this command and press Enter:
```bash
npm install
```
This downloads all the required packages. It may take 1–2 minutes the first time.

### Step 4 — Start the development server
```bash
npm run dev
```
You will see output like:
```
  VITE v6.x.x  ready in 500ms

  ➜  Local:   http://localhost:3000/
```

### Step 5 — Open the website
Open your browser and go to:
```
http://localhost:3000
```

The website will open! 🎉 It supports **hot reload** — any changes you save in VS Code instantly appear in the browser.

---

## Folder Structure

```
magpie-cafe/
├── attached_assets/      ← All café images (JPG/PNG)
├── src/
│   ├── components/
│   │   ├── Navbar.tsx    ← Navigation bar + mobile hamburger menu
│   │   ├── Hero.tsx      ← Landing section with 3D animations
│   │   ├── Story.tsx     ← About / history section
│   │   ├── Menu.tsx      ← Full menu with tabs + deals
│   │   ├── Combos.tsx    ← Signature combos section
│   │   ├── Memes.tsx     ← Vibe check / social section
│   │   ├── Gallery.tsx   ← Photo carousel
│   │   ├── Contact.tsx   ← Hours, map, phone, social links
│   │   └── ThreeCanvas.tsx ← Animated 3D background
│   ├── pages/
│   │   └── Home.tsx      ← Assembles all sections + footer
│   ├── App.tsx           ← App root + routing
│   ├── main.tsx          ← Entry point
│   └── index.css         ← Global styles + Tailwind
├── index.html            ← HTML template
├── package.json          ← Dependencies & scripts
├── vite.config.ts        ← Build configuration
└── tsconfig.json         ← TypeScript configuration
```

---

## Useful Commands

| Command | What it does |
|---------|-------------|
| `npm run dev` | Start local dev server at http://localhost:3000 |
| `npm run build` | Build production-ready files into `/dist` |
| `npm run preview` | Preview the production build locally |

---

## Building for Production (Hosting)

To deploy to any hosting service (Netlify, Vercel, cPanel, etc.):

1. Run `npm run build`
2. This creates a `dist/` folder with all HTML, CSS, JS files
3. Upload the contents of `dist/` to your web host

---

## Editing Content

### Change menu items
Open `src/components/Menu.tsx` — all prices and item names are at the top of the file.

### Change contact info
Open `src/components/Contact.tsx` — phone numbers, address, and social links are easy to find.

### Add/replace images
Drop new `.jpg` or `.png` files into the `attached_assets/` folder, then update the import at the top of the relevant component file.

### Change colors
Open `src/index.css` — the primary green color (`#22ff88`) is defined as a CSS variable `--primary`.

---

## Tech Stack

- **React 19** — UI framework
- **Vite** — Build tool (fast development server)
- **Tailwind CSS v4** — Utility-first styling
- **Framer Motion** — Animations
- **Embla Carousel** — Touch/drag photo gallery
- **Wouter** — Lightweight routing
- **TypeScript** — Type safety

---

## Café Info

- **Name:** Magpie Café
- **Location:** Bhimber Road, Near Airport Chowk, Gujrat, Punjab, Pakistan
- **Phone:** 0306 6027027
- **Hours:** Mon–Sun, 07:30 – 23:30
- **Established:** 2020

