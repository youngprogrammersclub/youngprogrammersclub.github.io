# Pixel Academy

A mobile-first, single-page website for a children's programming academy.

## Stack

- React + TypeScript + Vite
- Custom pixel-style SVG icons and robot illustrations
- CSS variables for dark/light themes
- WhatsApp-based introductory class enquiry

## Requirements

- Node.js 20.19+ or 22.12+
- npm
- Git

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually http://localhost:5173.

## Configure the academy

Edit `src/config.ts`:

- `name`: academy name
- `tagline`: short brand statement
- `founderName`, `founderRole`, `founderBio`
- `email`
- `whatsappNumber`: international format, digits only

Example Nigerian number: `2348012345678` (do not include `+`, spaces or the leading zero).

You can also copy `.env.example` to `.env` and set:

```env
VITE_WHATSAPP_NUMBER=2348012345678
```

Restart the development server after changing environment variables.

## Before launch

1. Replace the temporary academy name.
2. Set the real WhatsApp number.
3. Replace the founder placeholder with a real, approved photograph and bio.
4. Confirm the published class schedule and device requirements.
5. Add genuine parent testimonials only after receiving permission.
6. Test the enquiry form on a phone.
7. Run `npm run build`.

## Build

```bash
npm run build
npm run preview
```

The production website is generated in `dist/`.

## GitHub

```bash
git init
git add .
git commit -m "Initial Pixel Academy website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/pixel-academy.git
git push -u origin main
```

Create the GitHub repository first. Do not add a README, license or .gitignore on GitHub if you already have these files locally.

## Deploy to Render

Create a **Static Site** in Render and connect the GitHub repository.

- Build command: `npm install && npm run build`
- Publish directory: `dist`

Add `VITE_WHATSAPP_NUMBER` as a build environment variable in Render if you are not hardcoding it in `src/config.ts`.

Every push to the connected branch can trigger a new deployment if auto-deploy is enabled.

## Important note about enquiries

The first version opens WhatsApp with a pre-filled enquiry message. It does not store submissions in a database or send them silently in the background. The parent must press Send in WhatsApp to complete the enquiry.

Do not put secret API keys in Vite variables beginning with `VITE_`; those values are exposed to the browser.
