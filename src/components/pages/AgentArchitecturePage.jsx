import React from 'react';
import { Cpu, ArrowDown, Database, BookOpen, History, ShieldAlert, Sparkles, CheckCircle2, XCircle } from 'lucide-react';
import AmazonDisclaimerBanner from '../AmazonDisclaimerBanner';
import ProviderMetadataPanel from '../ProviderMetadataPanel';

export default function AgentArchitecturePage({ agentState }) {
  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-16">
      
      <AmazonDisclaimerBanner />

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex items-center justify-between shadow-xl">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-cyan-600/20 text-cyan-400 rounded-xl border border-cyan-500/30">
            <Cpu className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">Agent Graph State Architecture</h1>
            <p className="text-xs text-slate-400">
              End-to-end evidence-grounded decision pipeline with LangGraph interrupt() checkpoint
            </p>
          </div>
        </div>

        <span className="text-xs bg-slate-800 border border-slate-700 text-cyan-400 font-mono px-3 py-1 rounded-lg">
          State Engine: Active
        </span>
      </div>

      <ProviderMetadataPanel agentState={agentState} />

      {/* Visual Diagram Canvas */}
      <div className="glass-card rounded-2xl border border-slate-800 p-6 sm:p-8 space-y-6 shadow-2xl">
        <h3 className="text-base font-bold text-white uppercase tracking-wider pb-3 border-b border-slate-800 text-center">
          Agent Executable Graph Topology
        </h3>

        <div className="max-w-3xl mx-auto space-y-4 text-xs font-mono">
          
          {/* Level 1: Operator */}
          <div className="bg-blue-900/30 border border-blue-500/40 p-3 rounded-xl text-center text-blue-300 font-bold">
            OPERATOR (Pick Centre Station P-07)
          </div>
          
          <div className="flex justify-center"><ArrowDown className="w-4 h-4 text-cyan-400 animate-bounce" /></div>

          {/* Level 2: PickAssist UI */}
          <div className="bg-slate-900 border border-slate-700 p-3 rounded-xl text-center text-white font-bold">
            PickAssist UI (React / Vite Frontend)
          </div>

          <div className="flex justify-center"><ArrowDown className="w-4 h-4 text-cyan-400 animate-bounce" /></div>

          {/* Level 3: Agent Graph State */}
          <div className="bg-indigo-900/30 border border-indigo-500/40 p-3 rounded-xl text-center text-indigo-300 font-bold">
            Agent Graph (LangGraph AgentState Engine)
          </div>

          <div className="flex justify-center"><ArrowDown className="w-4 h-4 text-cyan-400 animate-bounce" /></div>

          {/* Level 4: Deterministic Tools Suite */}
          <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl space-y-2">
            <div className="text-center font-bold text-slate-400 uppercase text-[11px] font-sans">
              Deterministic Tools Suite (Read-Only)
            </div>
            <div className="grid grid-cols-3 gap-2 text-center text-[10px]">
              <div className="bg-slate-900 border border-slate-800 p-2 rounded text-cyan-300 font-bold flex flex-col items-center gap-1">
                <Database className="w-3.5 h-3.5" />
                get_inventory()
              </div>
              <div className="bg-slate-900 border border-slate-800 p-2 rounded text-indigo-300 font-bold flex flex-col items-center gap-1">
                <History className="w-3.5 h-3.5" />
                get_pick_history()
              </div>
              <div className="bg-slate-900 border border-slate-800 p-2 rounded text-emerald-300 font-bold flex flex-col items-center gap-1">
                <BookOpen className="w-3.5 h-3.5" />
                search_sop()
              </div>
            </div>
          </div>

          <div className="flex justify-center"><ArrowDown className="w-4 h-4 text-cyan-400 animate-bounce" /></div>

          {/* Level 5: Evidence Collection */}
          <div className="bg-emerald-900/30 border border-emerald-500/40 p-3 rounded-xl text-center text-emerald-300 font-bold">
            Evidence Provenance Log (Ground Truth)
          </div>

          <div className="flex justify-center"><ArrowDown className="w-4 h-4 text-cyan-400 animate-bounce" /></div>

          {/* Level 6: ONE LLM DECISION */}
          <div className="bg-purple-900/30 border border-purple-500/40 p-4 rounded-xl text-center space-y-1">
            <div className="text-purple-300 font-bold flex items-center justify-center gap-1">
              <Sparkles className="w-4 h-4" />
              ONE LLM DECISION STEP
            </div>
            <div className="text-[10px] text-slate-400 font-sans">
              Classifies exception & formulates ONE single recommended next action
            </div>
          </div>

          <div className="flex justify-center"><ArrowDown className="w-4 h-4 text-cyan-400 animate-bounce" /></div>

          {/* Level 7: Recommended Action */}
          <div className="bg-slate-900 border border-slate-700 p-3 rounded-xl text-center text-cyan-300 font-bold">
            Recommended Action: CREATE_QUANTITY_MISMATCH_EXCEPTION
          </div>

          <div className="flex justify-center"><ArrowDown className="w-4 h-4 text-amber-400 animate-bounce" /></div>

          {/* Level 8: ACTION BOUNDARY & interrupt() */}
          <div className="bg-amber-950/40 border border-amber-500/50 p-4 rounded-xl text-center space-y-2">
            <div className="text-amber-400 font-bold flex items-center justify-center gap-1 text-sm font-sans">
              <ShieldAlert className="w-4 h-4" />
              ACTION BOUNDARY — LangGraph interrupt() Checkpoint
            </div>
            <div className="text-[11px] text-amber-200">
              Execution pauses. Requires explicit Human Operator Confirmation.
            </div>
          </div>

          <div className="flex justify-center"><ArrowDown className="w-4 h-4 text-slate-500" /></div>

          {/* Level 9: Confirm vs Reject Branch */}
          <div className="grid grid-cols-2 gap-4">
            
            {/* Left Branch: Confirm */}
            <div className="bg-emerald-950/40 border border-emerald-500/40 p-3 rounded-xl text-center space-y-2">
              <div className="text-emerald-400 font-bold flex items-center justify-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Operator Confirms
              </div>
              <div className="text-[10px] text-slate-300">
                Execute `create_exception()` Tool → System Update (`EXC-20481`)
              </div>
            </div>

            {/* Right Branch: Reject */}
            <div className="bg-rose-950/40 border border-rose-500/40 p-3 rounded-xl text-center space-y-2">
              <div className="text-rose-400 font-bold flex items-center justify-center gap-1">
                <XCircle className="w-3.5 h-3.5" />
                Operator Rejects
              </div>
              <div className="text-[10px] text-slate-300">
                Action Cancelled → Zero System State Mutation → Recovery Options
              </div>
            </div>

          </div>

        </div>
      </div>

    </div>
  );
}
