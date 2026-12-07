# Young Programmers Club

**Think. Code. Build.**

Young Programmers Club teaches children and teenagers how to think logically, solve problems and create with technology. Our live, instructor-led classes focus on practical programming, guided projects and building confidence through doing.

## What students learn

Our structured 24-month learning pathway has three stages:

| Programme | Duration | Focus |
| --- | ---: | --- |
| JavaScript | 6 months | Programming foundations, logical thinking, problem-solving and browser-based game development |
| Python | 8 months | Application development, structured problem-solving and game logic |
| C++ & Robotics | 10 months | C++, electronics, sensors, circuits, robotics and automation |

Students complete assessments before progressing to the next stage.

## Who can join?

- **Junior Programmers:** ages 6–11
- **Teen Programmers:** ages 12–17
- Beginners are welcome. Students are assessed and placed according to their age and existing ability.

## How classes work

- Live, instructor-led online lessons
- Classes on Saturdays and Sundays
- Two sessions per week, two hours per session
- Practical exercises, guided projects and progress assessments
- A free introductory class for families who want to learn more

Class times are assigned according to age group and active programme. Contact us to confirm current availability.

## Website

The public website is published with GitHub Pages:

**https://youngprogrammersclub.github.io/**

The site includes programme information, our teaching approach, example projects, details about the founder, frequently asked questions and a WhatsApp enquiry form.

## Run the website locally

### Requirements

- Node.js 20.19+ or 22.12+
- npm
- Git

### Setup

```bash
git clone https://github.com/youngprogrammersclub/youngprogrammersclub.github.io.git
cd youngprogrammersclub.github.io
npm ci
npm run dev
```

Open the local address printed by Vite, usually http://localhost:5173.

### Production build

```bash
npm run build
npm run preview
```

Vite writes the production-ready website to `dist/`.

## Project structure

```text
public/                 Static assets, favicon and founder photograph
src/
  components/           Reusable visual components
  App.tsx               Homepage content and interactions
  config.ts             Academy details and WhatsApp contact
  main.tsx              Application entry point
  styles.css            Responsive styling and themes
index.html              HTML document and metadata
.github/workflows/      GitHub Pages deployment workflow
```

## Updating academy details

Edit `src/config.ts` to update the academy name, WhatsApp number, founder information and other shared details.

The WhatsApp number must use international format with digits only. For a Nigerian number, use the country code `234`, without a plus sign, spaces or the leading zero.

You can alternatively set `VITE_WHATSAPP_NUMBER` in a local `.env` file. See `.env.example` for the format. Vite variables prefixed with `VITE_` are included in the browser bundle, so never store secret keys or credentials in them.

The enquiry form opens WhatsApp with a pre-filled message. The parent or guardian must press Send in WhatsApp to complete the enquiry. The website does not currently store form submissions in a database.

## Deployment

Pushing a commit to `main` automatically runs the GitHub Actions workflow in `.github/workflows/deploy.yml`. The workflow installs dependencies, runs the production build and publishes `dist/` to GitHub Pages.

You can also run the workflow manually from the repository's **Actions** tab.

## Contributing and maintenance

This repository contains the source code for the Young Programmers Club public website. Keep academy information accurate, test responsive layouts and run `npm run build` before merging website changes.
