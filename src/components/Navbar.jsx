import React from 'react';
import { 
  Bot, 
  LayoutDashboard, 
  MessageSquareCode, 
  FileSearch, 
  ShieldAlert, 
  AlertTriangle, 
  Cpu, 
  Play, 
  Sparkles,
  User,
  Terminal,
  Code2,
  Database,
  Layout
} from 'lucide-react';

export default function Navbar({ 
  activeTab, 
  setActiveTab, 
  onStartDemoScenario, 
  onTriggerToolFailure,
  agentState
}) {
  return (
    <header className="bg-slate-900/90 border-b border-slate-800 backdrop-blur-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Brand Logo */}
          <div 
            className="flex items-center space-x-3 cursor-pointer shrink-0" 
            onClick={() => setActiveTab('dashboard')}
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-400 flex items-center justify-center shadow-lg shadow-blue-500/20">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-extrabold text-base text-white tracking-tight">PickAssist</span>
                <span className="bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 text-[10px] px-1.5 py-0.2 rounded font-bold uppercase flex items-center gap-0.5">
                  <Sparkles className="w-3 h-3" /> Agent
                </span>
              </div>
              <p className="text-[10px] text-slate-400 hidden xl:block">
                Evidence-Grounded Operator Copilot
              </p>
            </div>
          </div>

          {/* Nav Tabs */}
          <nav className="flex space-x-1 overflow-x-auto py-1">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
              { id: 'assistant', label: 'AI Assistant', icon: MessageSquareCode, badge: 'Grounding' },
              { id: 'evidence', label: 'Evidence', icon: FileSearch },
              { id: 'checkpoint', label: 'Checkpoint', icon: ShieldAlert, badge: 'interrupt()' },
              { id: 'failure', label: 'Failure Demo', icon: AlertTriangle },
              { id: 'architecture', label: 'Agent Arch', icon: Cpu },
              { id: 'llmdesign', label: 'LLM Design', icon: Code2 },
              { id: 'dataset', label: 'Dataset', icon: Database },
              { id: 'uiuxdesign', label: 'UI/UX Design', icon: Layout, badge: 'Master' },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all shrink-0 ${
                    isActive
                      ? 'bg-blue-600/20 text-cyan-300 border border-blue-500/40 shadow-inner'
                      : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-cyan-400' : 'text-slate-400'}`} />
                  <span>{tab.label}</span>
                  {tab.badge && (
                    <span className="bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[9px] px-1 rounded font-mono font-bold">
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Quick Guided Demo Trigger */}
          <div className="hidden lg:flex items-center space-x-2">
            <button
              onClick={onStartDemoScenario}
              className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold px-3 py-1.5 rounded-lg shadow-md shadow-cyan-500/20 text-xs flex items-center gap-1.5 transition-all"
              title="Start Guided Demo Scenario"
            >
              <Play className="w-3.5 h-3.5 fill-white" />
              <span>Start Demo</span>
            </button>
          </div>

        </div>
      </div>
    </header>
  );
}
