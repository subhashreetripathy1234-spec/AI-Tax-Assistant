# Ledger — AI Tax Document Assistant

A small tool that lets you paste a tax or financial document (invoice, receipt,
tax notice) and ask questions about it. Answers come from the Anthropic Claude
API and are grounded strictly in the document text you provide — the system
prompt explicitly instructs the model not to invent figures.

Built with **Next.js 15 (App Router) + TypeScript**, deployed on **Vercel**,
calling the **Anthropic Claude API** from a server-side API route.

---

## 1. Run it locally

```bash
npm install
cp .env.example .env.local
# edit .env.local and paste your real key:
# ANTHROPIC_API_KEY=sk-ant-...
npm run dev
```

Open http://localhost:3000, click **"Load sample invoice"** to try it
instantly, or paste your own document text and ask a question.

Get a key at https://console.anthropic.com/ (requires a billing method; a
small number of test requests costs a few cents).

## 2. Deploy to Vercel (do this yourself so the project is genuinely yours)

1. Push this folder to a new GitHub repo.
2. Go to https://vercel.com → **Add New Project** → import the repo.
3. Vercel auto-detects Next.js — no build config needed.
4. Under **Environment Variables**, add:
   - `ANTHROPIC_API_KEY` = your real key
5. Deploy. You'll get a live `*.vercel.app` URL you can link from your
   resume, portfolio, or LinkedIn.

## 3. Project structure

```
app/
  layout.tsx          — fonts + metadata
  page.tsx             — the UI (client component)
  page.module.css       — design system (see below)
  globals.css            — CSS variables / resets
  api/analyze/route.ts    — server route that calls the Claude API
```

The Claude call lives entirely in `app/api/analyze/route.ts` — this is the
part that satisfies "experience building with LLM APIs": it's a real
server-side call to `anthropic.messages.create(...)`, not a mock.

## 4. Design notes

The visual language is a "ledger book" concept: dark ink-green background,
aged-paper card, brass rule lines, and a monospace face used specifically
for numbers — so figures in the source document and figures in the AI's
answer read as the same kind of object. Cited numbers in the answer get a
soft brass highlight, reinforcing the app's actual value prop (grounded,
traceable answers) rather than as pure decoration.

## 5. A known, low-risk `npm audit` note

`npm audit` may still flag moderate-severity advisories in `postcss` that
ripple through nearly every current Next.js version in the registry as of
mid-2026. This is a transitive dependency issue in the wider ecosystem, not
something specific to this app's code. Before treating this as
production-grade (rather than a portfolio piece), run `npm audit` again and
update to whatever the current patched release is.

---

## Honest notes for your resume (read before adding this)

This project is real and it works — I built and verified it (installs,
type-checks, and produces a successful production build). But before you
add it to your resume, a few things worth being upfront with yourself
about, so nothing you claim outruns what you can speak to in an interview:

- **You should actually run it, deploy it, and poke at the code yourself**
  before listing it — change the sample document, tweak the prompt, break
  something and fix it. That's what turns "a project I was handed" into
  "a project I can talk about."
- **A good, honest resume bullet**, once you've done that:
  > Built and deployed *Ledger*, an AI-powered tax-document Q&A tool using
  > Next.js, TypeScript, and the Anthropic Claude API, with document-grounded
  > answers to prevent hallucinated figures — deployed on Vercel.
- **Don't claim years of production experience** with this stack from one
  project — claim exactly what's true: hands-on experience building and
  shipping a working Next.js + LLM API app, which is a legitimate and
  specific claim on its own.
- If an interviewer asks you to walk through the code, you should be able
  to explain: why the Anthropic client is created inside the request
  handler (so the build doesn't require the API key), what the system
  prompt does, and how the sample-invoice flow works end to end.
# AI-Tax-Assistant
