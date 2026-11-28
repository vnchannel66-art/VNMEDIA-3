# BHANU PHANI KUMAR CREATIVE STUDIO
### Premium International Creative Agency & Visual Production Website

A complete, production-ready website built with **React 18**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and a secure **Node.js/Express API Backend**.

---

## 🌟 Studio Overview

- **Brand:** BHANU PHANI KUMAR
- **Studio Name:** BHANU PHANI KUMAR CREATIVE STUDIO
- **Creative Director:** Bhanu Phani Kumar
- **WhatsApp:** [+91 9346655739](https://wa.me/919346655739)
- **Email:** [vnchannel66@gmail.com](mailto:vnchannel66@gmail.com)
- **YouTube Channel:** [VN Channel](https://www.youtube.com/channel/UCwn9B3cYs-d-CtKjQmRzR8Q) (ID: `UCwn9B3cYs-d-CtKjQmRzR8Q`)
- **Instagram:** [@vnfacts_](https://www.instagram.com/vnfacts_/)

---

## 🎨 7 Core Creative Disciplines

1. **Professional Video Editing:** Cinematic pacing, sound design, YouTube retention engineering, and commercial storytelling.
2. **YouTube Thumbnail Designing:** High-CTR visual hierarchy, 4K rendering, and custom typography designed to win browse and suggested feeds.
3. **AI Video Creation:** Creative concept generation and generative visual storytelling.
4. **AI Photo Animation:** Living memories respectfully generated from historic and family photographs.
5. **Photo Restoration:** Precision digital restoration, scratch/tear correction, and resolution upscaling.
6. **Cinematic Promotional Videos:** High-impact commercial videos that elevate brands, products, and businesses.
7. **Social Media Content Creation:** Viral Instagram Reels, YouTube Shorts, and multi-format assets.

---

## 📁 Real Asset Structure (Preserved & Integrated)

All original assets are preserved without renaming or deletion:
- `logo/`: Contains `VN LOGO.jpeg` (Used in Navbar, Hero, About, Footer, and Favicon).
- `thumbnails/`: Contains 11 authentic high-resolution thumbnail designs (`.png`).
- `ai-creations/`: Contains 10 authentic AI motion videos (`.mp4`).

---

## 🚀 Quick Start & Local Development

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

Inside `.env`:
```ini
PORT=5000
ADMIN_PASSWORD=studio_admin_2026
ADMIN_SECRET_KEY=bhanu_phani_kumar_secret_studio_key_9346655739

# Optional: Google Gemini API Key for AI Assistant (Free at https://aistudio.google.com/)
GEMINI_API_KEY=

# Optional: SMTP Email Notifications
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=
SMTP_PASS=
OWNER_EMAIL=vnchannel66@gmail.com
```

> **Note:** If `GEMINI_API_KEY` or `SMTP` credentials are left blank, the website automatically operates using its built-in intelligent studio fallback engine and local database storage. Nothing ever breaks.

### 3. Launch Development Server
```bash
# Run both the Express API and Vite Dev Server concurrently:
npm start

# Or run separately:
npm run server  # Runs Express API on http://localhost:5000
npm run dev     # Runs Vite React app on http://localhost:5173
```

---

## 🛡️ Admin Portal

- Access: Click the shield icon in the navigation bar or top right of mobile menu.
- **Default Master Password:** `studio_admin_2026`
- **Capabilities:**
  - View all client project briefs submitted via the Web Form or AI Chat.
  - Filter by status (`new`, `contacted`, `in_progress`, `completed`, `archived`).
  - Update enquiry status with instant database persistence.
  - 1-click WhatsApp button to message the client directly with their project brief.

---

## 🤖 AI Customer Support Assistant

- Floating studio assistant located on the bottom-right of every page.
- Welcomes visitors and guides them through the studio's 7 services.
- Qualifies leads step-by-step (Name, WhatsApp, Email, Service, Brief, Budget, Deadline).
- Automatically converts qualified consultations into recorded enquiries and provides immediate WhatsApp sync.

---

## 🚢 Production Build & Deployment

To generate an optimized production bundle:
```bash
npm run build
```
The output will be created in `dist/`.

### Deploying to Vercel:
1. Push this repository to GitHub.
2. Import the repository into your Vercel dashboard.
3. Add any environment variables (`GEMINI_API_KEY`, `SMTP_USER`, etc.) in the Vercel Project Settings.
4. Deploy! `vercel.json` is pre-configured.

---

## © Credits & Copyright

Designed and developed for **Bhanu Phani Kumar Creative Studio**. All Rights Reserved.
