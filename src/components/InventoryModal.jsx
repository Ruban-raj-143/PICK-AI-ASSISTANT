import React from 'react';
import { X, Database, Layers, CheckCircle2, RefreshCw } from 'lucide-react';

export default function InventoryModal({ isOpen, onClose, currentPick }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-xl w-full p-6 space-y-6 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-2 bg-slate-800 border border-slate-700 rounded-xl transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-3">
          <div className="p-3 bg-cyan-600/20 text-cyan-400 rounded-xl border border-cyan-500/30">
            <Database className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Simulated WMS Inventory Check</h3>
            <p className="text-xs text-slate-400">Real-time stock ledger lookup for SKU <strong className="text-cyan-400 font-mono">{currentPick?.sku}</strong></p>
          </div>
        </div>

        <div className="space-y-3">
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3 text-xs">
            <div className="flex justify-between items-center pb-2 border-b border-slate-800">
              <span className="text-slate-400">Primary Bin Location:</span>
              <span className="font-mono font-bold text-white">{currentPick?.location}</span>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase">Primary Bin Stock</span>
                <div className="text-xl font-bold text-white font-mono mt-0.5">{currentPick?.expectedQty} units</div>
                <span className="text-[10px] text-emerald-400">Status: Allocated</span>
              </div>

              <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase">Reserve Buffer (Zone B)</span>
                <div className="text-xl font-bold text-cyan-400 font-mono mt-0.5">42 units</div>
                <span className="text-[10px] text-cyan-300">Ready for replenishment</span>
              </div>
            </div>
          </div>

          <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-3.5 text-xs text-slate-300 space-y-1">
            <div className="font-bold text-slate-200 flex items-center gap-1.5">
              <RefreshCw className="w-3.5 h-3.5 text-cyan-400 animate-spin" />
              Replenishment Cycle Status:
            </div>
            <p className="text-slate-400 text-[11px]">
              Last restocked today at 05:45 AM by Shift A. 1 discrepancy flag active for Bin {currentPick?.binCode}.
            </p>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            onClick={onClose}
            className="bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold px-5 py-2.5 rounded-xl transition-colors border border-slate-700"
          >
            Close Inventory View
          </button>
        </div>
      </div>
    </div>
  );
}
