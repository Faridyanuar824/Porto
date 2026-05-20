# 🚀 Portfolio Farid Yanuar Hidayat — Next.js

Portfolio website Flutter Developer Intern dibangun dengan **Next.js 14**, **TypeScript**, dan **Tailwind CSS**.

---

## 📁 Struktur Folder

```
portfolio-farid/
├── app/
│   ├── globals.css       # CSS variables, animations, Tailwind base
│   ├── layout.tsx        # Root layout + metadata SEO
│   └── page.tsx          # Entry point — assembly semua section
│
├── components/
│   ├── CursorGlow.tsx    # Cursor glow effect (client component)
│   ├── Navbar.tsx        # Navigation + mobile menu + active section
│   ├── Hero.tsx          # Hero section + typed text
│   ├── PhoneMockup.tsx   # Nutrify app UI replica (animated)
│   ├── Stats.tsx         # IPK / projects / stats bar
│   ├── About.tsx         # Bio + education + IPK counter ring
│   ├── Skills.tsx        # Skills grid + progress bars
│   ├── Projects.tsx      # Project cards (Nutrify + IoT)
│   ├── Organisation.tsx  # Org & leadership cards
│   ├── Contact.tsx       # Contact links + availability card
│   └── Footer.tsx        # Footer
│
├── hooks/
│   └── useAnimations.ts  # Custom hooks: scroll reveal, typed, counter, progress
│
├── public/               # Static assets (favicon, images, dll)
├── tailwind.config.ts    # Tailwind + custom colors, fonts, keyframes
├── next.config.ts        # Next.js config
├── tsconfig.json         # TypeScript config
└── package.json
```

---

## ⚡ Cara Menjalankan

### 1. Install dependencies
```bash
npm install
```

### 2. Jalankan development server
```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000)

### 3. Build untuk production
```bash
npm run build
npm start
```

---

## 🌐 Deploy ke Vercel

1. Push repository ke GitHub
2. Buka [vercel.com](https://vercel.com) → Import project
3. Vercel otomatis mendeteksi Next.js — klik **Deploy**
4. Selesai! Domain gratis tersedia (`*.vercel.app`)

---

## 🛠️ Tech Stack

| Layer      | Teknologi                            |
|------------|--------------------------------------|
| Framework  | Next.js 14 (App Router)              |
| Language   | TypeScript                           |
| Styling    | Tailwind CSS v3                      |
| Fonts      | Syne · DM Mono · Instrument Serif    |
| Animations | CSS Keyframes + Intersection Observer|
| Deployment | Vercel                               |

---

## ✏️ Kustomisasi

Semua data portfolio ada di dalam masing-masing component sebagai konstanta TypeScript.
Cukup edit nilai di file komponen terkait:

- **Biodata** → `components/About.tsx`
- **Skills** → `components/Skills.tsx` (array `SKILLS`)
- **Projects** → `components/Projects.tsx` (array `PROJECTS`)
- **Organisasi** → `components/Organisation.tsx` (array `ORGS`)
- **Kontak** → `components/Contact.tsx` (array `CONTACTS`)
- **Metadata SEO** → `app/layout.tsx`
