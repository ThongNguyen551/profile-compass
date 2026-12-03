# GitHub export

Start with [GITHUB_SETUP.md](GITHUB_SETUP.md) for local execution and GitHub push instructions. Use `npm run dev:static` for a dependency-free local viewer.

# Free Scholarship Mentors — Profile Compass

Bilingual Vietnamese / English scholarship development workspace with native ChatGPT Sites identity sign-in. Candidate data and document extraction stay in the visitor's browser (IndexedDB). No API keys, model calls, analytics, application database, or profile upload endpoint are included. The hosting provider still processes access and technical metadata.

## ChatGPT handoff

1. Fill a local profile and prepare an evaluation prompt.
2. Preview and copy the prompt; open the plain `https://chatgpt.com/` link.
3. Attach evidence directly to the visitor's own conversation, then confirm available material is complete.
4. Paste or import ChatGPT's final JSON, inspect the preview, and explicitly apply it.

No data is embedded in the ChatGPT URL. The prompt contains self-reported values, evidence/story notes, SoP draft, target-program details and document names; it omits the dedicated name field and original document binaries. Notes and file names can still contain personal information, so visitors preview before sharing. OpenAI processes uploaded content under their own account settings and applicable policies. Results are not retrieved automatically.

The handoff schema uses candidate and request identifiers, stale-profile checking, bounded score fields, bounded narrative fields, HTTP(S)-only sources, and escaped rendering. Format validation does not establish factual accuracy. Website code, not the LLM, computes normalized weighted totals.

Backups contain extracted text, notes and valid saved assessments, not original file binaries. Pending handoff requests reset on restore.

## Verification

- `node tests/handoff.test.mjs`
- `node tests/render.test.mjs`
- `node tests/flow.test.mjs`
- `node tests/portal.test.mjs`
- `node tests/auth.test.mjs`
- `node tests/account-render.test.mjs`
- `node --check workspace/app.js`

Render checks exercise templates with a minimal document stub; they do not substitute for visual browser QA. Browser QA was unavailable in the authoring environment.

## Hosting

Vinext / Sites Worker application. Source UI lives in `workspace/`; run `node scripts/sync-workspace.mjs` before building to copy its static assets into `public/`. Build with the Sites `build-site.mjs` helper. Preserve the project ID in `.openai/hosting.json`; the static-only manifest setting has been removed. No D1 or R2 binding is configured. The supplied transparent FSM PNG is served unmodified; CSS frames its transparent margins. Navigation uses consistent SVG icons with explicit flex centering.

## Staged evaluation flow

1. **Target context:** specific program, field, and keywords or brief motivation before scoring.
2. **CV foundation /10:** selected degree GPA/ranking, separate industry/research timelines, publications, leadership, honors and tests. Keyword hints are explainable suggestions; users confirm relevance. Confirmed relevant overlapping months count once within each category. Missing facts remain unassessed.
3. **CV scan:** local labeled GPA and test-score extraction only, with evidence snippets and explicit confirmation before applying. No semantic classification or automatic GPA conversion.
4. **SoP route:** upload/paste an actual draft, or answer six questions when absent or withheld. Questions are optional with a shared draft. Questions-only mode excludes previously stored essay text and filenames from the handoff.
5. **Qualitative advice:** MIT-informed purpose, contribution, meaning, mutual fit and clarity. Optional five × 0–2 ratings are an FSM adaptation, not MIT's numeric scheme. Imported SoP ratings require criterion sums and a named reviewed draft. No admission probability is inferred.

**All scores use /10.** Overall = CV × 0.7 + SoP × 0.2 + LoR × 0.1, available only when all three are assessed. Missing or withheld documents are not zero. CV shares are normalized within its component; leadership/honors count bands are explicitly labeled FSM proxies rather than impact-quality measurements.

**LoR workspace:** separate optional uploads, 1–2 referee briefs and an independent ChatGPT prompt. LoR content is excluded from the main prompt. A separately recorded, confirmed reviewer rating /10 contributes 10% to the overall score; it never changes the quantitative CV score.

Legacy records migrate without assigning old combined work years to the new separate timelines; prior rubric fields are archived in backups. Reconfirm factual categories under the revised framework.

## Identity sign-in

`GET /api/auth-status` uses the starter's `getChatGPTUser()` helper. It returns a boolean session status and safe native sign-in/sign-out paths only, with private/no-store headers. It does not expose or persist the visitor's ID, name or email. Sites owns OAuth, its cookies, callback and session lifecycle. The application does not implement or override reserved auth routes.

Sign-in is identity only. Automatic evaluation is deliberately unavailable: no user-plan token, model-call route or claim of inference consent is implemented. See `docs/chatgpt-plan-access.md` for the reviewed provider-access request draft and remaining enablement requirements.

Candidate records remain browser-local and are not partitioned or synchronized by signed-in identity. This behavior and the effect of signing out are explained in the account screen.

## Embedded chat UI demo

`#chat-demo` is an explicitly labeled, local scripted prototype. It has bilingual send/receive bubbles, sample questions and clear controls. Messages live in tab memory only; they are not saved with candidates, included in backups or sent over the network. Identity sign-in is displayed separately from model access. There is no inference endpoint or ChatGPT response claim. Approved hosted-app plan access or a separately authorized server-side API integration remains necessary for real AI replies. Verify with `node tests/chat-demo.test.mjs`.
