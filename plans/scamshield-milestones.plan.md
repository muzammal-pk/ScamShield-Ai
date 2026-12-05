---
name: ScamShield AI milestones
overview: Two-person MLH plan for ScamShield AI. Hasnain Asif owns frontend. Muzammal Ali owns Gemini, VirusTotal, API routes, risk logic, and deployment. One demoable milestone at a time. M0 is done. M1 is Muzammal's Gemini API plus a rough screen Hasnain can style.
todos:
  - id: m0
    content: "M0 (done): README, .gitignore, and this milestone plan on main. No Next.js scaffold, no API routes, no UI, no API keys."
    status: completed
  - id: m1
    content: "M1: Muzammal wires the Gemini 2.5 Flash API (risk level, why, next steps) and proves a live result. Hasnain builds a rough message screen he can style. The route and rough screen are in progress; the live Gemini proof still needs GEMINI_API_KEY in .env.local."
    status: in_progress
  - id: m2
    content: "M2: Muzammal wires VirusTotal v3 plus a Gemini explanation. Hasnain builds the URL form and styles it."
    status: pending
  - id: m3
    content: "M3: Hasnain builds the results UI (risk, evidence, explanation, safe next steps) if M1 and M2 do not already show those clearly. Muzammal keeps the risk payload stable."
    status: pending
  - id: m4
    content: "M4: Only if M1–M3 work. Muzammal wires gemini-2.5-flash vision. Hasnain builds the screenshot upload UI."
    status: pending
  - id: m5
    content: "M5: Only if the core English demo is early. Muzammal adds Supabase scan history and Urdu responses. Hasnain builds the history UI."
    status: pending
isProject: false
---

# ScamShield AI milestones

Vibe-code plan for a two-person MLH hackathon build. One milestone at a time. Each one is small enough to finish and demo before the next starts.

Do not scaffold the whole app up front. Build the slice in front of you until it returns a real result, show that result, then move on.

- Model: `gemini-2.5-flash` (text now, vision in M4 if you get there).
- Keys: `.env.local` only. Never commit them.
- **Hasnain Asif** — frontend: landing page, message form, URL form, results UI, styling, and responsiveness.
- **Muzammal Ali** — backend and tool integration: Gemini, VirusTotal, API routes, risk logic, and deployment.

## M0 — Repo and this plan

**Goal.** The repo explains what ScamShield AI is, what to build today, and what to ignore. No application code yet. This milestone is done.

**Who.**

- **Muzammal Ali:** README, `.gitignore`, and this plan on `main`. Done.
- **Hasnain Asif:** no UI in this milestone.

**Done when.**

- `README.md` has the name, tagline, one-line description, today's MVP order, out of scope, and the stack.
- `.gitignore` covers Node and Next.js, including `.env`, `.env.local`, `node_modules`, and `.next`.
- `MILESTONES.md` is in the repo.
- The commit is on `main`.

**Not in this milestone.** Next.js scaffold, API routes, UI, dependencies, Supabase, and any file that contains an API key.

## M1 — Message analyzer only

**Goal.** Paste a message. Gemini 2.5 Flash returns a risk level, why, and next steps. This is Muzammal's Gemini API plus a rough screen Hasnain can style. Prove a real Gemini result on that screen.

**Who.**

- **Muzammal Ali:** the API route, the `gemini-2.5-flash` call, and the risk logic (risk level, why, next steps). Prove a live result for one suspicious message and one benign message.
- **Hasnain Asif:** the rough message form that submits text and shows those three fields. He can style it. A landing page can start here and does not have to be finished for M1 to count.

**Done when.**

- One small Next.js App Router screen accepts pasted text and sends it to `gemini-2.5-flash`.
- A suspicious message and a benign message each return a live result: risk level, why, and what to do next.
- You have seen the real model output, not a mock or a hard-coded sample.
- The screen can still look rough.

**Not in this milestone.** URL input, VirusTotal, screenshot upload, a designed results page, scan history, Urdu, and auth.

## M2 — URL scanner

**Goal.** Submit a URL. VirusTotal v3 returns reputation, and Gemini explains that result in plain language.

**Who.**

- **Muzammal Ali:** the VirusTotal v3 call, the API route, and the Gemini explanation of that reputation, using the same risk shape as M1.
- **Hasnain Asif:** the URL form, the on-screen result, and styling and responsiveness for that form.

**Done when.**

- One URL field calls VirusTotal v3 and shows the real reputation payload you are using (verdict, stats, or the fields you actually trust).
- Gemini 2.5 Flash turns that result into a risk level, why, and next steps.
- You have seen one live VirusTotal response and one live Gemini explanation for the same URL.
- Keys are still only in `.env.local`.

**Not in this milestone.** Screenshot analysis, Supabase history, Urdu, batch URL lists, a charts dashboard, and a results-page redesign (that is M3, and only if this view is still hard to read).

## M3 — Results page

**Goal.** If message and URL results are not already easy to judge, put them on one results view: risk, evidence, explanation, and safe next steps.

**Who.**

- **Muzammal Ali:** the risk payload those four fields come from. Leave the API alone if M1 and M2 already return them.
- **Hasnain Asif:** the results UI, including styling and responsiveness. Skip the redesign if M1 and M2 already show those four things clearly.

**Done when.** Either:

- a message scan and a URL scan both land on one view that shows risk level, the evidence behind it, a plain-language explanation, and safe next steps, or
- you skip the redesign because M1 and M2 already show those four things clearly, and you write that down.

**Not in this milestone.** A new analyzer, screenshot upload, scan history, Urdu, and charts.

## M4 — Screenshot analyzer

**Goal.** Only if M1–M3 work. A judge uploads or pastes one scam screenshot and gets the same kind of result as a pasted message.

**Who.**

- **Muzammal Ali:** the `gemini-2.5-flash` vision call and the same risk logic (risk level, why, next steps).
- **Hasnain Asif:** the screenshot upload or paste UI, the result display, and styling and responsiveness for that screen.

**Done when.**

- The core message and URL demo already works in front of you.
- One real screenshot goes to `gemini-2.5-flash` vision.
- The reply includes a risk level, why, and next steps from that live call.

**Not in this milestone.** Scan history, Urdu, multi-image batches, your own OCR pipeline, a browser extension, and live WhatsApp.

## M5 — Scan history and Urdu

**Goal.** Only if the core demo is early. Save scans in Supabase, and add Urdu, after message + URL (and the results view, if you needed it) already demo cleanly.

**Who.**

- **Muzammal Ali:** Supabase storage, loading a saved scan, Urdu in the model response, and deployment of that slice.
- **Hasnain Asif:** the history UI and a layout that stays readable in Urdu.

**Done when.**

- The English message and URL demo is solid enough that extra scope will not put it at risk.
- A finished scan is stored in Supabase and can be opened again.
- One analyzer can return the same risk, why, and next steps in Urdu.
- If time allows only one of those two, ship that one and leave the other.

**Not in this milestone.** Auth, user accounts, a charts dashboard, a browser extension, live WhatsApp, and production-grade security.
