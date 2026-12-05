# ScamShield AI milestones

Vibe-code plan for a solo MLH hackathon build. One milestone at a time. Each one is small enough to finish and demo before the next starts.

Do not scaffold the whole app up front. Build the slice in front of you until it returns a real result, show that result, then move on.

- Model: `gemini-2.5-flash` (text now, vision in M4 if you get there).
- Keys: `.env.local` only. Never commit them.
- Who: Muzammal Ali, mostly solo. Do not wait on a teammate.

## M0 — Repo and this plan

**Goal.** The repo explains what ScamShield AI is, what to build today, and what to ignore. No application code yet.

**Done when.**

- `README.md` has the name, tagline, one-line description, today's MVP order, out of scope, and the stack.
- `.gitignore` covers Node and Next.js, including `.env`, `.env.local`, `node_modules`, and `.next`.
- This file is in the repo.
- The commit is on `main`.

**Not in this milestone.** Next.js scaffold, API routes, UI, dependencies, Supabase, and any file that contains an API key.

## M1 — Message analyzer only

**Goal.** Paste a message. Gemini 2.5 Flash returns a risk level, why, and next steps. Prove a real Gemini result before any polish.

**Done when.**

- One small Next.js App Router screen accepts pasted text and sends it to `gemini-2.5-flash`.
- A suspicious message and a benign message each return a live result: risk level, why, and what to do next.
- You have seen the real model output, not a mock or a hard-coded sample.
- The screen can look rough. Readable beats pretty.

**Not in this milestone.** URL input, VirusTotal, screenshot upload, a designed results page, scan history, Urdu, auth, and visual polish.

## M2 — URL scanner

**Goal.** Submit a URL. VirusTotal v3 returns reputation, and Gemini explains that result in plain language.

**Done when.**

- One URL field calls VirusTotal v3 and shows the real reputation payload you are using (verdict, stats, or the fields you actually trust).
- Gemini 2.5 Flash turns that result into a risk level, why, and next steps.
- You have seen one live VirusTotal response and one live Gemini explanation for the same URL.
- Keys are still only in `.env.local`.

**Not in this milestone.** Screenshot analysis, Supabase history, Urdu, batch URL lists, a charts dashboard, and a results-page redesign (that is M3, and only if this view is still hard to read).

## M3 — Results page

**Goal.** If message and URL results are not already easy to judge, put them on one results view: risk, evidence, explanation, and safe next steps.

**Done when.** Either:

- a message scan and a URL scan both land on one view that shows risk level, the evidence behind it, a plain-language explanation, and safe next steps, or
- you skip the redesign because M1 and M2 already show those four things clearly, and you write that down.

**Not in this milestone.** A new analyzer, screenshot upload, scan history, Urdu, charts, and a marketing homepage.

## M4 — Screenshot analyzer

**Goal.** Only if M1–M3 work. A judge uploads or pastes one scam screenshot and gets the same kind of result as a pasted message.

**Done when.**

- The core message and URL demo already works in front of you.
- One real screenshot goes to `gemini-2.5-flash` vision.
- The reply includes a risk level, why, and next steps from that live call.

**Not in this milestone.** Scan history, Urdu, multi-image batches, your own OCR pipeline, a browser extension, and live WhatsApp.

## M5 — Scan history and Urdu

**Goal.** Only if the core demo is early. Save scans in Supabase, and add Urdu, after message + URL (and the results view, if you needed it) already demo cleanly.

**Done when.**

- The English message and URL demo is solid enough that extra scope will not put it at risk.
- A finished scan is stored in Supabase and can be opened again.
- One analyzer can return the same risk, why, and next steps in Urdu.
- If time allows only one of those two, ship that one and leave the other.

**Not in this milestone.** Auth, user accounts, a charts dashboard, a browser extension, live WhatsApp, and production-grade security.
