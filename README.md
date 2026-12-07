# GradeLab — Automated CI/CD Pipeline

**Course:** Software Architecture Engineering | Suez Canal University, Faculty of Computers and Informatics, Software Engineering

## Team
- Almoataz Bellah Khaled Ashour
- Abdelrahman Mohsen Elnaggar
- Ahmed Ahmed Abdelaziz Elewa
- Ali Mohamed Ali Tawoos

## Objective
Demonstrate automated test, build and real deployment using GitHub Actions. The sample grade calculator uses HTML, CSS and JavaScript, Node.js 22, native Node unit tests and a small static build script. There are no external npm dependencies. Grading bands are illustrative, not university policy.

## Local run
Install Node.js 22 LTS or newer and Git. In the project folder:

```sh
npm ci
npm test
npm run build
node scripts/check-build.mjs
npm run dev
```
Open http://localhost:5173. Ctrl+C stops the local server. Restart after editing source (no hot reload).

## Pipeline
`.github/workflows/ci-cd.yml` runs on pushes to main, pull requests targeting main, and manual dispatch. Test → Build → Deploy (`needs`). PRs test and build without publishing. Build creates content-hashed static files under `dist/`, checks them and uploads a Pages artifact. Deploy consumes that artifact using official `deploy-pages`, not a second build. Pages write and OIDC permissions are scoped to deployment. No personal access token needed for Pages. The built footer shows the commit SHA. The local site is not a live deployment.

## Publish
Create a public GitHub repository named `software-architecture-cicd`, enable Settings → Pages → Source → GitHub Actions, then push all project files including the hidden `.github` directory. See `docs/START_AR.md` for detailed steps and demo.

## References
- https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages
- https://docs.github.com/en/actions/learn-github-actions/contexts
- https://vercel.com/kb/guide/how-can-i-use-github-actions-with-vercel

See `docs/VERCEL_OPTIONAL.md` for an optional extension if the instructor requires the second deployment example; it is not enabled by default.
