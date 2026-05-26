# Portfolio

Modern personal portfolio website built with React, TypeScript, and Vite. The project combines responsive UI sections, 3D models rendered with React Three Fiber, scroll-driven animations with GSAP, and a working contact form using EmailJS.

## Overview

This portfolio highlights education, technical skills, featured work, and contact information in an interactive single-page experience.

Core focus areas:

- Smooth visual storytelling with timeline and section animations
- 3D-driven hero and technology showcase components
- Clean component/section architecture for maintainability
- Fast local development and production builds with Vite

## Features

- Animated hero section with dynamic text and 3D scene
- Experience timeline with animated cards and achievement highlights
- Tech stack section with interactive 3D technology icons
- Project/showcase and feature sections for presenting work
- Contact form integrated with EmailJS
- Responsive layout for desktop and mobile

## Tech Stack

Frontend:

- React 19
- TypeScript
- Vite

Styling and animation:

- Tailwind CSS v4
- GSAP + @gsap/react

3D and rendering:

- three
- @react-three/fiber
- @react-three/drei
- @react-three/postprocessing

Services:

- EmailJS Browser SDK (@emailjs/browser)

Quality tools:

- ESLint
- Prettier

## Project Structure

```text
.
|- constants/                # Static data for navigation, cards, tech stack, etc.
|- public/
|  |- images/                # Images, logos, textures, UI assets
|  |- models/                # 3D model files
|- src/
|  |- components/            # Reusable UI and 3D components
|  |- sections/              # Page sections (Hero, Experience, Contact, etc.)
|  |- App.tsx                # Main page composition
|  |- index.css              # Global styles
|  |- main.tsx               # App bootstrap
|- index.html
|- package.json
|- vite.config.ts
```

## Customization

Most content is centralized in `constants/index.js`, including:

- Navigation links
- Experience cards
- Tech stack entries
- Feature/testimonial data

Update these values to personalize the portfolio without changing component logic.

## License

This project is currently unlicensed. Add a `LICENSE` file if you want to define reuse terms.

Test commit marker: 2026-05-26
