# Abdul Rahman — Portfolio CI/CD

Personal React portfolio adapted for the DevOps **Portfolio CI/CD** lab. Source is built with Vite and published through GitHub Actions to GitHub Pages.

## Live sites
- Production portfolio on Vercel: https://abdulrahmancode.vercel.app/
- Lab GitHub Pages site: https://abdulrahman50ab.github.io/portfolio-ci-cd/
- Lab repository: https://github.com/Abdulrahman50ab/portfolio-ci-cd

## Local setup
```bash
npm ci
npm run check
npm run build
npm test
npm run preview
```

Preview URL uses the Pages base path: `http://localhost:4173/portfolio-ci-cd/`

## Pipeline
- **CI triggers:** `push` to `main`, `pull_request` targeting `main`, and manual `workflow_dispatch`.
- **Checks:** `npm ci`, TypeScript + ESLint (`npm run check`), Vite production build, smoke tests.
- **CD condition:** artifact upload and the deploy job run only when the event is not a pull request **and** the ref is `refs/heads/main`.
- Pull request runs validate the change and skip Pages deployment.
- A failed check stops the build job, so `needs: build` prevents deployment.

## Check limitations
These smoke tests confirm metadata, required section IDs in React source, local built assets, and the resume PDF. They are not a full accessibility audit, browser suite, or security review.

![Portfolio pipeline](https://github.com/Abdulrahman50ab/portfolio-ci-cd/actions/workflows/pages.yml/badge.svg)

## Traceability
- First successful run: https://github.com/Abdulrahman50ab/portfolio-ci-cd/actions/runs/51944310520
- Commit SHA: `67370e0cc2395d549631a1410d7dfaed3d4a6384`
- Public Pages URL: https://abdulrahman50ab.github.io/portfolio-ci-cd/

## AI assistance
See [AI-USAGE.md](AI-USAGE.md).
