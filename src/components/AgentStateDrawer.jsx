import React, { useState } from 'react';
import { Terminal, ChevronDown, ChevronUp, Code2, Copy, Check } from 'lucide-react';

export default function AgentStateDrawer({ agentState }) {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(JSON.stringify(agentState, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-lg transition-all my-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 bg-slate-900 hover:bg-slate-800/80 flex items-center justify-between text-xs font-bold text-slate-300 transition-colors"
      >
        <span className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-cyan-400" />
          <span>Explicit Agent Graph State Panel ({agentState?.action_status || "IDLE"})</span>
          <span className="bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 text-[10px] px-2 py-0.5 rounded font-mono font-normal">
            Run ID: {agentState?.run_id}
          </span>
        </span>
        
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-slate-400 font-mono hidden sm:inline">
            Click to {isOpen ? "Collapse" : "Expand State JSON"}
          </span>
          {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </div>
      </button>

      {isOpen && (
        <div className="p-4 bg-slate-950 border-t border-slate-800 space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>AgentState Key-Value Store</span>
            <button
              onClick={handleCopy}
              className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded text-[11px] font-mono flex items-center gap-1 transition-colors"
            >
              {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
              {copied ? "Copied" : "Copy JSON"}
            </button>
          </div>

          <pre className="p-4 bg-slate-900/90 border border-slate-800 rounded-xl text-[11px] font-mono text-cyan-300 overflow-x-auto max-h-96 leading-relaxed">
{JSON.stringify(agentState, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}
