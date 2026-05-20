import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, ServerCog, Activity, Loader2, CheckCircle2, AlertTriangle, Fingerprint } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const DemoAuditor: React.FC = () => {
  const [code, setCode] = useState<string>('');
  const [isAuditing, setIsAuditing] = useState(false);
  const [result, setResult] = useState<any | null>(null);
  const [isSigning, setIsSigning] = useState(false);
  const [isSigned, setIsSigned] = useState(false);

  const MOCK_CALLER = '5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY';

  // Helper simples para gerar o hash pseudo
  const getHash = (str: string) => {
    let hash = 0;
    for (let i = 0, len = str.length; i < len; i++) {
        let chr = str.charCodeAt(i);
        hash = (hash << 5) - hash + chr;
        hash |= 0;
    }
    return Math.abs(hash).toString(16).padStart(16, '0');
  }

  const handleAudit = async () => {
    if (!code.trim()) return;
    setIsAuditing(true);
    setIsSigned(false);
    setResult(null);

    const generatedHash = getHash(code) + getHash(code + "salt");

    const prompt = 
      "Você é um Auditor Sênior de Smart Contracts (Rust/Ink! e Solidity).\\n" +
      "Analise o seguinte código e retorne um JSON com a seguinte estrutura estrita:\\n" +
      "{ 'score': 90, 'findings': [ { 'severity': 'High', 'description': '...', 'recommendation': '...' } ], 'summary': '...' }\\n\\n" +
      "Código a ser auditado:\\n" +
      code;

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3.1-pro-preview',
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          temperature: 0.2
        }
      });

      const auditResult = JSON.parse(response.text || '{}');
      setResult({
        id: generatedHash.substring(0, 16),
        score: auditResult.score || 0,
        findings: auditResult.findings || [],
        summary: auditResult.summary || "Auditoria concluída.",
        code_hash: "0x" + generatedHash
      });

    } catch (error) {
      console.error(error);
      alert("Erro ao realizar a auditoria. Tente novamente.");
    } finally {
      setIsAuditing(false);
    }
  };

  const handleSignTransaction = async () => {
    setIsSigning(true);
    // Simula tempo de assinatura via carteira (ex: Talisman/Polkadot.js)
    setTimeout(() => {
      setIsSigning(false);
      setIsSigned(true);
    }, 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-transparent text-slate-300 h-full flex flex-col"
    >
      <div className="flex items-center gap-4 mb-2 px-2">
        <ServerCog className="w-6 h-6 text-cyan-400" />
        <h2 className="text-2xl font-bold tracking-tighter text-white">
          Aegis AI - Simulação do Auditor
        </h2>
      </div>
      <p className="text-xs text-slate-500 uppercase tracking-widest mb-6 pb-6 border-b border-slate-800 px-2 shrink-0">
        Este módulo demonstra a integração do Frontend consumindo a API (simulada aqui puramente em client-side), extração do JSON seguro e integração Web3 (assinatura).
      </p>

      <div className="flex-grow flex flex-col lg:flex-row gap-0 overflow-hidden border border-slate-800">
        
        {/* Painel Esquerdo: Entrada de Código */}
        <div className="flex flex-col flex-1 border-b lg:border-b-0 lg:border-r border-slate-800 bg-slate-900/20">
          <div className="flex justify-between items-center p-3 border-b border-slate-800 bg-slate-950">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Insira o Código (Ink! / Solidity)</span>
            <span className="text-cyan-400 flex items-center gap-1 text-[10px] uppercase font-mono"><Fingerprint className="w-3 h-3" /> {MOCK_CALLER.substring(0,6)}...{MOCK_CALLER.substring(44)}</span>
          </div>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="// Cole seu contrato ou código Rust/Ink! aqui..."
            className="flex-grow w-full bg-transparent p-4 text-sm font-mono text-slate-300 focus:outline-none transition-all resize-none min-h-[300px]"
          />
          <button
            onClick={handleAudit}
            disabled={!code.trim() || isAuditing}
            className="w-full bg-cyan-600 text-white text-xs font-bold py-4 px-6 uppercase tracking-widest hover:bg-cyan-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 rounded-none"
          >
            {isAuditing ? (
              <><Loader2 className="w-4 h-4 animate-spin" /> Analisando Código via Gemini...</>
            ) : (
              <><ShieldCheck className="w-4 h-4" /> Iniciar Auditoria IA</>
            )}
          </button>
        </div>

        {/* Painel Direito: Resultados e Web3 */}
        <div className="w-full lg:w-80 flex flex-col bg-slate-950 overflow-hidden relative">
          <AnimatePresence mode="wait">
            {!result && !isAuditing && (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full flex flex-col items-center justify-center text-slate-500 p-6"
              >
                <Activity className="w-12 h-12 opacity-20 mb-4" />
                <p className="text-xs uppercase tracking-widest text-center">Aguardando Execução<br/>da Auditoria</p>
              </motion.div>
            )}

            {isAuditing && (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full flex flex-col items-center justify-center text-cyan-500 p-6"
              >
                <div className="relative">
                   <div className="absolute inset-0 border-t-[3px] border-cyan-500 rounded-full animate-spin"></div>
                   <ShieldCheck className="w-12 h-12 opacity-50 p-2" />
                </div>
                <p className="mt-4 text-[10px] font-mono animate-pulse uppercase tracking-widest text-center">Scanner Gemini Ativo...</p>
              </motion.div>
            )}

            {result && !isAuditing && (
              <motion.div
                key="result"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="h-full overflow-y-auto custom-scrollbar flex flex-col"
              >
                <div className="p-4 border-b border-slate-800">
                  <h2 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4">Resultado da Auditoria</h2>
                  
                  <div className="p-4 border border-slate-800 bg-slate-900/30 mb-4">
                    <div className="flex justify-between items-baseline mb-2">
                      <span className="text-[10px] text-slate-500 uppercase">Security Score</span>
                      <span className={"text-3xl font-light " + (result.score > 80 ? 'text-emerald-400' : result.score > 50 ? 'text-yellow-400' : 'text-red-400')}>
                        {result.score}<span className="text-lg">/100</span>
                      </span>
                    </div>
                    <div className={"text-xs " + (result.score > 80 ? 'text-emerald-500/70' : result.score > 50 ? 'text-yellow-500/70' : 'text-red-500/70')}>
                      {result.score > 80 ? 'Nível Crítico: Seguro' : result.score > 50 ? 'Nível Crítico: Moderado' : 'Nível Crítico: Inseguro'}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <div className="text-[10px] text-slate-500 uppercase mb-1 font-mono">AI Analysis Summary</div>
                      <p className="text-xs text-slate-400 leading-relaxed border-l-2 border-cyan-500 pl-3">
                        {result.summary}
                      </p>
                    </div>
                    
                    <div className="p-2 bg-slate-800/40 border-l-2 border-cyan-500">
                      <div className="text-[9px] text-cyan-400 uppercase">Relatório ID</div>
                      <div className="text-[10px] font-mono text-slate-300 truncate">#{result.id}</div>
                    </div>
                  </div>
                </div>

                <div className="p-4 flex-grow">
                  <h3 className="text-[10px] text-slate-500 uppercase mb-3 font-mono">Achados & Vulnerabilidades</h3>
                  <div className="space-y-3">
                    {result.findings?.length === 0 ? (
                      <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-[10px] text-emerald-400 uppercase tracking-widest flex items-center gap-2">
                         <CheckCircle2 className="w-4 h-4 shrink-0" />
                         Código limpo
                      </div>
                    ) : (
                      result.findings?.map((f: any, idx: number) => (
                        <div key={idx} className="p-3 bg-slate-900/50 border border-slate-800 flex flex-col gap-2 relative overflow-hidden">
                          <div className={
                            "absolute left-0 top-0 w-1 h-full " +
                            (f.severity === 'High' ? 'bg-red-500' : f.severity === 'Medium' ? 'bg-yellow-500' : 'bg-cyan-500')
                          }></div>
                          
                          <div className="flex items-center gap-2">
                             <AlertTriangle className={
                                "w-3 h-3 " +
                                (f.severity === 'High' ? 'text-red-500' : f.severity === 'Medium' ? 'text-yellow-500' : 'text-cyan-500')
                             } />
                             <span className={
                               "text-[9px] font-bold uppercase tracking-widest " +
                               (f.severity === 'High' ? 'text-red-500' : f.severity === 'Medium' ? 'text-yellow-500' : 'text-cyan-500')
                             }>{f.severity} RISK</span>
                          </div>
                          <p className="text-xs text-slate-300 mt-1 pb-2 border-b border-slate-800">{f.description}</p>
                          <div className="pt-1">
                             <p className="text-[10px] text-slate-500 uppercase font-mono mb-1">Ação Sugerida</p>
                             <p className="text-xs text-slate-400">{f.recommendation}</p>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* Área Web3 */}
                <div className="p-4 border-t border-slate-800 bg-slate-950 mt-auto">
                   <div className="mb-3 p-2 bg-slate-800/40 border-l-2 border-emerald-500">
                     <div className="text-[9px] text-emerald-400 uppercase">On-Chain Hash</div>
                     <div className="text-[10px] font-mono text-slate-300 truncate" title={result.code_hash}>{result.code_hash}</div>
                   </div>
                      {!isSigned ? (
                        <>
                          <p className="text-[10px] text-slate-500 mb-3 text-center uppercase tracking-widest">
                            Autenticação Necessária
                          </p>
                          <button
                           onClick={handleSignTransaction}
                           disabled={isSigning}
                           className="w-full bg-white text-slate-950 hover:bg-cyan-400 font-black uppercase tracking-widest py-3 px-4 text-[10px] transition-colors flex justify-center items-center gap-2 rounded-none"
                          >
                           {isSigning ? <Loader2 className="w-3 h-3 animate-spin" /> : <Fingerprint className="w-3 h-3" />}
                           {isSigning ? 'Aguardando...' : 'GRAVAR NO CONTRATO'}
                          </button>
                        </>
                      ) : (
                        <div className="flex flex-col items-center gap-2 text-emerald-400 p-3 bg-emerald-950/20 border border-emerald-900/50">
                           <CheckCircle2 className="w-6 h-6" />
                           <span className="text-[10px] font-bold uppercase tracking-widest">Gravado na Blockchain</span>
                           <a href="#" className="text-[9px] text-emerald-500 hover:text-emerald-400 flex items-center gap-1 uppercase tracking-widest">Ver Explorer //</a>
                        </div>
                      )}
                </div>

              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};

export default DemoAuditor;
