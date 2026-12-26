# Abdul Rahman — Portfolio CI/CD

Personal React portfolio adapted for the DevOps **Portfolio CI/CD** lab. The source is a Vite production build. GitHub Actions checks that build and publishes `dist` to GitHub Pages. The live Vercel portfolio is a separate deployment and is not changed by this repository.

## Live sites
- Production portfolio on Vercel: https://abdulrahmancode.vercel.app/
- Lab GitHub Pages site: https://abdulrahman50ab.github.io/portfolio-ci-cd/
- Lab repository: https://github.com/Abdulrahman50ab/portfolio-ci-cd

## Tools
- React, TypeScript, Vite, and Tailwind CSS
- Node.js 24 and npm
- GitHub Actions and GitHub Pages
- Git over HTTPS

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
- **Checks:** `npm ci`, TypeScript + ESLint (`npm run check`), Vite production build, and smoke tests.
- **CD condition:** artifact upload and the deploy job run only when the event is not a pull request **and** the ref is `refs/heads/main`.
- A successful update on `main` deploys automatically. A pull request check validates the proposed change and does not publish a preview site.
- A failed check stops the build job, so `needs: build` prevents deployment.

## Check limitations
These smoke tests confirm metadata, required section IDs in the React source, local built assets, and the resume PDF. They are not a full accessibility audit, browser suite, or security review. A page can pass these checks and still have a layout, content, or runtime problem that a person must review in the browser.

![Portfolio pipeline](https://github.com/Abdulrahman50ab/portfolio-ci-cd/actions/workflows/pages.yml/badge.svg)

## Traceability
| Evidence | URL or reference | Commit SHA |
| --- | --- | --- |
| Repository | https://github.com/Abdulrahman50ab/portfolio-ci-cd | `main` |
| Public website | https://abdulrahman50ab.github.io/portfolio-ci-cd/ | deployed from `main` |
| First successful main deployment | https://github.com/Abdulrahman50ab/portfolio-ci-cd/actions/runs/51944310520 | `67370e0cc2395d549631a1410d7dfaed3d4a6384` |
| Visible update deployed automatically | https://github.com/Abdulrahman50ab/portfolio-ci-cd/actions/runs/51944867719 | `887639c8608608ddbac39ac707641491fb1d429d` |
| Failed pull request run | https://github.com/Abdulrahman50ab/portfolio-ci-cd/actions/runs/51945175769 | `c5e0884c8a60b6c5ab02f9acdc7a2a4665d662b7` |
| Repaired pull request run | https://github.com/Abdulrahman50ab/portfolio-ci-cd/actions/runs/51945421494 | `2938004498fe290abf6e2ae982132a98eb54462b` |
| Successful feature pull request | https://github.com/Abdulrahman50ab/portfolio-ci-cd/pull/2 | `0736ed7e3fc262e14476898c618684101e47b130` |
| Resulting main deployment | https://github.com/Abdulrahman50ab/portfolio-ci-cd/actions/runs/51945876033 | `e9f6420a6717af1e87ac0f289554b84d164da89d` |
| Rollback revert commit | https://github.com/Abdulrahman50ab/portfolio-ci-cd/actions/runs/51946170824 | reverted `887639c8608608ddbac39ac707641491fb1d429d`; revert `0188f1eb9fb4b820dc343ced697e3b7bdf50545e` |
| Manual workflow run on main | https://github.com/Abdulrahman50ab/portfolio-ci-cd/actions/runs/51946841468 | `0188f1eb9fb4b820dc343ced697e3b7bdf50545e` |

The demonstration sentence used for the continuous-deployment update was removed by `git revert`. The labelled demo project added by pull request #2 remains on the public site. Pull request #1 was closed without merge: https://github.com/Abdulrahman50ab/portfolio-ci-cd/pull/1

## AI assistance
See [AI-USAGE.md](AI-USAGE.md).
