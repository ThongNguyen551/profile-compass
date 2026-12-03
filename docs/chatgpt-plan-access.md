# FSM — request for ChatGPT plan usage

Native ChatGPT Sites identity sign-in is configured for this Site. This does not grant Responses API access or the right to spend a visitor's ChatGPT plan. No model access token is currently exposed to this application.

## Official request

https://openai.com/form/sign-in-with-chatgpt-interest/

Select **Sign in and ChatGPT plan use for AI requests**.

Suggested product details, for the owner to review and submit:

- Organization / initiative: Free Scholarship Mentors
- Product: Free Scholarship Mentors — Profile Compass
- Website: https://profile-compass-mentorship.alertsage3.chatgpt.site
- Organization type: Free scholarship mentorship initiative. Do not describe it as a registered nonprofit unless that is accurate.
- Work email, legal name and job title: enter the owner's current details in the official form. Do not use an applicant's contact information.

## Product description draft

Free Scholarship Mentors is a free mentorship initiative helping applicants prepare evidence-based scholarship applications. Profile Compass is a public, bilingual Vietnamese–English tool for organizing factual CV information, calculating transparent quantitative reference scores, answering motivation questions, and preparing scholarship-specific improvement plans.

We request permission for eligible visitors to authorize ChatGPT plan usage for AI requests directly within the hosted tool. The proposed workflow is: visitor signs in with ChatGPT, explicitly authorizes eligible plan usage, reviews the application material to be shared, clicks Evaluate, and receives structured feedback and a development roadmap in the same web interface. The current Site has native identity sign-in only; automatic inference is not yet enabled.

The AI would assess CV evidence plus six motivation answers and, optionally, an existing essay. When no essay exists, it would suggest a credible narrative and outline rather than claim to grade a nonexistent draft. A separate LoR workflow would support specific, firsthand referee evidence. Assessments are developmental guidance, not admissions decisions or acceptance probabilities. Referees remain responsible for writing and approving their letters; applicants must follow scholarship authorship and AI-use requirements.

The tool is free to use. It currently keeps candidate records and extracted document text in the visitor's browser, with no application database or analytics. Identity sign-in is supplied by ChatGPT Sites. We intend to minimize content retention, avoid logging application contents, and make user consent, plan usage, data processing, and deletion behavior clear in the interface. The final inference architecture and retention notices will follow the access model OpenAI approves; we are not claiming zero provider retention.

## Technical details to confirm with OpenAI

- Existing Sites-provisioned identity client: obtain the exact current `auth_client_id` from Sites; do not copy a placeholder.
- Native identity callback: https://profile-compass-mentorship.alertsage3.chatgpt.site/callback (owned by Sites; no application callback implementation).
- Confirm whether ChatGPT plan usage can be enabled for the Sites-managed client or needs a separate approved integration.
- Request the supported authorization scopes, audience/resource, token handling, model capabilities, quota/error contract and test access for a remotely hosted Site.
- Do not use the local/open-source dynamic registration flow to bypass hosted-app requirements.

## Current completion boundary

Implemented: native sign-in link, verified request-identity status, sign-out, bilingual account UI, local-only candidate records and an honest automatic-evaluation status.

Blocked on provider enablement: user plan authorization and automatic model inference. Do not label identity sign-in as an active AI connection, and do not manufacture a model-access token from identity headers or cookies.
