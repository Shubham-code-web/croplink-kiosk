# CropLink Kiosk App

Offline-first digital agri-helpdesk for rural agri-input shops and farmer kiosks, featuring multilingual crop diagnostics, a multimodal voice/photo farming assistant (**Kisan Sahayak**), dosage calculation, outbreak detection, and live infrastructure planning telemetry.

**Live App:** [https://croplink-kiosk-app.ai.studio](https://croplink-kiosk-app.ai.studio)

---

## Key Features

### 1. Full Multilingual Interface (`EN` / `हिंदी` / `मराठी` / `తెలుగు`)
- Instant zero-reload language switching across navigation, KPIs, 5-step intake wizard, farmer directory, offline guides, Kisan Sahayak chatbot, case details, printable advisory slips, government dossier, and settings.
- Selected language persists locally in `croplink_language`.

### 2. Kisan Sahayak (Multimodal Farming Assistant)
- Accessible from both a dedicated navigation tab and a floating launcher drawer, persisted under `croplink_chat_history`.
- Covers 12 regional crops (**Wheat, Rice/Paddy, Cotton, Tomato, Maize/Corn, Chilli, Sugarcane, Soybean, Potato, Mustard, Groundnut, Onion**), soil health, fertilizer schedules, pest/disease identification, organic alternatives, canal/drip irrigation, post-harvest storage, and Indian farmer welfare schemes (**PM-KISAN, PMFBY, Soil Health Card, KCC, PM-KUSUM**).
- **Live Camera Viewfinder:** Captures photos directly via `getUserMedia` (no file-picker fallback on the Camera button), supports front/back camera flip when available, scales captures to `<= 1024px` JPEG, and runs local offline scanning when disconnected. Separate gallery upload remains available.
- **Voice Recording & Read-Aloud:** Primary audio capture via `MediaRecorder` with live timer, Cancel, Stop & Attach, and Stop & Send controls, optional parallel Web Speech API transcription (`en-IN`, `hi-IN`, `mr-IN`, `te-IN`), playable audio bubbles, and TTS read-aloud via `window.speechSynthesis`.
- **Network-Aware Execution:** Works instantaneously offline using the local knowledge base + offline image diagnosis; uses compressed latency simulation in `patchy_2g` mode; connects to `POST /api/chatbot` (`gemini-3.8-flash`) when online with automatic offline fallback.

### 3. Field & Diagnostic Workflows
- **5-Step Field Diagnostic Wizard:** Farmer select/quick register, crop/stage/symptoms + live voice-note capture, offline photo evidence, on-device AI diagnosis with `< 70%` uncertainty escalation, and advisory + infrastructure telemetry logging.
- **Plot & Sprayer Tank Dosage Calculator:** Converts plot area (`acre` / `hectare`) and sprayer tank size (`15L`, `16L`, `200L`) into total input quantity, total water volume, tank fills, and per-tank dose — printed directly on the Farmer Advisory Slip.
- **Farmer Directory & Recovery Comparison:** Multi-season visit timelines with an interactive before/after photo comparison slider and side-by-side view.
- **Village Outbreak Radar:** Detects real-time 14-day same-village, same-crop clusters (`>= 2` cases) and generates a printable community advisory notice.
- **Live Water Infrastructure Justification Index:** Dynamically scores canal delays (35 pts), daily power outages (25 pts), patchy/offline log ratio (20 pts), and unresolved case load (20 pts), displayed with point breakdown in both the dashboard and printable government dossier.

### 4. Offline-First & Responsive Design
- Default simulation mode is **Patchy 2G** with switcher for **Online 4G**, **Patchy 2G**, and **Offline**.
- Responsive from `360px` mobile phones (fixed bottom navigation bar + full-screen mobile sheets) through tablets to `1440px` desktops, with clean `@media print` stylesheets for advisory slips, outbreak notices, and planning dossiers.

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite 6, Tailwind CSS 4, `lucide-react`, `motion`
- **Backend:** Express 4 (`server.ts`), `@google/genai` (`gemini-3.8-flash`), `dotenv`
- **Persistence:** Client-side `localStorage` (`croplink_*` keys) with server batch sync endpoint

---

## API Routes

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/api/health` | Service health check |
| `POST` | `/api/sync` | Batch sync for farmers, cases, and power/connectivity logs |
| `POST` | `/api/expert-ai/review` | Secondary agronomist AI consultation |
| `POST` | `/api/chatbot` | Multimodal Kisan Sahayak endpoint (text, image, audio) |
| `GET` | `/api/planner/insights` | Regional planner & infrastructure insights |

---

## Local Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env` and set your Gemini API key (optional — offline knowledge mode works without it):
   ```env
   GEMINI_API_KEY="your_api_key_here"
   PORT=3000
   ```

3. **Run in development:**
   ```bash
   npm run dev
   ```

4. **Type-check, build, and run in production:**
   ```bash
   npm run lint
   npm run build
   NODE_ENV=production npm start
   ```

## Production Hosting (Cloud Run / Render / Railway)

Deploy this as a **Node.js web service** (not static-only GitHub Pages) so `/api/sync`, `/api/expert-ai/review`, and `/api/chatbot` remain active:
- **Build command:** `npm run build`
- **Start command:** `npm start`
- **Environment variables:** `NODE_ENV=production`, `GEMINI_API_KEY=<server-secret>` (optional; offline fallback works without it), `APP_URL=<live-service-url>`
- **Health check:** `GET /api/health`
- **Media permissions:** `server.ts` sends `Permissions-Policy: camera=(self), microphone=(self), geolocation=(self)` for HTTPS camera and microphone access.

---

## Local Storage Keys

All existing `croplink_*` keys are preserved:
- `croplink_kiosk_profile`
- `croplink_farmers`
- `croplink_cases`
- `croplink_connectivity_logs`
- `croplink_guidance_library`
- `croplink_ai_model`
- `croplink_network_mode` (default: `patchy_2g`)
- `croplink_language`
- `croplink_chat_history`

---

## Browser Permissions

- **Camera** — Live crop photo capture in Kisan Sahayak (requires HTTPS or `localhost`).
- **Microphone** — Voice message recording in Kisan Sahayak and field voice notes in the Case Wizard (requires HTTPS or `localhost`).
- **Geolocation** — Geo-tagging field cases and infrastructure logs.
