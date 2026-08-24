import React from 'react';
import { 
  X, 
  Cpu, 
  ArrowDown, 
  Terminal, 
  Database, 
  FileText, 
  History, 
  AlertTriangle, 
  BookOpen, 
  Sparkles,
  Code2,
  CheckCircle2
} from 'lucide-react';

export default function ArchitectureModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl space-y-6 p-6 sm:p-8 relative">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-2 bg-slate-800 border border-slate-700 rounded-xl transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="space-y-1 pr-8">
          <div className="flex items-center space-x-2">
            <span className="bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 text-xs px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> Production Blueprint
            </span>
          </div>
          <h2 className="text-2xl font-black text-white">Future Production LLM Architecture</h2>
          <p className="text-xs text-slate-400">
            How PickAssist AI transitions seamlessly from prototype mock data to an autonomous LLM Agent with Tool Calling
          </p>
        </div>

        {/* Architecture Flow Diagram */}
        <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-4">
          
          {/* Level 1: Operator UI */}
          <div className="bg-blue-900/30 border border-blue-500/40 rounded-xl p-3.5 text-center">
            <div className="font-bold text-sm text-blue-300">Operator UI (React Frontend)</div>
            <div className="text-[11px] text-slate-400">Captures operator speech/text query & pick state context</div>
          </div>

          <div className="flex justify-center">
            <ArrowDown className="w-4 h-4 text-cyan-400 animate-bounce" />
          </div>

          {/* Level 2: FastAPI Backend */}
          <div className="bg-indigo-900/30 border border-indigo-500/40 rounded-xl p-3.5 text-center">
            <div className="font-bold text-sm text-indigo-300">FastAPI Backend (API Gateway & Middleware)</div>
            <div className="text-[11px] text-slate-400">Session authentication, websockets/SSE stream, rate limiting</div>
          </div>

          <div className="flex justify-center">
            <ArrowDown className="w-4 h-4 text-cyan-400 animate-bounce" />
          </div>

          {/* Level 3: LLM Agent */}
          <div className="bg-purple-900/30 border border-purple-500/40 rounded-xl p-3.5 text-center">
            <div className="font-bold text-sm text-purple-300">LLM Agent (Gemini / Anthropic / AGY SDK)</div>
            <div className="text-[11px] text-slate-400">Autonomous reasoning, prompt instructions, tool invocation decider</div>
          </div>

          <div className="flex justify-center">
            <ArrowDown className="w-4 h-4 text-cyan-400 animate-bounce" />
          </div>

          {/* Level 4: Tool Calling Branching */}
          <div>
            <div className="text-center text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
              Autonomous Tool Calling Suite
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
              <div className="bg-slate-900 border border-cyan-500/30 p-2.5 rounded-xl text-center space-y-1">
                <Database className="w-4 h-4 text-cyan-400 mx-auto" />
                <div className="text-xs font-bold text-white">Inventory Tool</div>
                <div className="text-[10px] text-slate-400">Query WMS DB</div>
              </div>

              <div className="bg-slate-900 border border-cyan-500/30 p-2.5 rounded-xl text-center space-y-1">
                <FileText className="w-4 h-4 text-blue-400 mx-auto" />
                <div className="text-xs font-bold text-white">Order Tool</div>
                <div className="text-[10px] text-slate-400">Check tote details</div>
              </div>

              <div className="bg-slate-900 border border-cyan-500/30 p-2.5 rounded-xl text-center space-y-1">
                <History className="w-4 h-4 text-indigo-400 mx-auto" />
                <div className="text-xs font-bold text-white">Pick History Tool</div>
                <div className="text-[10px] text-slate-400">Audit aisle scans</div>
              </div>

              <div className="bg-slate-900 border border-cyan-500/30 p-2.5 rounded-xl text-center space-y-1">
                <AlertTriangle className="w-4 h-4 text-amber-400 mx-auto" />
                <div className="text-xs font-bold text-white">Exception Tool</div>
                <div className="text-[10px] text-slate-400">Create ticket</div>
              </div>

              <div className="bg-slate-900 border border-cyan-500/30 p-2.5 rounded-xl text-center space-y-1">
                <BookOpen className="w-4 h-4 text-emerald-400 mx-auto" />
                <div className="text-xs font-bold text-white">SOP/RAG Tool</div>
                <div className="text-[10px] text-slate-400">Vector search SOP</div>
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <ArrowDown className="w-4 h-4 text-cyan-400 animate-bounce" />
          </div>

          {/* Level 5: Response */}
          <div className="bg-emerald-900/30 border border-emerald-500/40 rounded-xl p-3.5 text-center">
            <div className="font-bold text-sm text-emerald-300">Synthesized Response to Operator</div>
            <div className="text-[11px] text-slate-400">Formatted recommended actions & single-click exception creation</div>
          </div>

        </div>

        {/* Integration Code Snippet */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-slate-300">
            <span className="flex items-center gap-1.5">
              <Code2 className="w-4 h-4 text-cyan-400" />
              Mock AI to Real API Swap Point (`src/services/mockAiService.js`)
            </span>
            <span className="text-slate-500 font-mono">JavaScript</span>
          </div>

          <pre className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs font-mono text-cyan-300 overflow-x-auto leading-relaxed">
{`// CURRENT PROTOTYPE (MOCK SERVICE):
export async function processUserMessage(userQuery, activeItem) {
  // Predefined keyword matching & simulated tool logs
  return mockAiResponse(userQuery);
}

// PRODUCTION SWAP (CONNECT REAL LLM BACKEND):
export async function processUserMessage(userQuery, activeItem) {
  const response = await fetch("https://api.pickassist.internal/v1/agent/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query: userQuery,
      context: { sku: activeItem.sku, bin: activeItem.binCode, operatorId: "OP-1042" }
    })
  });
  return await response.json(); // Returns structured LLM output + tool logs
}`}
          </pre>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            onClick={onClose}
            className="bg-slate-800 hover:bg-slate-700 text-white font-bold px-6 py-2.5 rounded-xl border border-slate-700 text-xs transition-colors"
          >
            Close Architecture Blueprint
          </button>
        </div>

      </div>
    </div>
  );
}
