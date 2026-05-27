# Goal Description

The project currently has a root Next.js application (called `dev-audit`, which includes tools like Puppeteer and Gemini) and a nested Next.js application inside the `DCIS UI/DCIS UI/` folder (called `devlevel`, which includes your React components, Tailwind setup, and frontend pages). 

To deploy both successfully as a single website, we need to merge the frontend (`DCIS UI`) into the root backend/project directory. This will give you one cohesive application that is ready to be built and deployed without conflicts.

## User Review Required

> [!IMPORTANT]
> The root directory currently has a default `page.tsx`, `globals.css`, and `layout.tsx` (the standard Next.js starter files). I will overwrite these with the frontend pages and styles from your `DCIS UI` folder so that your UI becomes the actual front page of the website. 
> Please confirm if this is the desired behavior before we proceed.

## Proposed Changes

### Configuration Updates
- Add UI dependencies (`tailwindcss`, `framer-motion`, `lucide-react`, `recharts`, etc.) to the root `package.json`.
- Move `tailwind.config.js` and `postcss.config.js` to the root directory. Update the `content` paths in `tailwind.config.js` to point to `./src/**/*.{js,ts,jsx,tsx}`.

### Source Code Consolidation
- Move `DCIS UI/DCIS UI/app/*` (which includes your dashboard, analysis, landing, and globals.css) into `src/app/`, replacing the starter files.
- Move `DCIS UI/DCIS UI/components/` into `src/components/`.

### Cleanup
- Delete the now-empty `DCIS UI` directory to keep the workspace clean and fix the build errors.

## Verification Plan

### Automated Tests
- Run `npm install` to ensure all merged dependencies resolve correctly.
- Run `npm run build` in the root directory to verify that the unified project compiles successfully without any TypeScript or Module Resolution errors.
