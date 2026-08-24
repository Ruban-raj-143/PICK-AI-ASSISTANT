# PickAssist AI — Evidence-Grounded LLM Agent for Pick Centre Operators

**PickAssist AI** is a modern frontend prototype and architectural blueprint for an evidence-grounded AI copilot designed for e-commerce fulfillment pick-centre operators.

---

## ⚡ Key Highlights
- **Evidence-Grounded Reasoning**: LLM decisions are strictly backed by deterministic tool outputs (WMS stock ledgers, audit history, SOP RAG).
- **Strict Separation**: Clean UI demarcation between **OBSERVED FACTS** (ground truth) and **PROPOSED DESIGN** (AI recommendation).
- **ONE LLM Decision**: Single conceptual classification step preventing cascading LLM loops.
- **Safety Action Boundary (`interrupt()`)**: State-changing actions (`create_exception`) NEVER run without explicit human operator confirmation.
- **Fault Recovery**: Preserves graph state and prevents hallucination when inventory APIs fail.
- **Provider Metadata**: Transparently displays `Provider: Mock / Not Connected`, `Model: Not Connected`, and `Run ID`.

---

## 🚀 How to Run the Frontend Locally

### Prerequisites
- Node.js (v18+ recommended)
- npm

### Installation & Execution
```bash
# 1. Install dependencies
npm install

# 2. Run local development server
npm run dev
```

The application will launch live at **`http://localhost:5173/`**.

To verify production build:
```bash
npm run build
```

---

## 📁 Repository Structure
```
PICK AI/
├── agent/
│   ├── graph/state.py         # Python LangGraph AgentState TypedDict reference
│   ├── tools/mock_tools.py    # Python deterministic read/write tool suite
│   ├── state/                 # State persistence definitions
│   └── README.md
│
├── docs/
│   ├── problem-statement.md   # Fulfillment exception analysis
│   ├── agent-design.md        # State graph & action boundary specification
│   ├── architecture.md       # End-to-end system topology
│   └── project-report.md      # Comprehensive technical summary
│
├── src/
│   ├── components/
│   │   ├── pages/            # 6 Frontend Pages (Dashboard, AI Assistant, Evidence, Checkpoint, Failure, Architecture)
│   │   ├── ActionBoundaryBanner.jsx
│   │   ├── AmazonDisclaimerBanner.jsx
│   │   ├── EvidenceProvenancePanel.jsx
│   │   ├── ProviderMetadataPanel.jsx
│   │   └── AgentStateDrawer.jsx
│   │
│   ├── data/                 # Mock warehouse data & SOPs
│   ├── services/
│   │   ├── deterministicTools.js # Deterministic JavaScript tool suite
│   │   └── agentEngine.js        # Graph state engine & interrupt() simulator
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── PickAssist_AI_Project_Report.pdf  # Generated 25-section executive report
└── README.md
```

---

## ⚠️ Amazon Disclaimer
This prototype is an independent proposed design for an Amazon-style pick-centre workflow. It does not claim visibility into, or reproduce, Amazon’s proprietary internal systems, processes, data, or production AI architecture. Any warehouse data shown in the prototype is synthetic/demo data unless explicitly identified otherwise.
