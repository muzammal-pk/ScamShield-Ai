# ScamShield AI

Explainable multimodal scam and phishing demo for an MLH hackathon. Judges try it live.

Tagline: Detect the threat. Understand the risk. Stay protected.

## Decisions (2026-12-05)

- Start from the empty ScamShield-Ai repo.
- Model: `gemini-2.5-flash` for text now, vision later if time.
- Hasnain Asif owns frontend: landing page, message form, URL form, results UI, styling, and responsiveness.
- Muzammal Ali owns backend and tool integration: Gemini, VirusTotal, API routes, risk logic, and deployment.
- Working features before polish. Prove Gemini and VirusTotal return real results on the current slice. Hasnain styles that slice's screen in the same milestone.
- API keys stay in local env only. Never paste them in chat.

## Build order

1. Message analyzer: Muzammal wires the Gemini API (risk level, why, next steps). Hasnain builds a rough message screen he can style.
2. URL scanner: Muzammal wires VirusTotal v3 plus a plain-language Gemini explanation. Hasnain builds the URL form.
3. Results page: Hasnain builds the results UI (risk, evidence, explanation, safe next steps). Muzammal keeps the risk payload behind it.
4. Screenshot analyzer only if the first three work. Muzammal wires Gemini vision. Hasnain builds the upload UI.
5. Scan history (Supabase) and Urdu only if the core demo is early. Muzammal owns Supabase and Urdu responses. Hasnain owns the history UI.

## Out of scope today

Auth, browser extension, live WhatsApp, charts dashboard, production-grade security.
