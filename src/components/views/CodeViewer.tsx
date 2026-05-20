import React from 'react';
import { motion } from 'motion/react';

interface CodeViewerProps {
  title: string;
  description: string;
  code: string;
  language: string;
}

const CodeViewer: React.FC<CodeViewerProps> = ({ title, description, code, language }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6 md:p-8 bg-slate-950 text-slate-300 border border-slate-800 h-full flex flex-col"
    >
      <h2 className="text-2xl font-bold tracking-tighter text-white mb-2">
        {title}
      </h2>
      <p className="text-xs text-slate-500 uppercase tracking-widest mb-6 pb-6 border-b border-slate-800 shrink-0">
        {description}
      </p>
      
      <div className="relative flex-grow overflow-hidden border border-slate-800 bg-slate-900/50 flex flex-col">
        <div className="absolute top-0 w-full px-4 py-2 bg-slate-950 border-b border-slate-800 flex items-center justify-between z-10">
          <div className="flex gap-2">
            <div className="px-3 py-1 bg-slate-800 text-xs text-slate-300 border-t-2 border-cyan-500 font-mono">{title}</div>
          </div>
          <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">{language}</span>
        </div>
        <div className="p-4 pt-14 overflow-y-auto h-full code-scroll">
          <pre className="text-sm font-mono text-slate-300 whitespace-pre-wrap break-words">
            <code>{code}</code>
          </pre>
        </div>
      </div>
    </motion.div>
  );
};

export default CodeViewer;
