import React from 'react';
import { 
  BarChart3, 
  CheckCircle2, 
  Clock, 
  ShieldAlert, 
  Cpu, 
  ArrowRight, 
  ArrowDown,
  User, 
  Bot, 
  Database, 
  BookOpen, 
  BrainCircuit, 
  CheckSquare, 
  Sliders,
  Sparkles
} from 'lucide-react';
import { AI_INSIGHTS_DATA } from '../data/mockData';

export default function AiInsightsView({ onOpenArchitecture }) {
  const stepsFlow = [
    { title: "Operator", desc: "Encounters problem during pick", icon: User, color: "text-blue-400", bg: "bg-blue-500/10 border-blue-500/30" },
    { title: "AI Assistant", desc: "Receives natural language query", icon: Bot, color: "text-cyan-400", bg: "bg-cyan-500/10 border-cyan-500/30" },
    { title: "Inventory / Order Data", desc: "Checks live SKU & bin metrics", icon: Database, color: "text-indigo-400", bg: "bg-indigo-500/10 border-indigo-500/30" },
    { title: "SOP / Knowledge Base", desc: "Retrieves fulfillment procedures", icon: BookOpen, color: "text-purple-400", bg: "bg-purple-500/10 border-purple-500/30" },
    { title: "AI Reasoning", desc: "Evaluates root cause & variance", icon: BrainCircuit, color: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/30" },
    { title: "Recommended Action", desc: "Generates clear step-by-step guidance", icon: CheckSquare, color: "text-amber-400", bg: "bg-amber-500/10 border-amber-500/30" },
    { title: "Resolve / Escalate", desc: "Operator closes exception ticket", icon: Sliders, color: "text-rose-400", bg: "bg-rose-500/10 border-rose-500/30" },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-16">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-cyan-400" />
            AI Operations Insights
          </h1>
          <p className="text-xs text-slate-400">
            Real-time fulfillment efficiency, exception metrics, and AI assistant resolution impact
          </p>
        </div>

        <button
          onClick={onOpenArchitecture}
          className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-bold px-4 py-2.5 rounded-xl shadow-lg shadow-cyan-500/20 text-xs flex items-center gap-2 self-start sm:self-auto transition-all"
        >
          <Cpu className="w-4 h-4" />
          <span>View Future LLM Architecture</span>
        </button>
      </div>

      {/* Top Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card p-5 rounded-2xl border border-slate-800 relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Exceptions Assisted</p>
              <h3 className="text-3xl font-extrabold text-white mt-1">{AI_INSIGHTS_DATA.exceptionsAssisted}</h3>
              <p className="text-[11px] text-cyan-400 mt-1 font-medium">100% LLM triage coverage</p>
            </div>
            <div className="p-3 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 rounded-xl">
              <Bot className="w-6 h-6" />
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-cyan-500"></div>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-800 relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Issues Resolved</p>
              <h3 className="text-3xl font-extrabold text-emerald-400 mt-1">{AI_INSIGHTS_DATA.issuesResolved}</h3>
              <p className="text-[11px] text-emerald-300 mt-1 font-medium">{AI_INSIGHTS_DATA.resolutionRatePercent}% Floor Resolution Rate</p>
            </div>
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl">
              <CheckCircle2 className="w-6 h-6" />
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-emerald-500"></div>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-800 relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Avg Resolution Time</p>
              <h3 className="text-3xl font-extrabold text-blue-400 mt-1">{AI_INSIGHTS_DATA.avgResolutionTimeSec} <span className="text-sm font-normal text-slate-400">sec</span></h3>
              <p className="text-[11px] text-blue-300 mt-1 font-medium">-65% faster vs manual call</p>
            </div>
            <div className="p-3 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-xl">
              <Clock className="w-6 h-6" />
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-blue-500"></div>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-800 relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Escalations</p>
              <h3 className="text-3xl font-extrabold text-amber-400 mt-1">{AI_INSIGHTS_DATA.escalations}</h3>
              <p className="text-[11px] text-amber-300 mt-1 font-medium">Only 18% require supervisor</p>
            </div>
            <div className="p-3 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-xl">
              <ShieldAlert className="w-6 h-6" />
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-amber-500"></div>
        </div>
      </div>

      {/* Exception Types Distribution Breakdown */}
      <div className="glass-card rounded-2xl border border-slate-800 p-6 space-y-6">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-blue-400" />
              Exception Types Distribution
            </h3>
            <p className="text-xs text-slate-400">Categorization of reported shift exceptions</p>
          </div>
          <span className="text-xs font-mono text-cyan-400 bg-slate-900 border border-slate-800 px-3 py-1 rounded-lg">
            Total Logged: 28
          </span>
        </div>

        <div className="space-y-4">
          {AI_INSIGHTS_DATA.exceptionTypes.map((item) => (
            <div key={item.name} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-200">{item.name}</span>
                <div className="space-x-3 text-right">
                  <span className="text-slate-400 font-mono">{item.count} cases</span>
                  <span className="text-cyan-400 font-bold font-mono">{item.percentage}%</span>
                </div>
              </div>
              <div className="w-full h-3 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                <div 
                  className="h-full rounded-full transition-all duration-500"
                  style={{ 
                    width: `${item.percentage}%`,
                    backgroundColor: item.color 
                  }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* How PickAssist AI Works - Visual Flow Section */}
      <div className="glass-card rounded-2xl border border-slate-800 p-6 sm:p-8 space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-1">
          <span className="bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider inline-flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" /> Core Architecture Flow
          </span>
          <h2 className="text-2xl font-black text-white mt-2">How PickAssist AI Works</h2>
          <p className="text-xs text-slate-400">
            End-to-end autonomous reasoning pipeline for fulfillment operators
          </p>
        </div>

        {/* Desktop Horizontal Flow */}
        <div className="hidden lg:grid grid-cols-7 gap-2 items-center pt-4">
          {stepsFlow.map((step, idx) => {
            const IconComp = step.icon;
            const isLast = idx === stepsFlow.length - 1;

            return (
              <React.Fragment key={idx}>
                <div className={`p-4 rounded-xl border ${step.bg} flex flex-col items-center text-center space-y-2 relative group hover:scale-105 transition-transform`}>
                  <div className={`w-8 h-8 rounded-lg bg-slate-900/80 border border-slate-700 flex items-center justify-center ${step.color}`}>
                    <IconComp className="w-4 h-4" />
                  </div>
                  <h4 className="text-xs font-bold text-white">{step.title}</h4>
                  <p className="text-[10px] text-slate-400 leading-tight">{step.desc}</p>
                </div>

                {!isLast && (
                  <div className="flex justify-center text-slate-600">
                    <ArrowRight className="w-4 h-4 text-cyan-500/60 animate-pulse" />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Mobile / Tablet Vertical Flow */}
        <div className="lg:hidden space-y-3 pt-2">
          {stepsFlow.map((step, idx) => {
            const IconComp = step.icon;
            const isLast = idx === stepsFlow.length - 1;

            return (
              <div key={idx} className="flex flex-col items-center">
                <div className={`w-full p-4 rounded-xl border ${step.bg} flex items-center space-x-3`}>
                  <div className={`w-9 h-9 rounded-lg bg-slate-900/80 border border-slate-700 flex items-center justify-center shrink-0 ${step.color}`}>
                    <IconComp className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">{step.title}</h4>
                    <p className="text-[11px] text-slate-400">{step.desc}</p>
                  </div>
                </div>

                {!isLast && (
                  <ArrowDown className="w-4 h-4 text-cyan-500/60 my-1 animate-pulse" />
                )}
              </div>
            );
          })}
        </div>

      </div>

    </div>
  );
}
