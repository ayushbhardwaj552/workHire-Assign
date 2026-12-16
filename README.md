# Resume2Portfolio — AI-Powered Resume to Portfolio Generator

Resume2Portfolio is a full-stack web application that automatically transforms a candidate's PDF resume into a responsive, dark-themed developer portfolio website—with zero manual data entry.

Upload a PDF resume and the backend extracts text and embedded hyperlinks, processes the content with the **Google Gemini API** (`@google/genai`), validates the resulting structured JSON against a strict schema, and renders a multi-section portfolio with one-click PDF export and contact copying.

---

## Key Features

- **Automatic PDF Parsing & Link Extraction**: Extracts text layers and embedded PDF hyperlink annotations (such as clickable GitHub and LinkedIn links) using `pdf-parse` v2.
- **Structured AI Extraction via Google Gemini**: Uses `@google/genai` with `responseMimeType: "application/json"` and an explicit `responseSchema` so the model outputs validated JSON without hallucinating missing details.
- **Prompt-Injection Defense & Fact Grounding**: Wraps resume text as untrusted data and strictly omits empty sections rather than inventing placeholder details.
- **Real 4-Stage Processing Pipeline**: Tracks real upload progress (`Uploading your resume` → `Extracting resume information` → `AI is organizing your professional profile` → `Generating your portfolio`) and halts cleanly on backend errors without simulating fake completion.
- **Dynamic Portfolio Rendering**: Conditionally renders Hero, About Me, Work Experience timeline, Technical Skills (categorized), Projects, Education timeline, Certifications & Achievements, and Contact & Links sections—never displaying blank sections.
- **Client-Side PDF Export & Quick Copy**: Download the generated portfolio as a multi-page vector PDF (`jsPDF`) and copy email/phone contact details with one click.
- **Security & Resource Hygiene**: Validates file extensions, MIME types, `%PDF-` magic headers, and 5 MB file limits; enforces Helmet headers, CORS allowlisting, and rate limiting; deletes temporary uploaded files immediately in a `finally` block.

---

## Technology Stack

### Frontend (`client/`)
- **React 19** + **Vite 7** (JavaScript / JSX)
- **Tailwind CSS v3** (custom dark SaaS design system)
- **React Router DOM v7**
- **Axios** (multipart upload & progress tracking)
- **Lucide React** (icons)
- **React Hot Toast** (notifications)
- **jsPDF** (client-side PDF export)

### Backend (`server/`)
- **Node.js** + **Express 5**
- **Multer** (multipart PDF upload handling)
- **pdf-parse** v2 (`PDFParse` text & link extraction)
- **@google/genai** (official Google Gemini SDK)
- **Helmet**, **CORS**, **express-rate-limit**, **dotenv**

---

## Application Architecture

```text
┌─────────────────────────┐      multipart/form-data       ┌─────────────────────────────┐
│   React + Vite Client   │ ─────────────────────────────▶ │   Express API (/api/resume) │
│  (Landing/Upload/View)  │ ◀───────────────────────────── │  Rate Limiter + Multer (5MB)│
└─────────────────────────┘     Validated Profile JSON     └──────────────┬──────────────┘
                                                                          │
                                                                          ▼
                                                           ┌─────────────────────────────┐
                                                           │  pdfParser.js (pdf-parse)   │
                                                           │  Magic header + text/links  │
                                                           └──────────────┬──────────────┘
                                                                          │
                                                                          ▼
                                                           ┌─────────────────────────────┐
                                                           │ geminiService.js (@google/  │
                                                           │ genai) + profileValidator.js│
                                                           └─────────────────────────────┘
```

Temporary uploaded PDFs stored in `server/uploads/` are automatically deleted in `resumeController.js` inside a `finally` block after both successful requests and errors.

---

## Project Folder Structure

```text
work_hire/
├── client/
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── portfolio/
│   │   │   │   ├── AboutSection.jsx
│   │   │   │   ├── CertificationsSection.jsx
│   │   │   │   ├── ContactSection.jsx
│   │   │   │   ├── EducationTimeline.jsx
│   │   │   │   ├── ExperienceTimeline.jsx
│   │   │   │   ├── PortfolioHero.jsx
│   │   │   │   ├── PortfolioNav.jsx
│   │   │   │   ├── ProjectsSection.jsx
│   │   │   │   └── SkillsSection.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProcessingPipeline.jsx
│   │   │   └── ResumeTransformPreview.jsx
│   │   ├── context/
│   │   │   └── PortfolioContext.jsx
│   │   ├── hooks/
│   │   │   └── usePortfolioGenerator.js
│   │   ├── pages/
│   │   │   ├── LandingPage.jsx
│   │   │   ├── NotFoundPage.jsx
│   │   │   ├── PortfolioPage.jsx
│   │   │   └── UploadPage.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── utils/
│   │   │   ├── fileValidation.js
│   │   │   └── pdfExport.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   └── vite.config.js
├── server/
│   ├── controllers/
│   │   └── resumeController.js
│   ├── middleware/
│   │   ├── errorMiddleware.js
│   │   └── uploadMiddleware.js
│   ├── routes/
│   │   └── resumeRoutes.js
│   ├── services/
│   │   ├── geminiService.js
│   │   └── pdfParser.js
│   ├── tests/
│   │   ├── helpers/
│   │   │   └── pdfGenerator.js
│   │   └── resumePipeline.test.js
│   ├── utils/
│   │   ├── AppError.js
│   │   └── profileValidator.js
│   ├── .env.example
│   ├── app.js
│   ├── package.json
│   └── server.js
├── screenshots/
│   ├── 01-landing-page.png
│   ├── 02-upload-page.png
│   ├── 03-portfolio-hero.png
│   ├── 04-portfolio-sections.png
│   └── 05-portfolio-projects-contact.png
├── .gitignore
└── README.md
```

