import React from 'react';
import { ShieldCheck, Info } from 'lucide-react';

export default function AmazonDisclaimerBanner() {
  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3 text-xs text-slate-400 flex items-start gap-2.5 shadow-md my-4">
      <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
      <div className="leading-relaxed">
        <strong className="text-slate-300">Amazon Operational Disclaimer:</strong>{" "}
        This prototype is an independent proposed design for an Amazon-style pick-centre workflow. 
        It does not claim visibility into, or reproduce, Amazon’s proprietary internal systems, processes, data, 
        or production AI architecture. Any warehouse data shown in the prototype is synthetic/demo data unless explicitly identified otherwise.
      </div>
    </div>
  );
}
