import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import AgentStateDrawer from './components/AgentStateDrawer';

// Pages
import OperatorDashboardPage from './components/pages/OperatorDashboardPage';
import AiAssistantPage from './components/pages/AiAssistantPage';
import EvidenceViewPage from './components/pages/EvidenceViewPage';
import HumanCheckpointPage from './components/pages/HumanCheckpointPage';
import FailureRecoveryPage from './components/pages/FailureRecoveryPage';
import AgentArchitecturePage from './components/pages/AgentArchitecturePage';
import LlmDesignPage from './components/pages/LlmDesignPage';
import DatasetViewerPage from './components/pages/DatasetViewerPage';
import UiUxDesignPage from './components/pages/UiUxDesignPage';

// Engine & State
import { createInitialState, runAgentInvestigation, resumeAfterInterrupt } from './services/agentEngine';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [agentState, setAgentState] = useState(createInitialState());

  // Initialize initial investigation evidence on app load
  useEffect(() => {
    runAgentInvestigation(agentState).then(updated => {
      setAgentState(updated);
    });
  }, []);

  // Handler: Start Guided Demo Scenario
  const handleStartDemoScenario = async () => {
    const fresh = createInitialState({
      operator_message: "I found only 2 items, but the system says 3."
    });
    setAgentState(fresh);
    const updated = await runAgentInvestigation(fresh);
    setAgentState(updated);
    setActiveTab('assistant');
  };

  // Handler: Trigger Tool Failure Demo
  const handleTriggerToolFailure = async () => {
    const fresh = createInitialState();
    setAgentState({ ...fresh, action_status: "INVESTIGATING" });
    const failedState = await runAgentInvestigation(fresh, { simulateToolFailure: true });
    setAgentState(failedState);
    setActiveTab('failure');
  };

  // Handler: Confirm Action at Checkpoint
  const handleConfirmAction = async () => {
    const updated = await resumeAfterInterrupt(agentState, true);
    setAgentState(updated);
    return updated;
  };

  // Handler: Reject Action at Checkpoint
  const handleRejectAction = async () => {
    const updated = await resumeAfterInterrupt(agentState, false);
    setAgentState(updated);
    return updated;
  };

  // Recovery Handlers
  const handleRetryTool = async () => {
    const updated = await runAgentInvestigation(agentState, { simulateToolFailure: false });
    setAgentState(updated);
    if (updated.action_status !== "FAILED") {
      setActiveTab('assistant');
    }
  };

  const handleUseAvailableEvidence = async () => {
    setAgentState(prev => ({
      ...prev,
      action_status: "PENDING_CONFIRMATION",
      error_state: null,
      llm_decision: {
        classified_exception: "QUANTITY_MISMATCH",
        reasoning: "Using cached last-known evidence: Expected 3, Found 2.",
        recommended_action: "CREATE_QUANTITY_MISMATCH_EXCEPTION"
      }
    }));
    setActiveTab('assistant');
  };

  const handleEscalateSupervisor = async () => {
    setAgentState(prev => ({
      ...prev,
      action_status: "ESCALATED_TO_SUPERVISOR",
      execution_result: {
        message: "Escalated to Area Manager. Cycle counter dispatched manually.",
        status: "ESCALATED"
      }
    }));
    setActiveTab('checkpoint');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      
      {/* Top Navbar */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        onStartDemoScenario={handleStartDemoScenario}
        onTriggerToolFailure={handleTriggerToolFailure}
        agentState={agentState}
      />

      {/* Main View Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        
        {activeTab === 'dashboard' && (
          <OperatorDashboardPage 
            agentState={agentState}
            onStartDemoScenario={handleStartDemoScenario}
            onTriggerToolFailure={handleTriggerToolFailure}
            onAskAi={() => setActiveTab('assistant')}
            onReportProblem={() => setActiveTab('assistant')}
            onNavigateTab={setActiveTab}
          />
        )}

        {activeTab === 'assistant' && (
          <AiAssistantPage 
            agentState={agentState}
            onReviewProposedAction={() => setActiveTab('checkpoint')}
            onNavigateTab={setActiveTab}
          />
        )}

        {activeTab === 'evidence' && (
          <EvidenceViewPage 
            agentState={agentState}
            onNavigateTab={setActiveTab}
          />
        )}

        {activeTab === 'checkpoint' && (
          <HumanCheckpointPage 
            agentState={agentState}
            onConfirmAction={handleConfirmAction}
            onRejectAction={handleRejectAction}
            onBackToPicking={() => setActiveTab('dashboard')}
          />
        )}

        {activeTab === 'failure' && (
          <FailureRecoveryPage 
            agentState={agentState}
            onRetryTool={handleRetryTool}
            onUseAvailableEvidence={handleUseAvailableEvidence}
            onEscalate={handleEscalateSupervisor}
            onBackToPicking={() => setActiveTab('dashboard')}
          />
        )}

        {activeTab === 'architecture' && (
          <AgentArchitecturePage 
            agentState={agentState}
          />
        )}

        {activeTab === 'llmdesign' && (
          <LlmDesignPage 
            agentState={agentState}
          />
        )}

        {activeTab === 'dataset' && (
          <DatasetViewerPage 
            agentState={agentState}
          />
        )}

        {activeTab === 'uiuxdesign' && (
          <UiUxDesignPage 
            agentState={agentState}
          />
        )}

        {/* Global Agent State Drawer */}
        <AgentStateDrawer agentState={agentState} />

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950 py-4 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div>
            <strong>PickAssist AI</strong> • Evidence-Grounded LLM Agent Prototype & Master UI/UX Design
          </div>
          <div className="flex items-center space-x-3 text-slate-400 font-mono text-[11px]">
            <span>Operator: OP-1042</span>
            <span>•</span>
            <span>Station: P-07</span>
            <span>•</span>
            <button onClick={() => setActiveTab('uiuxdesign')} className="text-cyan-400 hover:underline">
              UI/UX Blueprint Poster
            </button>
          </div>
        </div>
      </footer>

    </div>
  );
}
