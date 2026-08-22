# OZMN SOFTWARE — Cinematic 3D Digital Experience

Premium scroll-driven 3D experience for Ozmnsoftware services.

## Stack

- React + TypeScript + Vite
- React Three Fiber / Three.js / Drei
- Lenis
- Framer Motion

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Production

```bash
npm run build
npm run preview
```

Deploy: **GitHub → Vercel → https://ozmnsoftware.com**

Build command: `npm run build`  
Output: `dist`

Set environment variables in Vercel from `.env.example`.

## WhatsApp

Set `VITE_WHATSAPP_NUMBER` (example: `+905xxxxxxxxx`). If unset/placeholder, CTA falls back to email.
