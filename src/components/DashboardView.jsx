import React, { useState } from 'react';
import { 
  Package, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  MapPin, 
  QrCode, 
  Bot, 
  ArrowRight, 
  Layers,
  ChevronRight,
  ShieldCheck,
  Search,
  Filter,
  RefreshCw,
  ExternalLink
} from 'lucide-react';
import { OPERATOR_INFO, INITIAL_KPIS, SAMPLE_SKUS, INITIAL_EXCEPTIONS } from '../data/mockData';

export default function DashboardView({ 
  onAskAi, 
  onReportProblem, 
  onViewException,
  exceptions = INITIAL_EXCEPTIONS,
  currentPick,
  setCurrentPick
}) {
  const [confirmToast, setConfirmToast] = useState(false);
  const [filterStatus, setFilterStatus] = useState('All');

  const handleConfirmPick = () => {
    setConfirmToast(true);
    setTimeout(() => {
      setConfirmToast(false);
      // Cycle to next SKU in list for interactive demo
      const currentIndex = SAMPLE_SKUS.findIndex(s => s.sku === currentPick.sku);
      const nextIndex = (currentIndex + 1) % SAMPLE_SKUS.length;
      setCurrentPick(SAMPLE_SKUS[nextIndex]);
    }, 1500);
  };

  const filteredExceptions = exceptions.filter(exc => {
    if (filterStatus === 'All') return true;
    return exc.status.toLowerCase() === filterStatus.toLowerCase();
  });

  return (
    <div className="space-y-6 pb-12">
      
      {/* Top Banner / Operator Sub-bar */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-xl text-blue-400">
            <Package className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white flex items-center gap-2">
              Operator Station Control
              <span className="bg-emerald-500/10 text-emerald-400 text-xs px-2 py-0.5 rounded-full border border-emerald-500/20 font-normal">
                Active Session
              </span>
            </h1>
            <p className="text-xs text-slate-400">
              Shift: <span className="text-slate-200">{OPERATOR_INFO.shift}</span> • Zone: <span className="text-slate-200">{OPERATOR_INFO.zone}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-6 text-xs text-slate-300">
          <div className="bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700">
            <span className="text-slate-400">Operator ID:</span> <span className="font-mono font-bold text-white">{OPERATOR_INFO.id}</span>
          </div>
          <div className="bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700">
            <span className="text-slate-400">Station:</span> <span className="font-semibold text-cyan-400">{OPERATOR_INFO.station}</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
            <span className="font-medium text-emerald-400">System Online</span>
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card p-5 rounded-xl border border-slate-800 relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Active Pick</p>
              <h3 className="text-3xl font-extrabold text-white mt-1">{INITIAL_KPIS.activePick}</h3>
              <p className="text-[11px] text-cyan-400 mt-1 font-medium flex items-center gap-1">
                Order <span className="font-mono">{currentPick.orderId}</span>
              </p>
            </div>
            <div className="p-3 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 rounded-lg">
              <Package className="w-6 h-6" />
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-cyan-500"></div>
        </div>

        <div className="glass-card p-5 rounded-xl border border-slate-800 relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Picks Completed</p>
              <h3 className="text-3xl font-extrabold text-white mt-1">{INITIAL_KPIS.picksCompleted}</h3>
              <p className="text-[11px] text-emerald-400 mt-1 font-medium">Target: 60/shift (+12%)</p>
            </div>
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-lg">
              <CheckCircle2 className="w-6 h-6" />
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-emerald-500"></div>
        </div>

        <div className="glass-card p-5 rounded-xl border border-slate-800 relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Exceptions Today</p>
              <h3 className="text-3xl font-extrabold text-amber-400 mt-1">{exceptions.length}</h3>
              <p className="text-[11px] text-amber-300 mt-1 font-medium">1 Pending AI Review</p>
            </div>
            <div className="p-3 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-lg">
              <AlertTriangle className="w-6 h-6" />
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-amber-500"></div>
        </div>

        <div className="glass-card p-5 rounded-xl border border-slate-800 relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Avg Pick Time</p>
              <h3 className="text-3xl font-extrabold text-white mt-1">{INITIAL_KPIS.avgPickTimeSec} <span className="text-base font-normal text-slate-400">sec</span></h3>
              <p className="text-[11px] text-blue-400 mt-1 font-medium">SOP standard: &lt;45 sec</p>
            </div>
            <div className="p-3 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-lg">
              <Clock className="w-6 h-6" />
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-blue-500"></div>
        </div>
      </div>

      {/* Main Grid: Current Pick Card & Quick Selector */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* CURRENT PICK CARD (2 Columns) */}
        <div className="lg:col-span-2 glass-card rounded-2xl border border-slate-700/60 p-6 shadow-2xl relative">
          
          {confirmToast && (
            <div className="absolute top-4 right-4 bg-emerald-600 text-white text-xs font-bold px-4 py-2 rounded-lg shadow-lg flex items-center gap-2 animate-bounce z-20">
              <CheckCircle2 className="w-4 h-4" /> Pick Confirmed! Loading next item...
            </div>
          )}

          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <div className="flex items-center space-x-3">
              <span className="px-3 py-1 bg-blue-600/20 border border-blue-500/40 text-blue-400 text-xs font-bold rounded-lg uppercase tracking-wider">
                CURRENT PICK
              </span>
              <span className="text-slate-400 text-sm font-mono">Order: <span className="text-white font-bold">{currentPick.orderId}</span></span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-amber-500/10 text-amber-400 border border-amber-500/30">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mr-1.5 animate-pulse"></span>
                {currentPick.status}
              </span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            
            {/* Item Image */}
            <div className="md:col-span-4 flex justify-center">
              <div className="relative group">
                <div className="w-40 h-40 rounded-xl overflow-hidden bg-slate-900 border border-slate-700 p-2 flex items-center justify-center">
                  <img 
                    src={currentPick.imageUrl} 
                    alt={currentPick.productName}
                    className="object-cover w-full h-full rounded-lg group-hover:scale-105 transition-transform duration-300" 
                  />
                </div>
                <div className="absolute top-2 right-2 bg-slate-950/80 px-2 py-0.5 rounded text-[10px] font-mono text-slate-300 border border-slate-700">
                  {currentPick.category}
                </div>
              </div>
            </div>

            {/* Item Info & Location */}
            <div className="md:col-span-8 space-y-4">
              <div>
                <h2 className="text-xl font-extrabold text-white leading-snug">{currentPick.productName}</h2>
                <div className="flex items-center space-x-3 mt-1 text-xs">
                  <span className="text-slate-400">SKU: <strong className="text-cyan-400 font-mono text-sm">{currentPick.sku}</strong></span>
                  <span className="text-slate-600">•</span>
                  <span className="text-slate-400">Category: <span className="text-slate-200">{currentPick.category}</span></span>
                </div>
              </div>

              {/* Location Badge Card */}
              <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2.5 bg-blue-600/20 border border-blue-500/40 rounded-lg text-blue-400">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">Pick Location</div>
                    <div className="text-base font-extrabold text-white tracking-wide font-mono mt-0.5">
                      {currentPick.location}
                    </div>
                  </div>
                </div>
                
                <div className="text-right border-l border-slate-800 pl-4">
                  <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">Expected Qty</div>
                  <div className="text-2xl font-black text-cyan-400 font-mono mt-0.5">
                    {currentPick.expectedQty} <span className="text-xs text-slate-400 font-normal">units</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  onClick={handleConfirmPick}
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-emerald-600/20 transition-all flex items-center justify-center space-x-2 text-sm"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Confirm Pick</span>
                </button>

                <button
                  onClick={() => onReportProblem(currentPick)}
                  className="w-full bg-amber-600/20 hover:bg-amber-600/30 text-amber-300 border border-amber-500/40 font-semibold py-3 px-4 rounded-xl transition-all flex items-center justify-center space-x-2 text-sm"
                >
                  <AlertTriangle className="w-4 h-4 text-amber-400" />
                  <span>Report Problem</span>
                </button>

                <button
                  onClick={() => onAskAi("I need help with this pick task.")}
                  className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-cyan-500/20 transition-all flex items-center justify-center space-x-2 text-sm"
                >
                  <Bot className="w-4 h-4 animate-bounce" />
                  <span>Ask AI Assistant</span>
                </button>
              </div>

            </div>

          </div>

        </div>

        {/* Demo SKU Selector Panel */}
        <div className="glass-card rounded-2xl border border-slate-800 p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Layers className="w-4 h-4 text-cyan-400" />
                Select Demo Pick SKU
              </h3>
              <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded">Interactive</span>
            </div>
            <p className="text-xs text-slate-400 mt-2 mb-4">
              Click any item below to simulate a different active pick order in the warehouse:
            </p>

            <div className="space-y-2.5">
              {SAMPLE_SKUS.map((item) => {
                const isSelected = item.sku === currentPick.sku;
                return (
                  <div
                    key={item.sku}
                    onClick={() => setCurrentPick(item)}
                    className={`p-3 rounded-xl border cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-blue-900/40 border-blue-500/60 shadow-md'
                        : 'bg-slate-900/50 border-slate-800 hover:border-slate-700 hover:bg-slate-800/50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-cyan-400">{item.sku}</span>
                      <span className="text-[11px] font-mono text-slate-400">Qty: {item.expectedQty}</span>
                    </div>
                    <div className="text-xs font-semibold text-slate-200 truncate mt-1">
                      {item.productName}
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-slate-400 mt-1">
                      <span>{item.binCode}</span>
                      {isSelected ? (
                        <span className="text-blue-400 font-bold text-[10px]">● Active</span>
                      ) : (
                        <ChevronRight className="w-3 h-3 text-slate-500" />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
            <span>Fulfillment Protocol: <strong>v2.4</strong></span>
            <span className="text-emerald-400 flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5" /> Ready</span>
          </div>

        </div>

      </div>

      {/* RECENT EXCEPTIONS SECTION */}
      <div className="glass-card rounded-2xl border border-slate-800 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-400" />
              Recent Picking Exceptions
            </h3>
            <p className="text-xs text-slate-400">Real-time log of fulfillment discrepancies and AI intervention history</p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center space-x-2">
            <span className="text-xs text-slate-400 font-medium">Filter:</span>
            {['All', 'Pending', 'Resolved'].map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                  filterStatus === status
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {/* Exceptions List */}
        <div className="mt-4 space-y-3">
          {filteredExceptions.map((exc) => (
            <div 
              key={exc.id}
              onClick={() => onViewException(exc)}
              className="bg-slate-900/60 border border-slate-800 hover:border-slate-700 rounded-xl p-4 transition-all hover:bg-slate-800/40 cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="flex items-start space-x-3">
                <div className={`p-2.5 rounded-lg border text-sm font-bold mt-0.5 ${
                  exc.status === 'Resolved'
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                    : 'bg-amber-500/10 border-amber-500/30 text-amber-400'
                }`}>
                  {exc.type === 'Quantity Mismatch' && <Layers className="w-5 h-5" />}
                  {exc.type === 'Barcode Scan Issue' && <QrCode className="w-5 h-5" />}
                  {exc.type === 'Missing Item' && <AlertTriangle className="w-5 h-5" />}
                </div>

                <div>
                  <div className="flex items-center space-x-3">
                    <h4 className="text-sm font-bold text-white">{exc.type}</h4>
                    <span className="text-xs text-slate-400 font-mono">ID: {exc.id}</span>
                    <span className="text-slate-600">•</span>
                    <span className="text-xs text-slate-400">{exc.timestamp}</span>
                  </div>
                  <p className="text-xs text-slate-300 mt-1">
                    Item: <strong className="text-slate-100">{exc.item}</strong> ({exc.sku}) • Order: <span className="font-mono text-cyan-400">{exc.orderId}</span>
                  </p>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Location: <span className="font-mono text-slate-200">{exc.location}</span> • Expected: <span className="text-slate-200">{exc.expected}</span> | Found: <span className="text-slate-200">{exc.found}</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3 self-end md:self-center">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold border flex items-center gap-1.5 ${
                  exc.status === 'Resolved'
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                    : 'bg-amber-500/10 text-amber-400 border-amber-500/30 animate-pulse'
                }`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${exc.status === 'Resolved' ? 'bg-emerald-400' : 'bg-amber-400'}`} />
                  {exc.status}
                </span>

                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    onViewException(exc);
                  }}
                  className="p-2 text-slate-400 hover:text-blue-400 hover:bg-slate-800 rounded-lg transition-colors"
                  title="View Exception Resolution Detail"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>

    </div>
  );
}
