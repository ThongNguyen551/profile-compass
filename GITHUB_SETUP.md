# Run locally and push to GitHub

This archive contains the source for the deployed bilingual FSM scholarship tool, including its original Vinext/Cloudflare Sites integration and a dependency-free local viewer.

## Quick start (Node.js 22.13+)

```bash
cd free-scholarship-mentors
npm run dev:static
```

Open http://localhost:5173. No dependency install or API key is needed for this viewer. Run `npm test` for the application tests. Candidate data stays in your browser's IndexedDB. A new origin has a separate data store: export a backup from the live website if you want to restore your own records locally.

## Push to an empty GitHub repository

Create an empty repository on GitHub without adding a README, then run these commands inside the extracted project. Replace YOUR_USERNAME and YOUR_REPOSITORY with your own values.

```bash
git init
git add .
git commit -m "Initial FSM scholarship tool"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

The archive contains no .git history, node_modules, credentials, environment files, browser records or generated deployment output. The existing `.openai/hosting.json` contains the original public Site identifier, not a secret; retain it only if continuing that Site. Do not use it to publish a different project.

## Original framework source

For the full Vinext project, install the package-manager version declared in package.json and run:

```bash
corepack pnpm install --frozen-lockfile
corepack pnpm dev
```

`predev` and `prebuild` copy `workspace/` assets to `public/`. Build with `corepack pnpm build`. The existing hosting configuration targets ChatGPT Sites / Cloudflare Workers; it is not a preconfigured Vercel or GitHub Pages deployment. Local framework mock authentication is development scaffolding, not a real ChatGPT login. Prefer the static viewer above when reviewing the tool without the Sites runtime.

## What works and what needs integration

- Works locally: bilingual portal, local document-text extraction, limited confirmable CV field scanning, /10 reference scoring, relevance keyword suggestions, SoP questions, prompt handoff/import, separate LoR workspace and scripted chat demo.
- Native ChatGPT sign-in is supplied by Sites hosting. Copying this repository to another host does not transfer that integration or provision an OAuth client.
- The embedded chat is explicitly scripted. It never calls ChatGPT or consumes a user's plan. No live model endpoint or API key is included.
- Real AI replies need approved hosted-app ChatGPT plan access or a separately configured server-side model API. Never place secrets in browser code.
- Framework starter components and vendored files are retained with their existing notices. No new blanket open-source license is assigned; choose an appropriate license for your own code before public distribution and retain third-party notices.

## Main files

- `workspace/app.js`, `style.css`, `index.html`: interface and navigation.
- `workspace/scoring.js`, `relevance.js`, `cv-scan.js`: numeric scoring and factual helpers.
- `workspace/handoff.js`, `flow.js`: consent-aware evaluation prompts and result validation.
- `workspace/chat-demo.js`: local scripted replies.
- `app/api/auth-status/route.ts`, `app/chatgpt-auth.ts`: Sites identity integration.
- `tests/`: application checks.

Authoring verification: application tests passed; visual browser QA was unavailable. The original deployed source is identified in SOURCE_VERSION.txt.
