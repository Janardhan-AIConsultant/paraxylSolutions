# Paraxyl Solutions — AI Services Catalog, Revamped Web Platform & Guardrailed Chatbot

A production-ready, SEO-optimized web platform and AI services showcase for **Paraxyl Solutions Pvt. Ltd.** (founded in 2013 in Chirala, Andhra Pradesh, India), built with **React 19**, **TypeScript**, **Tailwind CSS v4**, **Motion**, an **Express + Gemini** API layer, a **Python LangChain + FastAPI** microservice, **Redis** caching, two-stage **LLM-evaluation guardrails**, and an automated **CI evaluation pipeline** (**DeepEval**, **Promptfoo**, **Giskard**, and unit tests).

![Paraxyl Solutions Engineering Studio](src/assets/images/hero_paraxyl_workspace_1795898203098.jpg)

---

## About the Project

Paraxyl Solutions delivers end-to-end technology for businesses, schools, logistics carriers, clinics, hotels, and retailers—spanning custom websites, industry software, cloud hosting, servers, networking, hardware, CCTV, and biometric security.

This revamped platform unifies Paraxyl's core IT and software offerings with a new **8-service AI Automation Catalog**, conversion-focused UX, and a live virtual solutions consultant:

- **Filterable & Searchable AI + IT Catalog (24 Solutions):** Instant keyword search (`/` shortcut), category tabs (`AI & Automation`, `Web & Software`, `Industry Apps`, `IT Infrastructure`, `Hardware & Security`), industry filtering, launch-speed sorting, and a detailed specifications modal with one-click quote pre-filling.
- **8 Practical AI Services:**
  1. AI WhatsApp & Web Support Assistants (multilingual English / Telugu / Hindi)
  2. AI Invoice, LR & Document Extraction (OCR + GSTIN/HSN validation)
  3. Private Company Knowledge Search (RAG with role-based access)
  4. Predictive Inventory & Demand Forecasting
  5. AI Voice & Appointment Receptionist
  6. AI Vision Analytics for CCTV & Gate Access (ANPR & perimeter alerts)
  7. AI Product Cataloguing & SEO Enrichment
  8. AI Workflow & Payment Reconciliation Agents
- **Domains & cPanel Hosting:** Interactive domain checker (`.com`, `.in`, `.co.in`, `.net`, `.org`) and managed SSD cPanel hosting plans (`Starter`, `Business`, `Ecommerce`).
- **Social Proof & Conversion Flow:** Directional animated `TestimonialSection` carousel with measurable client outcomes, interactive FAQ accordion, and validated quote form with direct WhatsApp and email handoff.
- **Technical SEO & Structured Data:** Branded OpenGraph & Twitter cards, Schema.org JSON-LD (`LocalBusiness`, `OfferCatalog`, `FAQPage`), `public/robots.txt`, and `public/sitemap.xml`.

---

## Motion Graphic Visuals & Architectural Infographics

The interface pairs bespoke isometric 3D architectural graphics with the reusable `MotionGraphicFrame` component (`src/components/MotionGraphicFrame.tsx`), applying smooth compositor-only ambient motion (`transform` and `opacity`), hover scaling, animated SVG signal-flow overlays, and automatic `prefers-reduced-motion` support.

| AI Pipeline Motion Graphic | Cloud & Security Core Graphic |
| :---: | :---: |
| ![Isometric AI Workflow Pipeline](src/assets/images/ai_pipeline_graphic_1795927295689.jpg) | ![Isometric Cloud Server & Security Core](src/assets/images/cloud_security_graphic_1795927296093.jpg) |
| **AI Services Division:** Visualizes automated document routing, GST OCR extraction, and structured ledger delivery. | **Hosting & Infrastructure:** Highlights modular cloud blades, optical fiber routing, and security hardening. |

| Custom Software Engineering | Enterprise IT & Networking Hub |
| :---: | :---: |
| ![Responsive Business Software Engineering](src/assets/images/custom_software_engineering_1795898203408.jpg) | ![Enterprise Server Room & Cabling](src/assets/images/infrastructure_security_hub_1795898203899.jpg) |
| **Custom Apps & ERPs:** Desktop, tablet, and mobile workflow software tailored to each client. | **On-Site Infrastructure:** Structured cabling, Windows/Linux servers, LAN/Wi-Fi, CCTV, and biometrics. |

---

## Guardrailed Chatbot & Redis Caching Architecture

Every visitor enquiry through the **Ask Paraxyl** chatbot runs through a multi-stage safety, grounding, and caching pipeline. In standalone Node mode, `server.ts` executes the pipeline directly with `@google/genai` (`gemini-4-hydrogen`) and `ioredis`; when `PYTHON_CHATBOT_URL` is configured, `/api/chat` proxies seamlessly to the Python **LangChain + FastAPI** microservice.

