import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  Send, 
  User, 
  Sparkles, 
  HelpCircle, 
  Hash, 
  XCircle, 
  QrCode, 
  AlertTriangle, 
  MapPin, 
  CheckCircle2, 
  FileText, 
  Database, 
  ChevronDown, 
  ChevronUp, 
  Terminal, 
  CornerDownLeft,
  RotateCcw
} from 'lucide-react';
import { QUICK_ACTIONS, processUserMessage } from '../services/mockAiService';

export default function AiAssistantView({ 
  messages, 
  setMessages, 
  onNavigateToException, 
  onViewSop, 
  onViewInventory,
  currentPick 
}) {
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showToolsIndex, setShowToolsIndex] = useState({});
  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async (overrideText = null) => {
    const textToSend = overrideText || inputText;
    if (!textToSend.trim()) return;

    // Append user message
    const userMsg = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!overrideText) setInputText('');

    setIsTyping(true);

    // Call mock AI service
    const aiResponse = await processUserMessage(textToSend, currentPick);
    
    setIsTyping(false);
    setMessages(prev => [...prev, aiResponse]);
  };

  const toggleTools = (msgId) => {
    setShowToolsIndex(prev => ({
      ...prev,
      [msgId]: !prev[msgId]
    }));
  };

  const handleQuickAction = (actionLabel) => {
    let text = "";
    switch (actionLabel) {
      case "Item Missing":
        text = "I cannot find the item in bin " + currentPick.binCode + ". The location is completely empty.";
        break;
      case "Quantity Mismatch":
        text = `The system says ${currentPick.expectedQty} units are available, but I can only find ${currentPick.expectedQty - 1} in the bin.`;
        break;
      case "Wrong Item":
        text = `The item in bin ${currentPick.binCode} has a different SKU than ${currentPick.sku}.`;
        break;
      case "Barcode Issue":
        text = `The barcode scanner refuses to read the label on ${currentPick.sku}.`;
        break;
      case "Damaged Item":
        text = `The package for ${currentPick.productName} is crushed and damaged.`;
        break;
      case "Location Problem":
        text = `Location ${currentPick.location} is blocked or incorrect on the shelf.`;
        break;
      default:
        text = actionLabel;
    }
    handleSend(text);
  };

  const resetChat = () => {
    // Reset to default conversation example
    setMessages(prev => prev.slice(0, 2));
  };

  return (
    <div className="flex flex-col h-[calc(100vh-7rem)] max-w-6xl mx-auto pb-4">
      
      {/* Header Bar */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-t-2xl p-4 flex items-center justify-between shadow-lg">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-600 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 border-2 border-slate-900 rounded-full"></span>
          </div>

          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-base font-bold text-white tracking-tight">PickAssist AI Assistant</h2>
              <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[11px] px-2 py-0.5 rounded-full font-medium flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                AI Assistant Online
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Active Context: Order <span className="font-mono text-cyan-400">{currentPick.orderId}</span> ({currentPick.sku})
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={resetChat}
            className="p-2 text-slate-400 hover:text-white bg-slate-800 border border-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors"
            title="Reset Chat to Initial State"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset Scenario</span>
          </button>
        </div>
      </div>

      {/* Chat Messages Container */}
      <div className="flex-1 bg-slate-950/80 border-x border-slate-800 p-4 sm:p-6 overflow-y-auto space-y-6">
        
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';

          if (isUser) {
            return (
              <div key={msg.id} className="flex justify-end">
                <div className="flex items-start space-x-2.5 max-w-xl">
                  <div className="bg-blue-600 text-white rounded-2xl rounded-tr-none px-4 py-3 shadow-lg text-sm leading-relaxed">
                    <p>{msg.text}</p>
                    <div className="text-[10px] text-blue-200 mt-1 text-right font-mono">
                      {msg.timestamp}
                    </div>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300 shrink-0">
                    <User className="w-4 h-4" />
                  </div>
                </div>
              </div>
            );
          }

          // AI Message Card
          return (
            <div key={msg.id} className="flex justify-start">
              <div className="flex items-start space-x-3 max-w-2xl w-full">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-600 to-blue-600 flex items-center justify-center text-white shrink-0 shadow-md shadow-cyan-500/20 mt-1">
                  <Bot className="w-5 h-5" />
                </div>

                <div className="glass-card rounded-2xl rounded-tl-none border border-slate-800 p-5 shadow-xl space-y-4 w-full text-sm">
                  
                  {/* AI Main Text */}
                  <div className="text-slate-100 font-medium leading-relaxed">
                    {msg.text}
                  </div>

                  {/* Simulated Tool Calling Accordion */}
                  {msg.toolsExecuted && (
                    <div className="bg-slate-900/80 border border-slate-800 rounded-lg overflow-hidden text-xs">
                      <button
                        onClick={() => toggleTools(msg.id)}
                        className="w-full px-3 py-2 bg-slate-900 text-slate-400 hover:text-slate-200 flex items-center justify-between font-mono text-[11px]"
                      >
                        <span className="flex items-center gap-1.5">
                          <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                          <span>Tool Call Execution Log ({msg.toolsExecuted.length})</span>
                        </span>
                        {showToolsIndex[msg.id] ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      </button>

                      {showToolsIndex[msg.id] && (
                        <div className="p-3 bg-slate-950 font-mono text-[11px] text-cyan-300 space-y-1.5 border-t border-slate-800">
                          {msg.toolsExecuted.map((tool, i) => (
                            <div key={i} className="flex items-center gap-1.5">
                              <span className="text-slate-500">›</span>
                              <span>{tool}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Inventory Check Breakdown Card */}
                  {msg.inventoryCheck && (
                    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-2">
                      <div className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                        <Database className="w-3.5 h-3.5 text-cyan-400" />
                        Simulated Inventory Information
                      </div>

                      <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-800 text-center font-mono">
                        <div className="bg-slate-950/60 p-2 rounded-lg border border-slate-800">
                          <div className="text-[10px] text-slate-400">Expected</div>
                          <div className="text-lg font-bold text-white">{msg.inventoryCheck.expected}</div>
                        </div>
                        <div className="bg-slate-950/60 p-2 rounded-lg border border-slate-800">
                          <div className="text-[10px] text-slate-400">Physically Found</div>
                          <div className="text-lg font-bold text-cyan-400">{msg.inventoryCheck.found}</div>
                        </div>
                        <div className="bg-slate-950/60 p-2 rounded-lg border border-slate-800">
                          <div className="text-[10px] text-slate-400">Difference</div>
                          <div className="text-lg font-bold text-amber-400">{msg.inventoryCheck.difference}</div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Recommended Steps List */}
                  {msg.recommendedSteps && (
                    <div className="space-y-2">
                      <div className="text-xs font-bold text-slate-200 uppercase tracking-wider">
                        Recommended Next Steps:
                      </div>
                      <ol className="space-y-1.5 text-slate-300 text-xs font-medium pl-1">
                        {msg.recommendedSteps.map((step, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="w-5 h-5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                              {idx + 1}
                            </span>
                            <span>{step.replace(/^\d+\.\s*/, '')}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}

                  {/* AI Question Prompt */}
                  {msg.question && (
                    <p className="text-xs font-semibold text-cyan-300 pt-1">
                      {msg.question}
                    </p>
                  )}

                  {/* Interactive Response Action Buttons */}
                  {msg.actions && (
                    <div className="pt-2 flex flex-wrap gap-2">
                      {msg.actions.includes("Create Exception") && (
                        <button
                          onClick={() => onNavigateToException(msg.exceptionType || 'Quantity Mismatch')}
                          className="bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-xs font-bold px-3 py-2 rounded-lg transition-all flex items-center gap-1.5 shadow-sm"
                        >
                          <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                          <span>Create Exception</span>
                        </button>
                      )}

                      {msg.actions.includes("Check Inventory") && (
                        <button
                          onClick={() => onViewInventory(currentPick)}
                          className="bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700 text-xs font-semibold px-3 py-2 rounded-lg transition-all flex items-center gap-1.5"
                        >
                          <Database className="w-3.5 h-3.5" />
                          <span>Check Inventory</span>
                        </button>
                      )}

                      {msg.actions.includes("View SOP") && (
                        <button
                          onClick={() => onViewSop(msg.exceptionType || 'Quantity Mismatch')}
                          className="bg-slate-800 hover:bg-slate-700 text-blue-300 border border-slate-700 text-xs font-semibold px-3 py-2 rounded-lg transition-all flex items-center gap-1.5"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <span>View SOP</span>
                        </button>
                      )}
                    </div>
                  )}

                  <div className="text-[10px] text-slate-500 text-right font-mono">
                    {msg.timestamp}
                  </div>

                </div>
              </div>
            </div>
          );
        })}

        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex justify-start items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-cyan-600/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <Bot className="w-5 h-5 animate-pulse" />
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-400 flex items-center gap-2">
              <span className="flex space-x-1">
                <span className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"></span>
                <span className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                <span className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
              </span>
              <span>AI is reasoning and checking warehouse SOPs...</span>
            </div>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* QUICK ACTIONS BAR & CHAT INPUT */}
      <div className="bg-slate-900 border-x border-b border-slate-800 rounded-b-2xl p-4 space-y-3 shadow-xl">
        
        {/* Quick Actions Pills */}
        <div>
          <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold mb-2 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            Quick Problem Presets:
          </div>
          <div className="flex flex-wrap gap-2">
            {QUICK_ACTIONS.map((action) => {
              const icons = {
                HelpCircle: HelpCircle,
                Hash: Hash,
                XCircle: XCircle,
                QrCode: QrCode,
                AlertTriangle: AlertTriangle,
                MapPin: MapPin,
              };
              const IconComponent = icons[action.icon] || HelpCircle;

              return (
                <button
                  key={action.id}
                  onClick={() => handleQuickAction(action.type)}
                  className="bg-slate-800/90 hover:bg-blue-600/20 border border-slate-700 hover:border-blue-500/40 text-slate-300 hover:text-blue-300 text-xs font-semibold px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 shadow-sm"
                >
                  <IconComponent className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{action.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Input Form */}
        <form 
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center space-x-2"
        >
          <div className="relative flex-1">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Describe your picking problem... (e.g., 'missing item', 'damaged packaging')"
              className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-500 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors pr-10"
            />
            <span className="absolute right-3 top-3 text-[10px] text-slate-500 font-mono hidden sm:inline">
              [Enter]
            </span>
          </div>

          <button
            type="submit"
            disabled={!inputText.trim() || isTyping}
            className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 disabled:opacity-40 text-white font-bold px-5 py-3 rounded-xl transition-all shadow-md shadow-cyan-500/20 flex items-center justify-center"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

      </div>

    </div>
  );
}