---

## Prerequisites

- **Node.js** `v20+` (verified on `v24.14.1`)
- **npm** `v10+`
- A **Google Gemini API key** from [Google AI Studio](https://aistudio.google.com/)

---

## Setup & Installation

### 1. Backend Setup (`server/`)

```bash
cd server
npm install
cp .env.example .env
```

Edit `server/.env` and add your Gemini API key:

```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173,http://127.0.0.1:5173
GEMINI_API_KEY=your_actual_gemini_api_key
GEMINI_MODEL=gemini-3.5-flash
MAX_FILE_SIZE_MB=5
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=30
```

> **How to get a Gemini API key:**
> 1. Visit [Google AI Studio](https://aistudio.google.com/).
> 2. Sign in with your Google account and click **Get API key** → **Create API key**.
> 3. Copy the key into `GEMINI_API_KEY` inside `server/.env` (never commit `.env` to Git).

### 2. Frontend Setup (`client/`)

```bash
cd client
npm install
cp .env.example .env
```

`client/.env.example`:

```env
VITE_API_BASE_URL=http://localhost:5000
```

*(In local dev, Vite also proxies `/api` requests to `http://localhost:5000` via `client/vite.config.js`.)*

---

## Running the Application

Start the backend and frontend in two separate terminals:

**Terminal 1 — Backend API (`http://localhost:5000`):**
```bash
cd server
npm run dev
```

**Terminal 2 — Frontend Client (`http://localhost:5173`):**
```bash
cd client
npm run dev
```

Open `http://localhost:5173` in your browser, click **Get Started**, and upload a PDF resume.

---

## Running Tests & Builds

### Backend Tests (10 End-to-End & Validation Cases)
```bash
cd server
npm test
```

Covers valid multi-section resumes, missing experience/projects/certifications/contact info, `.txt` invalid file rejection, empty/corrupted PDFs, scanned/blank PDFs without extractable text, Gemini API error mapping (missing key, 429 quota, invalid JSON), and minimal short resumes.

### Frontend Production Build
```bash
cd client
npm run build
```

---

## API Documentation

### `GET /api/health`
Returns API health and whether a Gemini API key is configured.

**Response (`200 OK`):**
```json
{
  "success": true,
  "status": "ok",
  "aiConfigured": true,
  "model": "gemini-3.5-flash"
}
```

### `POST /api/resume/generate`
Accepts a PDF resume upload, extracts text, parses structured fields via Gemini, validates the schema, and returns portfolio JSON.

- **Content-Type:** `multipart/form-data`
- **Form Field:** `resume` (PDF file, max 5 MB)

**Success Response (`200 OK`):**
```json
{
  "success": true,
  "data": {
    "name": "Aarav Mehta",
    "headline": "Senior Full Stack Engineer",
    "about": "...",
    "email": "aarav.mehta@example.com",
    "phone": "+91 98765 43210",
    "location": "Bengaluru, India",
    "socialLinks": {
      "linkedin": "https://linkedin.com/in/aaravmehta",
      "github": "https://github.com/aaravmehta",
      "portfolio": ""
    },
    "education": [],
    "experience": [],
    "skills": {
      "programmingLanguages": [],
      "frameworks": [],
      "databases": [],
      "tools": [],
      "other": []
    },
    "projects": [],
    "certifications": [],
    "achievements": []
  },
  "meta": {
    "pageCount": 1,
    "extractedChars": 1840,
    "fileName": "resume.pdf"
  }
}
```

**Error Responses:**
Clean JSON errors without stack traces (`400` invalid/empty/corrupted PDF, `413` >5 MB, `422` scanned/image-only PDF or non-resume content, `429` rate limit or Gemini quota exceeded, `500` missing `GEMINI_API_KEY`, `502`/`503` Gemini upstream/network errors).

---

## Screenshots

### Landing Page
![Landing Page](screenshots/01-landing-page.png)

### Resume Upload Page
![Upload Page](screenshots/02-upload-page.png)

### Generated Portfolio — Hero & About Me
![Portfolio Hero](screenshots/03-portfolio-hero.png)

### Generated Portfolio — Work Experience & Technical Skills
![Portfolio Experience and Skills](screenshots/04-portfolio-sections.png)

### Generated Portfolio — Projects & Education
![Portfolio Projects and Education](screenshots/05-portfolio-projects-contact.png)

---

## Known Limitations

- **Scanned / Image-Only PDFs**: Because `pdf-parse` extracts embedded text layers rather than running OCR, purely image-based/scanned PDFs without selectable text are rejected with a clear `422` message asking for a text-based PDF.
- **Session Persistence**: Generated portfolios are stored client-side in `sessionStorage` (no database is used by design), so closing the browser tab clears the generated portfolio.
- **Live Gemini API Requirement**: A valid `GEMINI_API_KEY` in `server/.env` is required to run live AI resume extraction.
