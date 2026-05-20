import React, { useEffect, useRef } from 'react';
import mermaid from 'mermaid';
import { motion } from 'motion/react';

mermaid.initialize({
  startOnLoad: false,
  theme: 'dark',
  fontFamily: 'Inter, sans-serif',
});

const Architecture: React.FC = () => {
  const chartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chartRef.current) {
      mermaid.render('architecture-diagram', chart).then((result) => {
        if (chartRef.current) {
          chartRef.current.innerHTML = result.svg;
        }
      });
    }
  }, []);

  const chart = `
  sequenceDiagram
      participant U as Desenvolvedor (Frontend)
      participant W as Carteira Web3 (Talisman/Polkadot.js)
      participant F as FastAPI (Aegis Backend)
      participant G as Google Gemini (AI)
      participant S as Supabase (PostgreSQL)
      participant C as Smart Contract (Ink! - Portaldot)

      U->>F: POST /audit (Código Fonte + Endereço Carteira)
      Note over F,G: Calcula SHA-256 Hash do código
      F->>G: Envia Prompt com Código para Auditoria
      G-->>F: Retorna Relatório JSON (Score, Falhas, Resumo)
      F->>S: Salva Histórico (Hash, Relatório, Score, Endereço)
      S-->>F: Confirma Gravação
      F-->>U: Retorna Resultado (Hash, Relatório JSON)
      
      Note over U,W: Frontend solicita integração on-chain
      U->>W: Pede assinatura da transação (record_audit)
      W-->>U: Retorna Transação Assinada
      U->>C: Envia Transação para Portaldot
      C->>C: Valida se Hash já existe
      C-->>U: Emite Evento AuditRecorded
  `;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6 md:p-8 bg-slate-950/20 text-slate-300 border border-slate-800 h-full flex flex-col"
    >
      <h2 className="text-2xl font-bold tracking-tighter text-white mb-2">
        Fluxo de Dados & Arquitetura
      </h2>
      <p className="text-xs text-slate-500 uppercase tracking-widest mb-6 pb-6 border-b border-slate-800 shrink-0">
        Abaixo está o diagrama do ciclo de vida completo da auditoria. Desde a submissão do código pelo
        usuário até o registro final persistido na blockchain Portaldot.
      </p>

      <div className="flex-grow w-full flex items-center justify-center p-4 bg-slate-950 border border-slate-800 overflow-x-auto overflow-y-hidden">
        <div ref={chartRef} className="mermaid flex justify-center py-4 min-w-[700px]"></div>
      </div>
    </motion.div>
  );
};

export default Architecture;
