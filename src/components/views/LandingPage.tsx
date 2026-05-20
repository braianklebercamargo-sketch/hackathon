import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, ChevronRight, Database, Zap, Box, Fingerprint } from 'lucide-react';

interface LandingPageProps {
  onLaunch: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onLaunch }) => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 font-sans selection:bg-cyan-900 selection:text-cyan-100 flex flex-col relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 inset-x-0 h-[500px] bg-gradient-to-b from-cyan-900/20 to-transparent pointer-events-none"></div>
      <div className="absolute top-1/4 -left-[20%] w-[50%] h-[50%] bg-cyan-900/10 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-1/4 -right-[20%] w-[50%] h-[50%] bg-emerald-900/10 blur-[120px] rounded-full pointer-events-none"></div>

      {/* Header */}
      <header className="h-20 border-b border-slate-800 px-6 lg:px-12 flex items-center justify-between bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-cyan-500 rounded-sm rotate-45 flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.5)] shrink-0">
            <div className="w-4 h-4 bg-slate-950 rotate-45"></div>
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tighter text-white">AEGIS <span className="text-cyan-400">AI AUDITOR</span></h1>
            <span className="text-[9px] bg-slate-800 px-2 py-0.5 rounded text-slate-400 border border-slate-700">PORTALDOT HACKATHON</span>
          </div>
        </div>
        <div className="flex gap-4 items-center">
          <a href="https://github.com/portaldotVolunteer/Portaldot" target="_blank" rel="noopener noreferrer" className="hidden md:block text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-white transition-colors">
            Ver GitHub / Portaldot
          </a>
          <button 
            onClick={onLaunch}
            className="px-6 py-2 border border-cyan-900 bg-cyan-950/30 text-cyan-400 hover:bg-cyan-400 hover:text-slate-950 transition-colors uppercase text-xs font-bold tracking-widest hidden sm:block"
          >
            Launch MVP
          </button>
        </div>
      </header>

      <div className="overflow-y-auto custom-scrollbar flex-grow z-10 w-full h-full">
        {/* Hero Section */}
        <section className="px-6 lg:px-12 py-16 lg:py-24 max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 min-h-[calc(100vh-80px)]">
          <div className="flex-[1.2] flex flex-col items-start w-full">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-slate-900 border border-slate-800 rounded-full mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse"></span>
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">Sistemas Web3 Seguros</span>
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl lg:text-7xl font-bold tracking-tighter text-white leading-[1.1] mb-6"
            >
              Auditoria de Contratos com <span className="text-cyan-400">Inteligência Artificial</span>
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg text-slate-400 mb-10 max-w-2xl leading-relaxed border-l-2 border-cyan-500 pl-4"
            >
              O Aegis AI Auditor analisa códigos Rust/Ink! e Solidity em tempo real utilizando Gemini 3.1 Pro. Os relatórios de segurança são gravados imutavelmente na blockchain Portaldot.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            >
              <button 
                onClick={onLaunch}
                className="px-8 py-4 bg-cyan-600 text-white text-sm font-black uppercase tracking-widest hover:bg-cyan-400 transition-colors flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(6,182,212,0.3)]"
              >
                EXPERIMENTAR DEMO <ChevronRight className="w-5 h-5" />
              </button>
              <a 
                href="#features"
                className="px-8 py-4 border border-slate-700 hover:border-slate-500 text-slate-300 text-sm font-bold uppercase tracking-widest hover:bg-slate-900 transition-colors flex items-center justify-center"
              >
                VER ARQUITETURA
              </a>
            </motion.div>
          </div>
          
          <div className="flex-1 w-full relative hidden md:block">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="w-full bg-slate-900/60 border border-slate-800 backdrop-blur-md p-6 relative z-10 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-4">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-400" />
                  <span className="text-xs font-mono font-bold text-slate-300">Análise de Segurança</span>
                </div>
                <span className="text-[10px] font-mono text-cyan-400 px-2 py-1 bg-cyan-950/50 border border-cyan-900">PROCESSING...</span>
              </div>
              <div className="space-y-4 font-mono text-xs overflow-hidden">
                <div className="flex gap-4">
                  <span className="text-slate-600">01</span>
                  <span className="text-slate-400"><span className="text-pink-500">#[ink::contract]</span></span>
                </div>
                <div className="flex gap-4">
                  <span className="text-slate-600">02</span>
                  <span className="text-slate-300"><span className="text-cyan-400">mod</span> aegis_guard {'{'}</span>
                </div>
                <div className="flex gap-4 bg-red-950/30 border-l-2 border-red-500 -ml-6 pl-6 py-1">
                  <span className="text-slate-600">03</span>
                  <span className="text-slate-300">&nbsp;&nbsp;<span className="text-cyan-400">pub fn</span> withdraw(&amp;<span className="text-cyan-400">mut self</span>, amount: Balance) {'{'}</span>
                </div>
                <div className="flex gap-4">
                  <span className="text-slate-600">04</span>
                  <span className="text-slate-500">&nbsp;&nbsp;&nbsp;&nbsp;// Transfer without proper checks</span>
                </div>
                <div className="flex gap-4">
                  <span className="text-slate-600">05</span>
                  <span className="text-slate-300">&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-cyan-400">self</span>.env().transfer(caller, amount);</span>
                </div>
                <div className="flex gap-4 mb-4">
                  <span className="text-slate-600">06</span>
                  <span className="text-slate-300">&nbsp;&nbsp;{'}'}</span>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800">
                <div className="flex items-start gap-3 p-3 bg-slate-950 border border-red-900/50">
                   <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 shrink-0 animate-pulse"></div>
                   <div>
                      <p className="text-[10px] font-bold text-red-400 uppercase tracking-widest mb-1">Vulnerabilidade Detectada</p>
                      <p className="text-xs text-slate-400">Risco Crítico: Ausência de checagem do saldo antes da transferência. Implemente validação de balanço.</p>
                   </div>
                </div>
              </div>
            </motion.div>
            
            {/* Abstract geometric elements behind the code block */}
            <div className="absolute top-10 -right-10 w-full h-full border border-slate-800 bg-slate-950 -z-10"></div>
            <div className="absolute top-20 -right-20 w-full h-full border border-slate-800 bg-slate-900/20 -z-20"></div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 border-t border-slate-800 bg-slate-950/50">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="mb-16 text-center">
              <h3 className="text-3xl font-bold tracking-tighter text-white mb-4">Arquitetura do <span className="text-cyan-400">MVP</span></h3>
              <p className="text-sm text-slate-400 uppercase tracking-widest max-w-2xl mx-auto">Uma stack moderna e escalável construída para a Hackathon Portaldot</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Zap, title: "Gemini 3.1 Pro", desc: "Análise avançada e heurística de código via IA para detectar falhas em contratos inteligentes." },
                { icon: Fingerprint, title: "Rust & Ink!", desc: "Contrato inteligente 'Aegis Guard' implantado na Portaldot para garantir a imutabilidade do Hash." },
                { icon: Box, title: "FastAPI Backend", desc: "Gateway performático em Python recebendo os requests e comunicando com o modelo de IA." },
                { icon: Database, title: "Supabase Cache", desc: "BaaS (Backend-as-a-Service) para armazenar histórico, logs de relatórios e indexação do frontend." }
              ].map((ft, idx) => (
                <div key={idx} className="p-6 bg-slate-900/40 border border-slate-800 hover:border-cyan-900 transition-colors group">
                  <div className="w-12 h-12 bg-slate-950 border border-slate-800 flex items-center justify-center mb-6 group-hover:bg-cyan-950/30 group-hover:border-cyan-900 transition-colors">
                    <ft.icon className="w-6 h-6 text-slate-400 group-hover:text-cyan-400 transition-colors" />
                  </div>
                  <h4 className="text-sm font-bold text-white mb-3 tracking-wide">{ft.title}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">{ft.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Footer CTA */}
        <section className="py-24 border-t border-slate-800 relative z-10 overflow-hidden bg-slate-900/20">
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-cyan-950/20 to-transparent pointer-events-none"></div>
          <div className="max-w-4xl mx-auto px-6 text-center flex flex-col items-center relative z-10">
            <div className="w-16 h-16 mb-8 bg-cyan-950/50 border border-cyan-900 rotate-45 flex items-center justify-center">
              <ShieldCheck className="w-8 h-8 text-cyan-400 -rotate-45" />
            </div>
            <h2 className="text-4xl font-bold tracking-tighter text-white mb-6">Proteja seu ecossistema Web3</h2>
            <p className="text-slate-400 mb-10 text-sm max-w-xl leading-relaxed">
              Não implante contratos inteligentes sem uma análise prévia. Auditorias impulsionadas por IA na Portaldot trazem transparência e segurança proativa.
            </p>
            <button 
              onClick={onLaunch}
              className="px-10 py-5 bg-white text-slate-950 text-sm font-black uppercase tracking-widest hover:bg-cyan-400 transition-colors"
            >
              TESTAR O APLICATIVO AGORA
            </button>
          </div>
        </section>
        
        <footer className="border-t border-slate-800 py-8 text-center text-[10px] uppercase font-mono tracking-widest text-slate-600 bg-slate-950">
          <p>Aegis AI Auditor &copy; 2026. Desenvolvido por AEGIS TEAM para a Hackathon Portaldot.</p>
        </footer>
      </div>
    </div>
  );
};

export default LandingPage;
