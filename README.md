# ScamShield AI

**Detect the threat. Understand the risk. Stay protected.**

Explainable multimodal scam and phishing demo for an MLH hackathon. Judges try it live.

Muzammal Ali is building this mostly solo. Finish one milestone, demo it, then start the next. The full order is in [MILESTONES.md](MILESTONES.md).

## Today's MVP

1. **Message analyzer.** Paste a message. Gemini 2.5 Flash returns a risk level, why it looks risky, and what to do next.
2. **URL scanner.** Check a link with VirusTotal v3, then have Gemini explain the reputation in plain language.
3. **Results page.** Show risk level, evidence, explanation, and safe next steps in one place.
4. **Screenshot analyzer.** Only after the first three work.
5. **Scan history (Supabase) and Urdu.** Only if the core demo is already early.

Prove a real Gemini or VirusTotal result before any visual polish.

## Out of scope

Auth, a browser extension, live WhatsApp, a charts dashboard, and production-grade security.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Gemini 2.5 Flash (`gemini-2.5-flash`)
- VirusTotal v3
- Vercel

## Secrets

API keys live in `.env.local` only. Never commit them, and never paste them into chat.
