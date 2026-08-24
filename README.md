# PickAssist AI — Evidence-Grounded LLM Agent for Pick Centre Operators

**PickAssist AI** is an evidence-grounded AI copilot designed for e-commerce fulfillment pick-centre operators. It features a **React Frontend**, a **FastAPI Middleware Backend**, a **Deterministic Tool Suite**, an explicit **LangGraph `interrupt()` Action Boundary Checkpoint**, and a complete **Master UI/UX System Design Blueprint**.

---

## 🎨 Master UI/UX System Design Blueprint

![PickAssist AI Master UI/UX Design](docs/pickassist_ui_ux_design.png)

---

## 🏗️ System Architecture

```
React Frontend (Port 5173)
      ↓
POST /api/agent/assist
      ↓
FastAPI Backend (Port 8000)
      ↓
Agent State Orchestration
      ↓
Deterministic Tools (WMS Ledger, Pick History, SOP RAG)
      ↓
Evidence Collection & Provenance
      ↓
ONE LLM DECISION (Structured JSON Output)
      ↓
Action Boundary Checkpoint (interrupt())
      ↓
Operator Confirmation Gate -> Deterministic Execution
```

---

## ⚡ Key Architectural Features
- **Master UI/UX Blueprint Poster**: Integrated high-resolution master design system overview.
- **Evidence-Grounded Reasoning**: LLM decisions are strictly backed by deterministic tool outputs (WMS stock ledgers, audit history, SOP RAG).
- **Strict Separation**: Clean UI demarcation between **OBSERVED FACTS** (ground truth) and **PROPOSED DESIGN** (AI recommendation).
- **ONE LLM Decision**: Single conceptual classification step preventing cascading LLM loops.
- **Safety Action Boundary (`interrupt()`)**: State-changing actions (`create_exception`) NEVER run without explicit human operator confirmation.
- **Fault Recovery**: Preserves graph state and prevents hallucination when inventory APIs fail.
- **Provider Metadata**: Displays configured `Provider`, `Model`, `Run ID`, and `Latency` (or `Mock / Mock-Demo` when no external API key is set).

---

## 🚀 How to Run the Project Locally

### 1. Start the FastAPI Backend (Port 8000)

```bash
# Navigate to backend directory
cd backend

# Copy environment template
cp .env.example .env

# Run FastAPI server
python3 app.py
```
*The FastAPI backend will launch live at **`http://localhost:8000`**.*
*If no `LLM_API_KEY` is provided in `backend/.env`, it automatically falls back to Mock-Demo mode.*

### 2. Start the React Frontend (Port 5173)

```bash
# Install dependencies (if not already installed)
npm install

# Run Vite development server
npm run dev
```
*The React frontend will launch live at **`http://localhost:5173`** and proxy `/api` requests to `http://localhost:8000`.*

---

## 🧪 Demo Scenarios to Test

Try sending these queries in the AI Assistant chat or using the quick action buttons:

1. **Quantity Mismatch**: *"I found only 2, but the system says 3."* → `QUANTITY_MISMATCH`
2. **Missing Item**: *"The item is not in the bin."* → `MISSING_ITEM`
3. **Wrong Item**: *"The item in the bin is different."* → `WRONG_ITEM`
4. **Barcode Issue**: *"The barcode is not scanning."* → `BARCODE_ISSUE`
5. **Damaged Item**: *"The package is damaged."* → `DAMAGED_ITEM`

---

## 📁 Repository Structure
```
PICK AI/
├── docs/
│   ├── pickassist_ui_ux_design.png   # Master UI/UX System Design Image
│   ├── problem-statement.md
│   ├── agent-design.md
│   ├── architecture.md
│   └── PickAssist_AI_Project_Report.pdf
│
├── public/
│   └── pickassist_ui_ux_design.png   # Web App asset
│
├── backend/
│   ├── app.py                 # FastAPI application server (POST /api/agent/assist)
│   ├── agent/
│   │   ├── state.py           # Pydantic Request/Response & State models
│   │   ├── decision.py        # LLM reasoning & fallback decision engine
│   │   ├── tools.py           # Deterministic backend tool suite
│   │   └── graph.py           # LangGraph node topology
│   ├── .env.example
│   └── requirements.txt
│
├── src/                       # React Frontend Application
│   ├── components/
│   │   ├── pages/            # 9 Frontend Pages (Dashboard, Assistant, Evidence, Checkpoint, Failure, Arch, LLM Design, Dataset, UI/UX Design)
│   ├── services/
│   │   ├── agentEngine.js     # API bridge & client state engine
│   │   └── deterministicTools.js
│   ├── App.jsx
│   └── main.jsx
│
├── PickAssist_AI_Project_Report.pdf
└── README.md
```

---

## 🛡️ Security & Safety Rules
- **Server-Side API Key Safety**: `LLM_API_KEY` is loaded strictly on the FastAPI server-side. It is NEVER exposed to browser code.
- **Git Protection**: `.env` and `backend/.env` are strictly included in `.gitignore`.
- **Zero State Mutation**: LLM reasoning cannot directly mutate database records.

---

## ⚠️ Amazon Disclaimer
This prototype is an independent proposed design for an Amazon-style pick-centre workflow. It does not claim visibility into, or reproduce, Amazon’s proprietary internal systems, processes, data, or production AI architecture. Any warehouse data shown in the prototype is synthetic/demo data unless explicitly identified otherwise.
