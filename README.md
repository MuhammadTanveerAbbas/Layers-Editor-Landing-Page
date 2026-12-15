# Layers Editor landing page

A one page marketing site for **Layers**, a design editor. The page is built with the Next.js App Router and Tailwind CSS, and it is made to read well from a 320px phone up to a wide desktop.

## Stack

| Layer | Package | Version |
| --- | --- | --- |
| Framework | Next.js (App Router, Turbopack) | 16.5 |
| UI | React and React DOM | 19.3 |
| Language | TypeScript | 5.9 |
| Styles | Tailwind CSS + `@tailwindcss/postcss` | 4.3 |
| Motion | Framer Motion | 15 |
| Smooth scroll | Lenis | 1.3 |
| Icons | lucide-react | 1.91 |

TypeScript stays on 5.9 on purpose. `eslint-config-next@16` declares a peer range of `typescript >=4.8.4 <6.1.0`, so TypeScript 7 is not supported by the lint stack yet.

The project uses **pnpm** (`pnpm-lock.yaml`). `package-lock.json` was removed so there is only one lockfile.

## Run it

```bash
pnpm install
pnpm dev
```

Open the URL the dev server prints. If port 3000 is busy, Next.js picks the next free port, for example http://localhost:3001.

```bash
pnpm build          # production build
pnpm start          # serve the production build
pnpm lint           # ESLint, flat config in eslint.config.mjs
pnpm exec tsc --noEmit # type check only
```

`tailwind.config.mjs` holds the container padding, the 1280px max width and the font family. `src/app/globals.css` loads it with `@config`, so delete that line if the config is ever folded into CSS. The config is `.mjs` on purpose: Node treats it as an ES module without a `MODULE_TYPELESS_PACKAGE_JSON` warning.

## The page

Top to bottom:

1. **Navbar**: sticky, a pill on desktop, a menu button on phones.
2. **Hero**: headline, email signup, and an interactive editor preview with layers, tools, presence and a properties panel.
3. **Logo ticker**: a looping strip of customer logos.
4. **Features**: three feature cards and a row of capability tags, four up and three down.
5. **Collaboration**: comment pins on a canvas with a thread beside them.
6. **Introduction**: a scroll driven text reveal.
7. **Workflow**: Design, Prototype, Share, in one panel.
8. **Manifesto**: a short type-led statement.
9. **Who it's for**: one row each for designers, developers, product teams and marketers.
10. **Handoff**: export tabs (CSS, JSON, React) beside the case for tokens.
11. **The kit**: everything in the box, grouped by canvas, collaboration and handoff.
12. **Integrations**: two looping columns of tool cards.
13. **FAQs**: an accordion, one answer open at a time.
14. **Call to action**: a wide marquee band that links to the signup form.
15. **Footer**: brand, product and company links, and a back to top link.

## Interactive details

- **Editor preview (Hero):** pick a layer in the left panel (or the chip strip on phones) and the lime selection box springs to the matching part of the canvas. The properties panel follows the same choice.
- **Keyboard card (Features):** press `Shift`, `Alt` or `C` anywhere outside a text field and the matching key presses down.
- **Nav underline:** the lime underline springs from link to link on hover or keyboard focus.
- **Pausable marquees:** hovering or focusing the logo ticker and the integrations carousel pauses the loop. Hovering the CTA band slows it down.
- **Export tabs (Handoff):** switch between CSS, JSON and React with click or arrow keys.
- **Accordion (FAQs):** each question is a real button with `aria-expanded` and an animated answer.
- **Custom cursor (Hero):** the section uses a small SVG cursor instead of the default arrow.

## Responsive behaviour

- Mobile first. The breakpoints are Tailwind's defaults: `sm` 640, `md` 768, `lg` 1024, `xl` 1280.
- The content container is centred and capped at 1280px, with 1rem, 2rem and 4rem side padding.
- Headings scale down to 30 to 36px on phones. Cards lose their inner padding and the integrations carousel gets shorter.
- Checked in a real browser at 320, 360, 390, 414, 768, 820, 1024, 1280 and 1440 wide: no horizontal overflow, no clipped content and no overlapping blocks.
- Touch targets: primary controls (menu button, signup form, call to action buttons) are at least 44px. Every other control is at least 24px, which meets WCAG 2.5.8 (AA). Inline text links in the footer keep their natural line height.
- The decorative collaborator cursors in the hero stay inside the section, so they are never cut off at the edge.

## Scrollbars and smooth scrolling

Scrollbars are hidden on every screen and in every browser, but scrolling itself is untouched. Wheel, touch, keyboard, drag and programmatic scrolling all keep working. The rules live in `src/app/globals.css`:

- `scrollbar-width: none` for Firefox and modern Chromium.
- `::-webkit-scrollbar { display: none }` for Chrome, Edge, Safari and Opera.
- `-ms-overflow-style: none` for old Edge and IE.

Delete that block if you want visible scrollbars again.

Smooth scrolling uses **Lenis**, mounted once in `src/app/layout.tsx` through `src/components/SmoothScroll.tsx`.

- Anchor links are handled by Lenis (`anchors: true`).
- `scroll-padding-top: 6rem` keeps targets below the sticky header.
- Lenis respects `prefers-reduced-motion`: when the system asks for less motion, scrolling tracks the input device 1:1 and anchor jumps are instant.
- Internal panels can opt out with `data-lenis-prevent`.

## Accessibility

- A skip link to the main content.
- One visible `:focus-visible` ring, in lime, on every control.
- Real buttons for menus, FAQ rows and layer picks, with labels and expanded states.
- Decorative images and icons are hidden from screen readers, and avatars have real names as alt text.
- Motion is reduced when the system asks for it, for both CSS and Framer Motion.
- Body text uses at least 4.5:1 contrast on the dark ground.

## Project structure

```
src/
  app/           layout, page and global styles
  sections/      one file per page section
  components/    shared pieces (Button, Tag, Key, Avatar, Pointer, FeatureCard,
                 IntegrationColumn, MotionProvider, SmoothScroll)
  assets/images/ logos, avatars and the custom cursor
tailwind.config.mjs   container, max width and font family, loaded from globals.css
eslint.config.mjs     ESLint flat config
postcss.config.mjs    Tailwind PostCSS plugin
next.config.js        Next configuration
tsconfig.json         TypeScript, strict, with the @/* alias to src/*
```

## Notes

- The email form confirms on the client only. There is no backend or mailing list yet.
- The customer logos, avatars and integration cards are demo content.
- Built from the Frontend Tribe Layers tutorial, extended and reworked. Original design and development by Muhammad Tanveer Abbas.
