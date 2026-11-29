# OZMN Software — Website

The official website of **OZMN Software**: a scroll-driven, real-time 3D experience that presents the studio's services (web, e-commerce, mobile, QR menu and custom software).

**Live:** [ozmnsoftware.vercel.app](https://ozmnsoftware.vercel.app)

![React](https://img.shields.io/badge/React-19-20232A?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-r185-000000?logo=threedotjs)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000?logo=vercel)

## Overview

- One continuous 3D scene per service, driven by scroll position
- Smooth scrolling, magnetic buttons and a custom cursor
- Loading screen and scene rail navigation
- WhatsApp contact button with e-mail fallback
- SEO basics: sitemap, robots.txt and configurable meta tags

## Tech Stack

| Area | Tools |
|------|-------|
| UI | React 19, TypeScript, Vite |
| 3D | Three.js, React Three Fiber, Drei |
| Motion | Framer Motion, GSAP, Lenis |
| Hosting | Vercel |

## Getting Started

```bash
npm install
cp .env.example .env.local
npm run dev
```

The dev server runs at `http://localhost:3000`.

### Production build

```bash
npm run build     # outputs to dist/
npm run preview
```

## Configuration

All settings live in `.env.local` (locally) or in the Vercel project settings (production). See `.env.example` for the full list.

| Variable | Purpose |
|----------|---------|
| `VITE_WHATSAPP_NUMBER` | Number used by the contact button. If empty, the button falls back to e-mail. |
| `VITE_COMPANY_EMAIL` | Contact e-mail address |
| `VITE_ENABLE_PARTICLES` / `VITE_ENABLE_CUSTOM_CURSOR` / `VITE_ENABLE_SMOOTH_SCROLL` | Toggle visual features |

## Project Structure

```
src/
├── 3d/          # Canvas, camera rig, particles, atmosphere
├── scenes/      # One scene per service (Hero, Web, E-commerce, Mobile, QR Menu, Custom, CTA)
├── components/  # Navigation, overlay, cursor, loading screen
├── hooks/       # Scroll progress and media-query hooks
├── store/       # Scroll progress state
├── data/        # Scene content
├── config/      # Site configuration
└── theme/       # Colors and typography
```

## Deployment

The `main` branch deploys automatically to Vercel.

- Build command: `npm run build`
- Output directory: `dist`

---

## Türkçe

OZMN Software'in resmi web sitesi. Hizmetleri (web sitesi, e-ticaret, mobil uygulama, QR menü, özel yazılım) kaydırmayla ilerleyen gerçek zamanlı 3D sahnelerle anlatır.

Kurulum: `npm install` → `.env.example` dosyasını `.env.local` olarak kopyalayın → `npm run dev`. Yayın Vercel üzerinden otomatik yapılır.

© OZMN Software
