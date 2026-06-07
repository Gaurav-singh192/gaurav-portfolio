# Gaurav Singh — Portfolio

A world-class frontend developer portfolio built with **Next.js 15**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

## Tech Stack
- **Framework:** Next.js 15 App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Design:** Apple + Linear + Vercel inspired dark theme

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
gaurav-portfolio/
├── app/
│   ├── globals.css          # Global styles + CSS variables
│   ├── layout.tsx           # Root layout + SEO metadata
│   ├── page.tsx             # Main page (assembles all sections)
│   └── api/
│       └── contact/
│           └── route.ts     # Contact form API endpoint
├── components/
│   ├── Navbar.tsx           # Fixed nav with scroll + mobile menu
│   ├── Footer.tsx           # Footer
│   ├── ui/
│   │   ├── Button.tsx       # Reusable animated button
│   │   └── SectionHeader.tsx
│   └── sections/
│       ├── Hero.tsx         # Animated hero with stats
│       ├── About.tsx        # About + profile card
│       ├── Experience.tsx   # Timeline experience
│       ├── Projects.tsx     # Project showcase cards
│       ├── Skills.tsx       # Animated skill bars
│       └── Contact.tsx      # Contact form + links
├── lib/
│   ├── data.ts              # All portfolio data (edit here!)
│   └── utils.ts             # cn() utility
├── public/
│   └── gaurav.jpg           # Profile photo
├── tailwind.config.ts
├── tsconfig.json
└── next.config.ts
```

## Customization

All personal data lives in **`lib/data.ts`** — edit that file to update:
- Personal info, links, bio
- Work experience and achievements
- Projects
- Skills and proficiency levels

## Contact Form

The contact API route is at `app/api/contact/route.ts`. Integrate your preferred email provider:
- **Resend** (recommended): `npm install resend`
- **Nodemailer**: `npm install nodemailer`

## Deploy to Vercel

```bash
npm install -g vercel
vercel
```

Or connect your GitHub repo to [vercel.com](https://vercel.com) for auto-deployments.

## Features
- ✅ Next.js 15 App Router
- ✅ TypeScript throughout
- ✅ Framer Motion animations
- ✅ Dark/Light mode toggle
- ✅ Fully responsive (mobile-first)
- ✅ SEO optimized (OpenGraph, Twitter cards)
- ✅ Animated hero section
- ✅ Scroll-triggered reveals
- ✅ Animated skill bars
- ✅ Contact form with API route
- ✅ Resume download button
- ✅ Glassmorphism effects
- ✅ Ambient glow orbs
- ✅ Custom scrollbar
- ✅ Smooth scroll
