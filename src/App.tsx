import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Architecture from './components/views/Architecture';
import DemoAuditor from './components/views/DemoAuditor';
import CodeViewer from './components/views/CodeViewer';
import LandingPage from './components/views/LandingPage';

// @ts-ignore
import rustCode from '../contracts/aegis_guard.rs?raw';
// @ts-ignore
import pythonCode from '../backend/main.py?raw';

export default function App() {
  const [showLanding, setShowLanding] = useState(true);
  const [activeTab, setActiveTab] = useState('demo');

  if (showLanding) {
    return <LandingPage onLaunch={() => setShowLanding(false)} />;
  }

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-slate-950 text-slate-300 font-sans selection:bg-cyan-900 selection:text-cyan-100">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-grow p-4 md:p-8 h-screen overflow-y-auto custom-scrollbar flex flex-col bg-slate-900/20">
        <div className="w-full h-full">
          {activeTab === 'demo' && <DemoAuditor />}
          
          {activeTab === 'architecture' && <Architecture />}
          
          {activeTab === 'contract' && (
            <CodeViewer
              title="Contrato Inteligente (Ink!)"
              description="Contrato Aegis Guard escrito em Rust para implantar na rede Portaldot. Responsável por gravar o hash da auditoria para verificação descentralizada."
              code={rustCode}
              language="Rust"
            />
          )}

          {activeTab === 'backend' && (
             <CodeViewer
             title="API FastAPI (Python)"
             description="Backend altamente performático em Python integrando FastAPI, Supabase para cache de relatórios e a AI do Gemini para auditoria."
             code={pythonCode}
             language="Python"
           />
          )}
        </div>
      </main>
    </div>
  );
}
