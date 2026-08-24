import React, { useState } from 'react';
import { Cpu, Terminal, Code2, ShieldAlert, Sparkles, Database, FileText, Lock, Copy, Check, ArrowRight, Layers } from 'lucide-react';
import AmazonDisclaimerBanner from '../AmazonDisclaimerBanner';
import ProviderMetadataPanel from '../ProviderMetadataPanel';

export default function LlmDesignPage({ agentState }) {
  const [activeTab, setActiveTab] = useState('prompt');
  const [copied, setCopied] = useState(false);

  const systemPrompt = `# PickAssist AI - Operator Assistant System Prompt

SYSTEM ROLE:
You are PickAssist AI, an expert evidence-grounded AI copilot for e-commerce pick-centre operators. Your job is to analyze picking exceptions (missing item, quantity mismatch, wrong item, damaged item, barcode scan issue, location access issue) and recommend ONE next action.

STRICT OPERATIONAL CONSTRAINTS:
1. EVIDENCE GROUNDING ONLY:
   - You MUST base all factual statements regarding stock counts, locations, and SKU specs STRICTLY on tool results provided in the evidence provenance payload.
   - You MUST NEVER invent, assume, or fabricate inventory numbers, stock activity, or bin addresses.
   - If evidence is missing or a tool failed, clearly state that evidence is unavailable.

2. ONE SINGLE DECISION & RECOMMENDATION:
   - Classify the issue into exactly ONE exception category: [QUANTITY_MISMATCH, ITEM_MISSING, WRONG_ITEM, BARCODE_ISSUE, DAMAGED_ITEM, LOCATION_PROBLEM].
   - Formulate ONE recommended action string (e.g., "CREATE_QUANTITY_MISMATCH_EXCEPTION").
   - Provide concise, numbered step-by-step guidance based on retrieved SOP procedures.

3. ACTION BOUNDARY & READ-ONLY LIMITATION:
   - You are a READ-ONLY reasoning agent. You CANNOT directly execute database mutations or close tickets.
   - All state-changing recommendations MUST pass to the Human-in-the-Loop (interrupt()) boundary for explicit operator confirmation.

OUTPUT FORMAT (JSON ONLY):
{
  "classified_exception": "QUANTITY_MISMATCH",
  "confidence_score": 0.98,
  "observed_facts": {
    "system_quantity": 3,
    "operator_reported_found": 2,
    "variance": -1,
    "location": "A12-B-07"
  },
  "recommended_action": "CREATE_QUANTITY_MISMATCH_EXCEPTION",
  "recommended_steps": [
    "1. Re-scan bin barcode A12-B-07",
    "2. Check adjacent bin A12-B-08",
    "3. Record shortage if unresolved"
  ],
  "reasoning": "System stock count is 3 while operator physically reported finding 2. Variance of -1 unit requires shortage record."
}`;

  const langgraphNodes = [
    {
      id: "node-1",
      name: "1. Input Ingestion Node",
      type: "Entry Node",
      desc: "Captures operator query, order ID, SKU, and location context into AgentState.",
      code: "def ingest_operator_input(state: AgentState) -> AgentState:"
    },
    {
      id: "node-2",
      name: "2. Deterministic Evidence Node",
      type: "Tool Execution Node",
      desc: "Executes read-only deterministic tools (get_inventory, get_pick_history, search_sop) to gather ground truth facts.",
      code: "async font_gather_evidence(state: AgentState) -> AgentState:"
    },
    {
      id: "node-3",
      name: "3. ONE LLM Decision Node",
      type: "Reasoning Node",
      desc: "Invokes LLM with System Prompt + Evidence Payload. Classifies exception and recommends ONE next action.",
      code: "def llm_reasoning_step(state: AgentState) -> AgentState:"
    },
    {
      id: "node-4",
      name: "4. Action Boundary Node",
      type: "LangGraph interrupt() Checkpoint",
      desc: "Halts execution graph before state mutation. Emits payload for human operator approval.",
      code: "operator_decision = interrupt({'proposed_action': rec, 'evidence': state['evidence']})"
    },
    {
      id: "node-5",
      name: "5. Human Decision Node",
      type: "Conditional Edge",
      desc: "Evaluates operator input. Routes to Deterministic Execution if CONFIRMED, or Cancelled State if REJECTED.",
      code: "if decision == 'CONFIRM': return 'execute_action' else: return 'cancel_action'"
    },
    {
      id: "node-6",
      name: "6. Deterministic Execution Node",
      type: "State Mutation Node",
      desc: "Executes state-changing tool (create_exception) ONLY after human confirmation.",
      code: "async def execute_action_tool(state: AgentState) -> AgentState:"
    },
    {
      id: "node-7",
      name: "7. Fault Recovery Node",
      type: "Fallback Handler Node",
      desc: "Handles tool failures (503 Service Unavailable). Preserves graph state without hallucinating evidence.",
      code: "def handle_tool_failure(state: AgentState, error: Exception) -> AgentState:"
    }
  ];

  const toolSchemas = [
    {
      name: "get_inventory",
      desc: "Queries WMS Stock Ledger for system quantity",
      schema: `{
  "name": "get_inventory",
  "description": "Fetch system inventory record for SKU at location",
  "parameters": {
    "type": "object",
    "properties": {
      "sku": { "type": "string", "example": "WH-45892" },
      "location": { "type": "string", "example": "A12-B-07" }
    },
    "required": ["sku", "location"]
  }
}`
    },
    {
      name: "search_sop",
      desc: "Retrieves vector RAG Standard Operating Procedure",
      schema: `{
  "name": "search_sop",
  "description": "Retrieve SOP procedure for exception category",
  "parameters": {
    "type": "object",
    "properties": {
      "exception_type": { "type": "string", "enum": ["QUANTITY_MISMATCH", "ITEM_MISSING", "WRONG_ITEM", "BARCODE_ISSUE"] }
    },
    "required": ["exception_type"]
  }
}`
    },
    {
      name: "create_exception",
      desc: "Executes state-changing exception creation after interrupt() approval",
      schema: `{
  "name": "create_exception",
  "description": "Creates exception ticket in WMS system after human confirmation",
  "parameters": {
    "type": "object",
    "properties": {
      "exception_type": { "type": "string" },
      "details": {
        "type": "object",
        "properties": {
          "order_id": { "type": "string" },
          "sku": { "type": "string" },
          "expected": { "type": "integer" },
          "found": { "type": "integer" },
          "location": { "type": "string" }
        }
      }
    },
    "required": ["exception_type", "details"]
  }
}`
    }
  ];

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-16">
      
      <AmazonDisclaimerBanner />

      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-gradient-to-tr from-cyan-600 to-blue-600 text-white rounded-xl shadow-lg shadow-cyan-500/20">
            <Cpu className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white flex items-center gap-2">
              LLM System Architecture & Prompt Design
              <span className="bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 text-xs px-2.5 py-0.5 rounded-full font-semibold">
                Spec v1.0
              </span>
            </h1>
            <p className="text-xs text-slate-400">
              System Instructions, LangGraph Node State Machine, Tool Calling Schemas & Safety Guardrails
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {['prompt', 'nodes', 'schemas', 'guardrails'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                activeTab === tab
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <ProviderMetadataPanel agentState={agentState} />

      {/* TAB 1: SYSTEM PROMPT */}
      {activeTab === 'prompt' && (
        <div className="glass-card rounded-2xl border border-slate-800 p-6 space-y-4 shadow-2xl animate-fadeIn">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center space-x-2">
              <Terminal className="w-5 h-5 text-cyan-400" />
              <h3 className="text-base font-bold text-white">Agent System Prompt Specification</h3>
            </div>
            <button
              onClick={() => handleCopy(systemPrompt)}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-mono flex items-center gap-1.5 transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? "Copied Prompt" : "Copy Prompt"}
            </button>
          </div>

          <pre className="p-4 bg-slate-950 rounded-xl border border-slate-800 text-xs font-mono text-cyan-300 overflow-x-auto leading-relaxed max-h-[600px]">
{systemPrompt}
          </pre>
        </div>
      )}

      {/* TAB 2: LANGGRAPH NODES */}
      {activeTab === 'nodes' && (
        <div className="glass-card rounded-2xl border border-slate-800 p-6 space-y-4 shadow-2xl animate-fadeIn">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center space-x-2">
              <Layers className="w-5 h-5 text-indigo-400" />
              <h3 className="text-base font-bold text-white">LangGraph Node State Machine Topology</h3>
            </div>
            <span className="text-xs font-mono text-cyan-400 bg-slate-900 border border-slate-800 px-3 py-1 rounded-lg">
              7 Node Graph
            </span>
          </div>

          <div className="space-y-4">
            {langgraphNodes.map((node) => (
              <div key={node.id} className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                    {node.name}
                  </h4>
                  <span className="text-[10px] bg-indigo-500/10 text-indigo-300 border border-indigo-500/30 px-2 py-0.5 rounded font-mono font-bold">
                    {node.type}
                  </span>
                </div>
                <p className="text-xs text-slate-300">{node.desc}</p>
                <div className="p-2 bg-slate-950 rounded border border-slate-800 font-mono text-[11px] text-cyan-300">
                  {node.code}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: TOOL SCHEMAS */}
      {activeTab === 'schemas' && (
        <div className="glass-card rounded-2xl border border-slate-800 p-6 space-y-6 shadow-2xl animate-fadeIn">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center space-x-2">
              <Code2 className="w-5 h-5 text-emerald-400" />
              <h3 className="text-base font-bold text-white">Deterministic Tool OpenAPI / JSON Schemas</h3>
            </div>
            <span className="text-xs font-mono text-emerald-400 bg-slate-900 border border-slate-800 px-3 py-1 rounded-lg">
              JSON Schema 2020-12
            </span>
          </div>

          <div className="space-y-6">
            {toolSchemas.map((tool) => (
              <div key={tool.name} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="font-bold text-sm text-cyan-300 font-mono flex items-center gap-2">
                    <Database className="w-4 h-4 text-cyan-400" />
                    {tool.name}
                  </div>
                  <span className="text-xs text-slate-400">{tool.desc}</span>
                </div>
                <pre className="p-4 bg-slate-950 rounded-xl border border-slate-800 text-xs font-mono text-emerald-300 overflow-x-auto leading-relaxed">
{tool.schema}
                </pre>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: SAFETY GUARDRAILS */}
      {activeTab === 'guardrails' && (
        <div className="glass-card rounded-2xl border border-slate-800 p-6 space-y-6 shadow-2xl animate-fadeIn">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center space-x-2">
              <ShieldAlert className="w-5 h-5 text-amber-400" />
              <h3 className="text-base font-bold text-white">Safety Guardrails & Hallucination Mitigation</h3>
            </div>
            <span className="text-xs font-mono text-amber-400 bg-slate-900 border border-slate-800 px-3 py-1 rounded-lg">
              Safety Enforced
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-xl space-y-2">
              <h4 className="font-bold text-amber-300 flex items-center gap-2">
                <Lock className="w-4 h-4" />
                1. Read-Only Reasoning Guarantee
              </h4>
              <p className="text-slate-300 leading-relaxed">
                The LLM model has zero direct write access to database engines or WMS state mutation endpoints. All action proposals must pass through the `interrupt()` human approval gate.
              </p>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-xl space-y-2">
              <h4 className="font-bold text-cyan-300 flex items-center gap-2">
                <Database className="w-4 h-4" />
                2. Grounding Validation Policy
              </h4>
              <p className="text-slate-300 leading-relaxed">
                Every numerical claim (system inventory, physical found, variance) must be backed by an evidence provenance ID (e.g., `INV-1024`). Hallucinated or unverified numbers are rejected by middleware validators.
              </p>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-xl space-y-2">
              <h4 className="font-bold text-indigo-300 flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                3. Single Decision Bounding
              </h4>
              <p className="text-slate-300 leading-relaxed">
                The agent is bounded to exactly ONE conceptual LLM reasoning step per operator query. Cascading tool execution loops are disallowed.
              </p>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-xl space-y-2">
              <h4 className="font-bold text-emerald-300 flex items-center gap-2">
                <ShieldAlert className="w-4 h-4" />
                4. Tool Failure Recovery
              </h4>
              <p className="text-slate-300 leading-relaxed">
                When APIs return errors (e.g. 503 Service Unavailable), the agent preserves graph state, avoids inventing fake data, and triggers human escalation protocols.
              </p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
