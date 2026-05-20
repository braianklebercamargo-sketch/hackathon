import React from 'react';
import { ShieldCheck, Code2, Database, LayoutTemplate } from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'demo', label: 'Auditor (Demo)', icon: ShieldCheck },
    { id: 'architecture', label: 'Arquitetura', icon: LayoutTemplate },
    { id: 'contract', label: 'Contrato Ink!', icon: Code2 },
    { id: 'backend', label: 'API FastAPI', icon: Database },
  ];

  return (
    <div className="w-full md:w-60 h-auto md:h-screen bg-slate-950 border-r border-slate-800 p-4 flex flex-col pt-6 md:sticky top-0 z-50 shrink-0 gap-6">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-cyan-500 rounded-sm rotate-45 flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.5)] shrink-0">
          <div className="w-4 h-4 bg-slate-950 rotate-45"></div>
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-tighter text-white">AEGIS <span className="text-cyan-400">AI AUDITOR</span></h1>
          <span className="text-[9px] bg-slate-800 px-2 py-0.5 rounded text-slate-400 border border-slate-700">v1.0.4-BETA</span>
        </div>
      </div>

      <nav className="flex flex-row md:flex-col gap-2 overflow-x-auto custom-scrollbar pb-4 md:pb-0">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={
                "flex items-center gap-3 px-3 py-2 rounded-sm transition-colors font-bold text-xs uppercase tracking-widest whitespace-nowrap " +
                (isActive
                  ? "bg-cyan-950/30 text-cyan-400 border border-cyan-900"
                  : "text-slate-500 hover:text-slate-300 hover:bg-slate-900/50 border border-transparent")
              }
            >
              <Icon className={"w-4 h-4 " + (isActive ? "text-cyan-400" : "text-slate-500")} />
              {tab.label}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto hidden md:flex flex-col gap-6">
        <div>
          <h3 className="text-[10px] uppercase tracking-widest text-slate-500 mb-3 font-bold">System Health</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400">Gemini 3.1 Pro</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_5px_#10b981]"></span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400">FastAPI Gateway</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400">Supabase Cache</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400">Ink! Provider</span>
              <span className="w-2 h-2 rounded-full bg-amber-500"></span>
            </div>
          </div>
        </div>
        
        <div className="bg-slate-900/50 p-3 border border-slate-800">
          <div className="text-[9px] text-slate-500 uppercase mb-1">Audit Energy</div>
          <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
            <div className="bg-cyan-500 h-full w-[82%]"></div>
          </div>
          <div className="text-[10px] text-right mt-1 text-cyan-400 font-mono">82.4 POT</div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
