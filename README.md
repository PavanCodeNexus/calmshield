# CalmShield — Digital Arrest & Fake Police Scam Shield

> **PromptWars x Quad AI Bengaluru** | Theme: *Fraud Shield: Fighting AI-Powered Scams*  
> Stage: **02 — The Hook** (panic, isolation, pressure) | Focus: **Digital Arrest, Fake Police, CBI & Customs Scams**

**CalmShield** is a calm, zero-login AI web app built for scared, non-tech-savvy users (elderly parents, students, first-time smartphone users) to spot a **Digital Arrest** scam in seconds and take immediate action before losing money or data.

---

## Key Features

- **Panic Mode (`/panic`):** Full-screen de-escalation steps (*"Take one slow breath. You are NOT under arrest"*), 1-tap **Call 1930**, and 1-tap **Alert Family on WhatsApp** (`wa.me`).
- **AI Scam Analyzer (`/analyze`):**
  - Paste a message/transcript, **Speak** (Web Speech API), or **Upload a Screenshot/Notice** (multimodal Gemini Flash).
  - **3 One-Click Demo Scenarios** for instant testing (*Fake CBI Digital Arrest*, *Fake Customs Parcel Scam*, *Normal Bank SMS*).
  - **Hybrid Detection Engine:** Fast weighted rule engine + Gemini Flash structured JSON (`zod` validated), with automatic `rules_only` offline fallback.
  - **6-Stage Scam Tracker & Next-Move Prediction:** Maps the script across 6 stages and warns what the scammer will ask next.
  - **Read-Aloud (`Listen`):** Browser `SpeechSynthesis` reads the verdict and steps aloud.
- **Quick Reality Check (`/check`):** 6 simple Yes/No tap-only questions — works **100% offline** with no typing required.
- **Privacy Shield (Zero Storage):** Client-side + server-side PII redaction automatically masks Aadhaar, PAN, phone numbers, UPI IDs, bank/card numbers, and OTPs before anything reaches the AI. Nothing is stored.

---

## Tech Stack

- **Framework:** Next.js 14 (App Router, TypeScript)
- **Styling:** Tailwind CSS (`Deep Sage Green #4B5A50`, `Warm Ivory #F1EEE3`, `Vibrant Vermilion #F20B0B`)
- **AI:** Google Gemini Flash (`@google/genai`) + `zod`
- **Icons:** `lucide-react`

---

## Local Setup

```bash
npm install
cp .env.example .env.local
# Add your GEMINI_API_KEY in .env.local
npm run dev
```

Open **http://localhost:3000**.

### Environment Variables

| Variable | Description | Default |
|---|---|---|
| `GEMINI_API_KEY` | Google AI Studio API key (optional; falls back to `rules_only` if omitted) | — |
| `GEMINI_MODEL` | Gemini Flash model name | `gemini-2.5-flash` |

---

## Emergency Helplines (India)

- **1930** — National Cyber Crime Helpline
- **112** — Emergency Police
- **cybercrime.gov.in** — National Cyber Crime Reporting Portal
- **sancharsaathi.gov.in** — Report suspected fraud calls/SMS (Chakshu)
