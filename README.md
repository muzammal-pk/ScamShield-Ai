# ScamShield AI

**Detect the threat. Understand the risk. Stay protected.**

Explainable multimodal scam and phishing demo for an MLH hackathon. Judges try it live.

Hasnain Asif and Muzammal Ali are building this together. Finish one milestone, demo it, then start the next.

## Docs

- [MILESTONES.md](MILESTONES.md) — milestone-by-milestone build plan
- [plans/scamshield-milestones.plan.md](plans/scamshield-milestones.plan.md) — the same plan with task status
- [docs/project-context.md](docs/project-context.md) — decisions and today's build order

## Team

- **Hasnain Asif** — frontend: landing page, message form, URL form, results UI, styling, and responsiveness.
- **Muzammal Ali** — backend and tool integration: Gemini, VirusTotal, API routes, risk logic, and deployment.

## Today's MVP

1. **Message analyzer.** Muzammal wires the Gemini 2.5 Flash API (risk level, why, next steps). Hasnain builds a rough message screen he can style.
2. **URL scanner.** Muzammal wires VirusTotal v3 and a plain-language Gemini explanation. Hasnain builds the URL form.
3. **Results page.** Hasnain builds the results UI. Muzammal keeps the risk payload (evidence, explanation, safe next steps) ready for that screen.
4. **Screenshot analyzer.** Only after the first three work. Muzammal wires Gemini vision. Hasnain builds the upload UI.
5. **Scan history (Supabase) and Urdu.** Only if the core demo is already early. Muzammal owns storage and Urdu responses. Hasnain owns the history UI.

Prove a real Gemini or VirusTotal result on the current slice. Hasnain styles that slice's screen in the same milestone.

## Out of scope

Auth, a browser extension, live WhatsApp, a charts dashboard, and production-grade security.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Gemini 2.5 Flash (`gemini-2.5-flash`)
- VirusTotal v3
- Vercel

## Run the app

```bash
npm install
cp .env.example .env.local
npm run dev
```

Put `GEMINI_API_KEY` and `VIRUSTOTAL_API_KEY` in `.env.local`, then restart the dev server.

- Choose Message, Link, or Screenshot on the home screen.
- Paste a message, one link, or one screenshot.
- The result card shows the risk, the evidence, the explanation, and safe next steps.
- The link check uses VirusTotal and does not open the link.
- The screenshot check sends that one image to Gemini. It does not run VirusTotal.

## Secrets

API keys live in `.env.local` only. Never commit them, and never paste them into chat.
