import React, { useState, useEffect } from 'react';
import { Database, FileSpreadsheet, Download, Search, Filter, Layers, CheckCircle2, Clock, AlertTriangle, FileText } from 'lucide-react';
import AmazonDisclaimerBanner from '../AmazonDisclaimerBanner';
import ProviderMetadataPanel from '../ProviderMetadataPanel';

export default function DatasetViewerPage({ agentState }) {
  const [activeTab, setActiveTab] = useState('exceptions');
  const [exceptionsData, setExceptionsData] = useState([]);
  const [inventoryData, setInventoryData] = useState([]);
  const [sopData, setSopData] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('ALL');

  useEffect(() => {
    // Fetch datasets from backend API or local fallback
    fetch('/api/dataset/exceptions')
      .then(res => res.json())
      .then(data => setExceptionsData(data))
      .catch(() => {
        // Fallback
      });

    fetch('/api/dataset/inventory')
      .then(res => res.json())
      .then(data => setInventoryData(data))
      .catch(() => {});

    fetch('/api/dataset/sops')
      .then(res => res.json())
      .then(data => setSopData(data))
      .catch(() => {});
  }, []);

  const handleDownloadJson = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(exceptionsData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", "pick_exceptions_dataset.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleDownloadCsv = () => {
    if (!exceptionsData.length) return;
    const keys = Object.keys(exceptionsData[0]);
    let csvContent = keys.join(",") + "\n";
    exceptionsData.forEach(row => {
      csvContent += keys.map(k => `"${row[k]}"`).join(",") + "\n";
    });
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "pick_exceptions_dataset.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredExceptions = exceptionsData.filter(item => {
    const matchesSearch = item.product_name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.order_id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'ALL' || item.exception_type === filterType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-16">
      
      <AmazonDisclaimerBanner />

      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-gradient-to-tr from-cyan-600 to-blue-600 text-white rounded-xl shadow-lg shadow-cyan-500/20">
            <Database className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white flex items-center gap-2">
              PickAssist Warehouse & Exception Dataset Suite
              <span className="bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 text-xs px-2.5 py-0.5 rounded-full font-semibold">
                150+ Records
              </span>
            </h1>
            <p className="text-xs text-slate-400">
              Synthetic fulfillment inventory, exception audit logs, and SOP vector datasets for AI model evaluation
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleDownloadJson}
            className="bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700 font-bold px-3 py-2 rounded-xl text-xs flex items-center gap-1.5 transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>JSON</span>
          </button>

          <button
            onClick={handleDownloadCsv}
            className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-3 py-2 rounded-xl text-xs flex items-center gap-1.5 shadow-md shadow-emerald-600/20 transition-colors"
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      <ProviderMetadataPanel agentState={agentState} />

      {/* Dataset Tabs */}
      <div className="flex items-center space-x-2 border-b border-slate-800 pb-2">
        {[
          { id: 'exceptions', label: 'Pick Exception Logs (150)', icon: AlertTriangle },
          { id: 'inventory', label: 'Warehouse Inventory Catalog', icon: Layers },
          { id: 'sops', label: 'SOP RAG Knowledge Base', icon: FileText },
        ].map(tab => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === tab.id
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: EXCEPTIONS DATASET */}
      {activeTab === 'exceptions' && (
        <div className="space-y-4 animate-fadeIn">
          
          {/* Controls Bar */}
          <div className="glass-card rounded-2xl border border-slate-800 p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="relative flex-1 w-full">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
              <input
                type="text"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                placeholder="Search SKU, Product Name, or Order ID..."
                className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 outline-none"
              />
            </div>

            <div className="flex items-center space-x-2 shrink-0">
              <Filter className="w-3.5 h-3.5 text-slate-400" />
              <select
                value={filterType}
                onChange={e => setFilterType(e.target.value)}
                className="bg-slate-950 border border-slate-800 text-xs font-bold text-slate-200 rounded-xl px-3 py-2 outline-none"
              >
                <option value="ALL">All Exception Types</option>
                <option value="QUANTITY_MISMATCH">Quantity Mismatch</option>
                <option value="MISSING_ITEM">Missing Item</option>
                <option value="WRONG_ITEM">Wrong Item</option>
                <option value="BARCODE_ISSUE">Barcode Issue</option>
                <option value="DAMAGED_ITEM">Damaged Item</option>
              </select>
            </div>
          </div>

          {/* Data Table */}
          <div className="glass-card rounded-2xl border border-slate-800 overflow-hidden shadow-xl">
            <div className="overflow-x-auto max-h-[500px]">
              <table className="w-full text-left border-collapse text-xs">
                <thead className="bg-slate-900 border-b border-slate-800 text-slate-400 font-mono text-[11px] uppercase sticky top-0">
                  <tr>
                    <th className="p-3">ID</th>
                    <th className="p-3">Timestamp</th>
                    <th className="p-3">Operator</th>
                    <th className="p-3">Order</th>
                    <th className="p-3">SKU & Item</th>
                    <th className="p-3">Location</th>
                    <th className="p-3">Type</th>
                    <th className="p-3">Expected vs Found</th>
                    <th className="p-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-mono text-[11px]">
                  {filteredExceptions.slice(0, 50).map((row) => (
                    <tr key={row.exception_id} className="hover:bg-slate-900/60 transition-colors">
                      <td className="p-3 font-bold text-cyan-400">{row.exception_id}</td>
                      <td className="p-3 text-slate-400">{row.timestamp}</td>
                      <td className="p-3 text-slate-300">{row.operator_id} ({row.station_id})</td>
                      <td className="p-3 text-white font-bold">{row.order_id}</td>
                      <td className="p-3 font-sans">
                        <div className="font-bold text-white truncate max-w-[180px]">{row.product_name}</div>
                        <div className="text-[10px] text-cyan-400 font-mono">{row.sku}</div>
                      </td>
                      <td className="p-3 text-slate-300">{row.bin_code}</td>
                      <td className="p-3 font-bold text-amber-400">{row.exception_type}</td>
                      <td className="p-3">
                        <span className="text-slate-300">{row.expected_quantity} exp</span> / <span className="text-cyan-400 font-bold">{row.physical_found_quantity} found</span>
                      </td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 rounded text-[10px] bg-slate-800 text-slate-300 border border-slate-700">
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {/* TAB 2: INVENTORY CATALOG */}
      {activeTab === 'inventory' && (
        <div className="glass-card rounded-2xl border border-slate-800 p-6 space-y-4 shadow-xl animate-fadeIn">
          <h3 className="text-base font-bold text-white">Warehouse Inventory Catalog (WMS Stock Ledger)</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {inventoryData.map(item => (
              <div key={item.sku} className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-2 text-xs">
                <div className="flex justify-between items-start">
                  <span className="font-mono text-cyan-400 font-bold">{item.sku}</span>
                  <span className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded text-[10px]">{item.category}</span>
                </div>
                <h4 className="font-bold text-white">{item.product_name}</h4>
                <div className="text-[11px] text-slate-400 font-mono">Location: <span className="text-slate-200">{item.primary_location}</span></div>
                <div className="flex justify-between items-center pt-2 border-t border-slate-800 font-mono">
                  <span>Stock: <strong className="text-white">{item.system_quantity} units</strong></span>
                  <span>Price: <strong className="text-emerald-400">${item.unit_price_usd}</strong></span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: SOP KNOWLEDGE BASE */}
      {activeTab === 'sops' && (
        <div className="glass-card rounded-2xl border border-slate-800 p-6 space-y-4 shadow-xl animate-fadeIn">
          <h3 className="text-base font-bold text-white">SOP Vector RAG Knowledge Base</h3>
          <div className="space-y-4">
            {sopData.map(sop => (
              <div key={sop.code} className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-2 text-xs">
                <div className="flex justify-between items-center">
                  <span className="font-mono text-cyan-400 font-bold bg-slate-950 px-2.5 py-1 rounded border border-slate-800">{sop.code}</span>
                  <span className="bg-indigo-500/10 text-indigo-300 border border-indigo-500/30 px-2 py-0.5 rounded text-[10px] font-bold">{sop.category}</span>
                </div>
                <h4 className="font-bold text-white text-sm">{sop.title}</h4>
                <ol className="space-y-1 pl-4 list-decimal text-slate-300 pt-1">
                  {sop.steps.map((s, idx) => (
                    <li key={idx}>{s}</li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
