<div align="center">
  <img src="src/assets/images/logo.svg" alt="Layers Editor Logo" width="150" height="80" />
</div>

<div align="center">
  <h1 align="center">Layers Editor ✏️ Landing Page 🌐</h1>
  <p align="center">
    A modern, feature-rich <strong>design editor marketing site</strong> crafted with precision to deliver a polished, interactive browsing experience.
  </p>
  <div align="center">
    <img src="https://img.shields.io/badge/Next.js-000000?logo=nextdotjs&logoColor=white&style=for-the-badge" height="40" alt="Next.js logo" />
    <img src="https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black&style=for-the-badge" height="40" alt="React logo" />
    <img src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white&style=for-the-badge" height="40" alt="TypeScript logo" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=black&style=for-the-badge" height="40" alt="Tailwind CSS logo" />
    <img src="https://img.shields.io/badge/Framer_Motion-0055FF?logo=framer&logoColor=white&style=for-the-badge" height="40" alt="Framer Motion logo" />
  </div>
</div>

---

### 🧠 What is it

**Layers Editor** is a one-page marketing site for **Layers**, a collaborative design editor. It showcases the product's features, collaboration tools, and developer handoff capabilities through a rich, interactive layout that reads well from a 320px phone up to a wide desktop.

---

### 💡 Why it is

Design tools live or die by their first impression. **Layers** needed a landing page that reflects the quality of the product itself: smooth, precise, and visually compelling. This site delivers that through scroll-driven animations, interactive previews, and a clean typographic hierarchy.

---

### ⚙️ What is the Problem

Most design tool landing pages:
- Feel static and fail to demonstrate the product interactively
- Lack responsive polish across the full range of device sizes
- Miss accessibility fundamentals like keyboard navigation and reduced motion support

---

### 🧩 What is the Solution

**Layers Editor Landing Page** introduces:
- 🎨 **Interactive editor preview** in the Hero with live layer selection and a properties panel
- ⌨️ **Keyboard-reactive feature card** that responds to `Shift`, `Alt` and `C` key presses
- 🖱️ **Animated nav underline** that springs between links on hover and focus
- 📜 **Scroll-driven text reveal** in the Introduction section powered by Framer Motion
- 🔁 **Pausable marquees** for the logo ticker, integrations carousel and CTA band
- 📤 **Export tabs** (CSS, JSON, React) with click and arrow-key support in the Handoff section
- ♿ **Full accessibility** with skip link, `aria-expanded` states, focus rings and reduced-motion support

---

### 🚀 Result

A complete, production-ready marketing experience that:
- Demonstrates the editor's capabilities without opening the app
- Engages visitors with smooth, purposeful animations
- Works flawlessly across every screen size from 320px to 1440px
- Meets WCAG 2.5.8 (AA) touch target requirements throughout

---

### 🛠️ Technology Used

| Layer | Package | Version |
| --- | --- | --- |
| Framework | Next.js (App Router, Turbopack) | 16.5 |
| UI | React JS and React DOM | 19.3 |
| Language | TypeScript | 5.9 |
| Styles | Tailwind CSS + `@tailwindcss/postcss` | 4.3 |
| Motion | Framer Motion | 15 |
| Smooth scroll | Lenis | 1.3 |
| Icons | lucide-react | 1.91 |

**Package manager:** pnpm

---

### ⚡ Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/muhammadtanveerabbas/layers-editor-landing-page.git
   cd layers-editor-landing-page
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Run the development server**
   ```bash
   pnpm dev
   ```

4. **Access the app**
   Visit **[http://localhost:3000](http://localhost:3000)** in your browser. If port 3000 is busy, Next.js picks the next free port.

```bash
pnpm build          # production build
pnpm start          # serve the production build
pnpm lint           # ESLint flat config
pnpm exec tsc --noEmit  # type check only
```

---

### 📄 Page Sections

Top to bottom:

1. **Navbar** - sticky pill on desktop, hamburger menu on phones
2. **Hero** - headline, email signup, interactive editor preview with layers, tools, presence and properties panel
3. **Logo Ticker** - looping strip of customer logos
4. **Features** - three feature cards, a keyboard shortcut card and capability tags
5. **Collaboration** - comment pins on a canvas with a live thread
6. **Introduction** - scroll-driven text reveal
7. **Workflow** - Design, Prototype, Share in one panel
8. **Manifesto** - short type-led brand statement
9. **Roles** - one row each for designers, developers, product teams and marketers
10. **Handoff** - export tabs (CSS, JSON, React) beside the token case
11. **The Kit** - everything in the box, grouped by canvas, collaboration and handoff
12. **Integrations** - two looping columns of tool cards
13. **FAQs** - accordion, one answer open at a time
14. **Call to Action** - wide marquee band linking to the signup form
15. **Footer** - brand, product and company links with a back-to-top link

---

### 📁 Project Structure

```
src/
  app/           layout, page and global styles
  sections/      one file per page section
  components/    shared pieces (Button, Tag, Key, Avatar, Pointer,
                 FeatureCard, IntegrationColumn, MotionProvider, SmoothScroll)
  assets/images/ logos, avatars and the custom cursor
tailwind.config.mjs   container, max width and font family
eslint.config.mjs     ESLint flat config
postcss.config.mjs    Tailwind PostCSS plugin
next.config.js        Next configuration
tsconfig.json         TypeScript strict config with @/* alias to src/*
```

---

### 📜 License

Licensed under the **MIT License** open for personal, educational, and commercial use.

---

<div align="center">
Designed and Developed with ✏️ by <strong>Muhammad Tanveer Abbas</strong> 🌟
</div>
