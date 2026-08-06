# Agency Core — Travel Itinerary Generator

Internal web application for travel agency owners to parse flight confirmations with AI, apply profit markups, and generate branded customer PDF receipts.

## Features

- **Agency Settings & Branding** — Save agency name, logo, contact details, and currency (persisted in localStorage)
- **Smart AI Parser** — Paste raw booking text; Gemini 2.5 Flash extracts full itinerary JSON
- **Internal Pricing** — Cost price and markup tracked privately; only total shown on PDF
- **Live Preview** — Real-time e-ticket styled document preview
- **PDF Export** — High-DPI A4 PDF with html2pdf.js

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Configure Gemini API key

Copy the example env file and add your key from [Google AI Studio](https://aistudio.google.com/apikey):

```bash
cp .env.local.example .env.local
```

Edit `.env.local`:

```
GEMINI_API_KEY=your_actual_api_key_here
```

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage Workflow

1. **Configure agency settings** — Expand the settings panel and save your branding once
2. **Paste booking text** — Copy confirmation from Google Flights, airline emails, or booking screens
3. **Click "Parse Itinerary"** — AI extracts passenger info, flights, layovers, and baggage
4. **Enter pricing** — Set cost price and markup (admin-only, never on PDF)
5. **Preview & export** — Review the live preview, then click "Generate Branded PDF"

## Tech Stack

- **Frontend:** Next.js 15, React 19, Tailwind CSS
- **AI:** Google Gemini 3.5 Flash (`@google/generative-ai`, configurable via `GEMINI_MODEL`)
- **PDF:** html2pdf.js (scale 2, A4 format)
- **Storage:** Browser localStorage

## Privacy Rules

- Cost Price and Markup are **only** visible in the admin panel
- The PDF and client-facing preview show **Total Amount Paid** only
- No server-side database — settings stored locally in the browser

## Project Structure

```
app/
  api/parse/route.ts    # Gemini AI parsing endpoint
  page.tsx              # Main dashboard
  layout.tsx            # Root layout
  globals.css           # Tailwind + custom styles
components/
  AgencySettingsPanel.tsx
  ParserInput.tsx
  FinancialInputs.tsx
  ItineraryPreview.tsx  # PDF-ready preview component
lib/
  types.ts              # TypeScript interfaces
  storage.ts            # localStorage helpers
  gemini.ts             # AI system prompt & validation
  pdf.ts                # PDF export utility
```
