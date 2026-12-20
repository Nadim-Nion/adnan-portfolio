# Adnan Khan — Textile Engineering Portfolio

A responsive single-page portfolio built with React 18, TypeScript, Tailwind CSS 3 and Vite 5. All professional content is adapted from the supplied CV. Images are supplied photographs, optimized to WebP. No third-party image or font requests are required.

## Project Rescource
* New Live URL: https://adnan-khan-portfolio-0a778f.netlify.app/
* Old Live URL: https://adnan-khan-portfolio-c23b5d.netlify.app/

## Run locally

Install Node.js 20 or 22 LTS (or a compatible newer LTS). Extract the ZIP, open the `adnan-portfolio` folder in VS Code, and run:

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

`npm run build` first runs TypeScript type checking, then Vite creates the `dist/` directory. `npm run preview` serves the built site locally. To deploy on Netlify, choose the `dist/` directory for manual deployment, or set build command `npm run build` and publish directory `dist` when connecting a Git repository. No environment variables are needed. `base: './'` in `vite.config.ts` and `import.meta.env.BASE_URL` for public assets support deployment under a subdirectory.

## Project structure

```text
adnan-portfolio/
  public/
    images/             Optimized original photographs
    adnan-khan-cv.pdf    Original supplied CV
    favicon.svg
  src/
    App.tsx              Page sections and interactive UI
    data.ts              Research, experience, projects, education, skills, gallery
    index.css            Tailwind layers and reusable styling
    main.tsx             React entry point
    vite-env.d.ts        Vite type declarations
  index.html
  package.json
  tailwind.config.cjs
  postcss.config.cjs
  tsconfig.json
  vite.config.ts
```

## Responsive layout

Mobile-first styling: base below 480px; xs >= 480px (custom); sm >= 640px; md >= 768px; lg >= 1024px; xl >= 1280px; 2xl >= 1536px (Tailwind default). The desktop navigation starts at lg, the mobile menu works below lg. Cards change from single to multi-column layouts as room permits. The page container is capped at 1280px.

## Interactive features

- Mobile navigation toggle and section links.
- All / Industrial / Academic project filters.
- Native modal image viewer with previous/next, arrow-key and Escape support.
- Downloadable CV; email, LinkedIn and ORCID links.
- Focus indicators, descriptive alt text, reduced-motion support and skip link.

## Editing content and deploying safely

Most structured content is in `src/data.ts`; edit the profile copy, publication record and contact details in `src/App.tsx`. Replace files in `public/images/` or `public/adnan-khan-cv.pdf` as needed. The publication is correctly marked as a submitted manuscript, not an accepted or published chapter. Industrial outcomes are reported from the CV, not independently verified. Review the original CV (including personal contact details and membership number) and photographs of colleagues before making the site public; remove or replace them if necessary. The contact action uses `mailto:` rather than a server-side contact form. Gallery captions are based on supplied filenames and visible content and should be confirmed by the portfolio owner.

## Verification status

The project source was syntax-checked and assets were verified locally. The npm registry was not reachable in the generation environment (`EAI_AGAIN`), so the full Vite production build, React type check, and interactive browser tests of the actual app could not be executed there. Run the commands above and test at 320, 375, 480, 640, 768, 1024, 1280, and 1536px in browser DevTools before publishing.