```mermaid
flowchart LR
    U[Visitor Chat Widget] -->|POST /api/chat| GW[Express Gateway / FastAPI]
    GW --> RC{Redis Cache Lookup<br/>SHA-256 Key}
    RC -->|Cache Hit| RESP[Return Verified Reply]
    RC -->|Cache Miss| IG[Stage 1: Input Guardrail<br/>Regex + LLM Evaluation]
    IG -->|Blocked: Injection / PII / Off-Topic| SAFE1[Polite Domain Redirect]
    IG -->|Allowed| LC[Stage 2: LangChain / Gemini<br/>Grounded Paraxyl Context]
    LC --> OG[Stage 3: Output Guardrail<br/>Faithfulness & No-Fake-Price Judge]
    OG -->|Flagged| SAFE2[Grounded Fallback + Quote CTA]
    OG -->|Passed| CW[Write to Redis TTL 3600s] --> RESP
```

---

## Project Structure

```text
├── .github/workflows/
│   └── ai-ci.yml                  # CI: Unit tests, tsc, Vite build, DeepEval, Promptfoo & Giskard
├── backend/
│   ├── app/
│   │   ├── cache.py               # RedisChatCache (redis.asyncio + TTL fallback)
│   │   ├── chatbot.py             # ParaxylLangChainBot orchestrator
│   │   ├── config.py              # Pydantic settings
│   │   ├── guardrails.py          # Two-stage LLM-evaluation guardrails
│   │   ├── knowledge_base.py      # Verified Paraxyl services & pricing policy context
│   │   └── main.py                # FastAPI /api/chat & /api/health
│   ├── Dockerfile                 # Render & Docker container build
│   └── requirements.txt
├── evals/
│   ├── datasets/paraxyl_golden.json
│   ├── deepeval/test_paraxyl_deepeval.py
│   ├── giskard/scan_paraxyl.py
│   ├── promptfoo/promptfooconfig.yaml
│   └── requirements-ci.txt
├── public/
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── assets/images/             # Generated editorial & isometric motion-graphic visuals
│   ├── components/                # Navbar, Hero, Filterable Catalog, Testimonials, Chatbot, etc.
│   ├── data/paraxylData.ts        # Scraped Paraxyl catalog, AI services, hosting, FAQs & reviews
│   ├── server/chatEngine.ts       # Node/Express Gemini guardrail + Redis cache engine
│   └── types/catalog.ts
├── tests/unit/
│   ├── guardrails.test.ts         # Node/TypeScript unit tests
│   └── test_chatbot_pipeline.py   # Python unittest suite
├── docker-compose.yml             # Redis 7 + Python LangChain API + Web App
├── render.yaml                    # One-click Render Blueprint (Redis + Python API)
└── server.ts                      # Express server + Vite middleware
```

---

## Getting Started

### 1. Prerequisites

- **Node.js 22+** and **npm**
- **Python 3.11+** (optional for running the standalone LangChain service & Python evals)
- **Redis 7** (optional; falls back automatically to an in-memory TTL cache when `REDIS_URL` is unset)
- A **Gemini API Key** (`GEMINI_API_KEY`)

### 2. Run the Web App & Built-In Guardrailed Chatbot

```bash
cp .env.example .env
# Add your GEMINI_API_KEY inside .env (never commit .env)

npm install
npm run dev
```

The app runs on `http://localhost:3000`.

### 3. Run the Full Stack with Docker Compose (Redis + Python LangChain + Web)

```bash
export GEMINI_API_KEY="your-gemini-api-key"
docker compose up --build
```

- **Web Frontend + Proxy:** `http://localhost:3000`
- **Python LangChain FastAPI:** `http://localhost:8000/api/health`
- **Redis:** `localhost:6379`

---

## Testing & CI Evaluation Pipeline

Run local checks anytime:

```bash
# TypeScript typecheck & production bundle
npm run lint
npm run build

# Node/TypeScript unit tests
npm test

# Python unit tests (Redis caching, deterministic & LLM-eval guardrails)
PYTHONPATH=backend python3 -m unittest discover -s tests/unit -p "test_*.py" -v
```

For full LLM evaluation suites (requires `GEMINI_API_KEY` and `evals/requirements-ci.txt`):

```bash
pip install -r backend/requirements.txt -r evals/requirements-ci.txt

# DeepEval metrics (Answer Relevancy, Faithfulness, Hallucination, GEval Policy)
PYTHONPATH=backend pytest evals/deepeval/test_paraxyl_deepeval.py -v

# Promptfoo prompt & red-team regression suite
npx promptfoo@latest eval -c evals/promptfoo/promptfooconfig.yaml

# Giskard automated LLM vulnerability scan
PYTHONPATH=backend python evals/giskard/scan_paraxyl.py
```

The GitHub Actions workflow in `.github/workflows/ai-ci.yml` executes all unit tests, builds, and LLM evaluation gates automatically on push and pull requests.

---

## Deployment on Render

This repository includes a `render.yaml` Blueprint for deploying the Python LangChain backend and managed Redis:

1. Push this repository to GitHub or GitLab.
2. In Render, click **New + → Blueprint** and select your repository.
3. Render provisions `paraxyl-redis` and `paraxyl-chatbot-api` (`backend/Dockerfile`) and prompts for `GEMINI_API_KEY`.
4. Copy the live Render HTTPS URL into `PYTHON_CHATBOT_URL` on your web deployment environment.

---

## Contact

**Paraxyl Solutions Pvt. Ltd.**  
Santha Bazar, Wood Nagar Colony, Chirala, Andhra Pradesh 523155  
Email: `support@paraxyl.com` · Phone / WhatsApp: `+91 98857 19991`
