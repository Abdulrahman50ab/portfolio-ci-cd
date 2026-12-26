# AI usage log

- **Tool:** Cursor (Grok / Composer)
- **Date:** 26 December 2026
- **Purpose:** Adapt the existing React portfolio for the Portfolio CI/CD lab and add GitHub Actions.

## Main prompt / request
Perform GitHub Actions on the existing portfolio website, follow `Portfolio_CICD_Lab.pdf`, and produce a Lab 2 solution with screenshots.

## What already existed
The portfolio was already built with React, TypeScript, Vite, and Tailwind CSS, published on GitHub as `Abdulrahman50ab/Portfolio`, and deployed on Vercel at https://abdulrahmancode.vercel.app/.

## Key changes made for this lab
- Copied the portfolio into a separate `portfolio-ci-cd` project so the live Vercel site can keep `base: '/'`.
- Set Vite `base` to `/portfolio-ci-cd/` for GitHub Pages project hosting.
- Rewrote public asset paths so resume and project images load under the Pages base path.
- Added `check`, `test`, Node 24, smoke tests, README pipeline notes, and `.github/workflows/pages.yml`.
- Replaced the vanilla `main.js` syntax check with the project's TypeScript + ESLint check, as allowed by lab section 20.
- Replaced the static HTML section-ID test with a React source inspection, because section IDs are rendered at runtime.

## Problems corrected
- Absolute `/Abdul_Rahman-c-v.pdf` and `/projects/*.png` paths would 404 on a project Pages site.
- The original vanilla smoke test would fail on this React app because `dist/index.html` does not contain the section IDs.

## Later lab steps completed with the same assistance
- Demonstrated continuous deployment with a visible introduction sentence, then removed that sentence with `git revert` so the assessed portfolio keeps the original introduction.
- Opened a failing pull request by changing the projects section id, repaired the same pull request, and closed it without merge.
- Added a clearly labelled demo project through a separate pull request and confirmed the main deployment.
- Ran the workflow manually on `main` and recorded the run URLs and commit SHAs in README.md.
- Left the original Vercel portfolio and its Vite base path unchanged. No SSH key was created, and Git identity was not changed.
