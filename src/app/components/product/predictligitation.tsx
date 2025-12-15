'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { 
  Scale, 
  FileText, 
  AlertTriangle, 
  Check, 
  BookOpen, 
  Sparkles, 
  Clock, 
  Activity, 
  Search, 
  Gavel,
  Menu,
  
} from 'lucide-react';

const MOCK_DATA = {
  judge: {
    name: "Justice A (Bench)",
    court: "High Court of Delhi",
    stat: "71%",
    statLabel: "Allowed",
    insight: "Statistically inclines towards upholding awards unless 'Patent Illegality' is explicitly proven.",
    caveat: "Pattern Detected: Non-Interventionist",
  },
  counsel: {
    name: "SENIOR ADV. B.",
    role: "Lead Opposing Counsel",
    strategy: "The award shocks the conscience of the court due to procedural irregularity.",
    counter: "Mere erroneous application of law is not a ground for setting aside.",
    winRate: "Moderate Vulnerability"
  },
  precedents: [
    {
      id: 1,
      case: "Ssangyong Eng. v. NHAI (2019)",
      court: "Supreme Court",
      ratio: "Scope of 'Public Policy' is narrow; re-appreciation of evidence barred.",
      relevance: "Critical (98%)"
    },
    {
      id: 2,
      case: "Delhi Metro v. DAMEPL (2021)",
      court: "Supreme Court",
      ratio: "Curial intervention is restricted to grounds in S. 34(2).",
      relevance: "High (89%)"
    },
    {
      id: 3,
      case: "ONGC v. Saw Pipes (Distinguished)",
      court: "Supreme Court",
      ratio: "Patent illegality must go to the root of the matter.",
      relevance: "Contextual (72%)"
    }
  ]
};

const SwissLabel = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <span className={`text-[8px] font-mono uppercase tracking-[0.2em] text-neutral-400 select-none flex items-center gap-1 ${className}`}>
    {children}
  </span>
);

const LuxuryBadge = ({ children, type = 'neutral' }: { children: React.ReactNode, type?: 'neutral' | 'accent' | 'danger' }) => {
  const styles = {
    neutral: 'bg-white border-neutral-200 text-neutral-500',
    accent: 'bg-[#F4F1EA] border-[#D9D5CB] text-[#6B6350]',
    danger: 'bg-rose-50 border-rose-100 text-rose-700'
  };
  return (
    <span className={`px-1.5 py-[2px] text-[8px] font-semibold tracking-wide border rounded-[3px] flex items-center gap-1 shadow-sm whitespace-nowrap ${styles[type]}`}>
      {children}
    </span>
  );
};

export default function WinningProbabilityReport() {
  const [step, setStep] = useState<'input' | 'processing' | 'result'>('input');
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { amount: 0.4, once: true });

  useEffect(() => {
    if (isInView) {
      const t1 = setTimeout(() => setStep('processing'), 1500); 
      const t2 = setTimeout(() => setStep('result'), 4500);
      return () => { clearTimeout(t1); clearTimeout(t2); };
    }
  }, [isInView]);

  return (
      <div ref={containerRef} className="w-full min-h-screen bg-[#FDFCF8] flex flex-col lg:flex-row items-center justify-center py-20 px-6 md:px-12 lg:px-20 font-sans text-neutral-900 overflow-hidden gap-12 lg:gap-24">
        
        <div className="w-full lg:w-1/3 space-y-8 z-10 relative text-left">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-medium tracking-tighter text-black leading-[1.1]">
          Data-Backed <br/> Intelligence.
          <span className="block mt-2 font-serif italic text-neutral-400 font-normal">Move Beyond Intuition.</span>
            </h2>
            
            <p className="text-neutral-600 text-lg font-light leading-relaxed max-w-md border-l border-neutral-200 pl-6">
          Build unshakeable, bench-specific petitions with automated argument formulation and contextual case law retrieval.
            </p>
        </div>

        <div className="
            relative w-full lg:w-2/3 max-w-[1080px] 
            min-h-[600px] h-auto
            bg-white md:rounded-[18px] 
            shadow-none md:shadow-[0_20px_60px_-10px_rgba(0,0,0,0.06),0_0_0_1px_rgba(0,0,0,0.04)]
            flex flex-col lg:flex-row overflow-hidden border-neutral-100
          "
        >
          <div className="hidden lg:flex w-[220px] bg-[#FAFAF9] border-r border-neutral-100 flex-col justify-between p-5 shrink-0 relative z-20">
            <div className="absolute inset-0 opacity-[0.4] pointer-events-none mix-blend-multiply bg-neutral-100"></div>
            
            <div className="relative z-10 space-y-8">
              <div className="space-y-3">
                 <div>
                   <SwissLabel className="mb-1.5">Jurisdiction: New Delhi</SwissLabel>
                   <h2 className="text-base font-serif font-medium text-neutral-900 leading-tight">
                     Arbitration Petition <br/> <span className="text-neutral-500 italic font-normal text-sm">OMP (COMM) XX/YYYY</span>
                   </h2>
                 </div>
              </div>

              <div className="space-y-3">
                 <SwissLabel>Case Dossier</SwissLabel>
                 {[1, 2, 3].map((i) => (
                   <div key={i} className="group flex items-center gap-1 p-1 rounded-md border border-transparent hover:border-neutral-200 hover:bg-white hover:shadow-sm transition-all duration-300 cursor-pointer">
                      <div className="w-6 h-4 rounded bg-[#F0EFE9] flex items-center justify-center text-[#7A7465] group-hover:text-neutral-900 transition-colors">
                         <FileText size={12} strokeWidth={1.5} />
                      </div>
                      <div className="flex-1 min-w-0">
                         <div className="text-[10px] font-semibold text-neutral-700 group-hover:text-neutral-900 truncate">Exhibit A-{100+i}</div>
                         <div className="text-[8px] text-neutral-400 uppercase tracking-wide">Affidavit</div>
                      </div>
                   </div>
                 ))}
              </div>
            </div>

          </div>

          <div className="flex-1 relative flex flex-col h-full bg-[#FFFFFF] min-w-0">
            <header className="h-12 border-b border-neutral-100 flex items-center justify-between px-5 bg-white/80 backdrop-blur-xl z-20 sticky top-0 shrink-0">
               <div className="flex items-center gap-3">
                  <div className="lg:hidden text-neutral-500">
                    <Menu size={16} />
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 bg-[#F4FAF6] rounded-full border border-[#E0EFE5]">
                    <div className="w-1 h-1 rounded-full bg-[#10B981] shadow-[0_0_8px_rgba(16,185,129,0.4)] animate-pulse" />
                    <span className="text-[8px] font-bold tracking-wider text-[#047857]">All Systems Operational</span>
                  </div>
                  <span className="hidden md:block text-[8px] text-neutral-400 font-mono tracking-widest uppercase">High Court of Delhi | Commercial</span>
               </div>
               <div className="flex items-center gap-4">
                  <span className="text-[10px] font-serif italic text-neutral-400 hidden sm:block">"Ubi jus ibi remedium"</span>
                  <div className="w-6 h-6 rounded-full bg-neutral-100 md:hidden flex items-center justify-center">
                    <Gavel size={12} className="text-neutral-600"/>
                  </div>
               </div>
            </header>

            <div className="flex-1 relative overflow-hidden flex flex-col w-full h-full">
              <AnimatePresence mode="wait">
                {(step === 'input' || step === 'processing') && (
                  <motion.div
                    key="input"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10, filter: 'blur(2px)' }}
                    transition={{ duration: 0.5 }}
                    className="relative w-full h-full flex flex-col items-center justify-center px-4"
                  >
                     <div className="w-full max-w-lg space-y-6 py-10">
                        <div className="text-center space-y-2">
                           <SwissLabel className="justify-center">System Initialization</SwissLabel>
                           <h1 className="text-2xl font-serif text-neutral-900 tracking-tight">Litigation Parameters</h1>
                           <p className="text-neutral-400 text-xs font-light">Confirming vectors for predictive modeling engine.</p>
                        </div>

                        <div className="w-full bg-white border border-neutral-200 rounded-lg shadow-sm overflow-hidden">
                           <div className="p-3 flex items-center justify-between border-b border-neutral-100 bg-[#FCFCFA]">
                              <div className="flex items-center gap-3">
                                 <div className="w-8 h-8 rounded-full bg-[#F5F5F2] flex items-center justify-center text-neutral-600">
                                   <Gavel size={14} />
                                 </div>
                                 <div className="space-y-0.5">
                                   <span className="text-[8px] text-neutral-400 font-mono uppercase tracking-wider">Presiding Judge</span>
                                   <div className="text-sm font-medium text-neutral-900">{MOCK_DATA.judge.name}</div>
                                 </div>
                              </div>
                              <div className="w-4 h-4 rounded-full bg-neutral-900 text-white flex items-center justify-center">
                                <Check size={8} strokeWidth={3} />
                              </div>
                           </div>
                           <div className="p-3 flex items-center justify-between bg-white">
                              <div className="flex items-center gap-3">
                                 <div className="w-8 h-8 rounded-full bg-[#F5F5F2] flex items-center justify-center text-neutral-600">
                                   <Scale size={14} />
                                 </div>
                                 <div className="space-y-0.5">
                                   <span className="text-[8px] text-neutral-400 font-mono uppercase tracking-wider">Opposing Counsel</span>
                                   <div className="text-sm font-medium text-neutral-900">{MOCK_DATA.counsel.name}</div>
                                 </div>
                              </div>
                              <div className="w-4 h-4 rounded-full bg-neutral-900 text-white flex items-center justify-center">
                                <Check size={8} strokeWidth={3} />
                              </div>
                           </div>
                        </div>

                        <div className="flex items-center justify-center gap-2 text-[9px] text-neutral-400 font-mono">
                           <Clock size={10} className="animate-spin-slow" />
                           <span className="animate-pulse">SCANNING LEGAL ARGUMENTS...</span>
                        </div>
                     </div>

                     <AnimatePresence>
                        {step === 'processing' && (
                          <motion.div
                            key="processing"
                            className="absolute inset-0 z-50 flex items-center justify-center bg-white/80 backdrop-blur-sm"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.4 }}
                          >
                             <motion.div 
                               className="w-full max-w-sm bg-white p-6 rounded-xl shadow-xl shadow-neutral-200/50 border border-neutral-100 flex flex-col items-center gap-6 m-4"
                               initial={{ scale: 0.95 }}
                               animate={{ scale: 1 }}
                               exit={{ scale: 1.05, opacity: 0 }}
                             >
                                <div className="relative w-16 h-16">
                                   <div className="absolute inset-0 rounded-full border border-neutral-100" />
                                   <motion.div 
                                     className="absolute inset-0 rounded-full border-t-2 border-neutral-900"
                                     animate={{ rotate: 360 }}
                                     transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                   />
                                   <div className="absolute inset-0 flex items-center justify-center">
                                      <Search size={18} className="text-neutral-900" />
                                   </div>
                                </div>

                                <div className="text-center space-y-1.5">
                                   <h3 className="text-base font-serif font-medium text-neutral-900">Synthesizing Case Law</h3>
                                   <div className="flex flex-col items-center gap-1 pt-1">
                                      <span className="text-[8px] font-mono text-neutral-500 tracking-widest text-center animate-pulse">
                                        SCANNING: INDIAN KANOON | MANUPATRA
                                      </span>
                                      <span className="text-[8px] font-mono text-neutral-300 tracking-widest">
                                        PROCESSING 14,023 CITATIONS
                                      </span>
                                   </div>
                                </div>

                                <div className="w-full h-px bg-neutral-100 rounded-full overflow-hidden">
                                   <motion.div 
                                     className="h-full bg-neutral-900"
                                     initial={{ width: "0%" }}
                                     animate={{ width: "100%" }}
                                     transition={{ duration: 3.5, ease: "easeInOut" }}
                                   />
                                </div>
                             </motion.div>
                          </motion.div>
                        )}
                     </AnimatePresence>
                  </motion.div>
                )}

                {step === 'result' && (
                  <motion.div
                    key="result"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    className="relative w-full h-auto"
                  >
                     <div className="p-5 md:p-6 pb-20 flex flex-col gap-4 max-w-5xl mx-auto w-full min-h-full justify-start">
                        
                        <div className="flex flex-col lg:flex-row gap-4 shrink-0">
                           <motion.div 
                             initial={{ x: -10, opacity: 0 }}
                             animate={{ x: 0, opacity: 1 }}
                             transition={{ delay: 0.2, duration: 0.5 }}
                             className="flex-1 lg:flex-[4] bg-[#FAFAF9] rounded-xl border border-neutral-200 p-5 flex flex-col relative overflow-hidden group hover:shadow-md transition-all duration-500"
                           >
                              <div className="absolute top-0 right-0 p-5 opacity-5 grayscale group-hover:opacity-10 transition-opacity pointer-events-none">
                                 <Scale size={80} />
                              </div>

                              <div className="relative z-10 flex flex-col h-full gap-4">
                                 <div className="flex justify-between items-start">
                                    <SwissLabel>Profile</SwissLabel>
                                    <LuxuryBadge type="accent">Trend Analysis</LuxuryBadge>
                                 </div>

                                 <div className="space-y-0.5">
                                    <h3 className="text-lg font-serif text-neutral-900 leading-tight">{MOCK_DATA.judge.name}</h3>
                                    <p className="text-[10px] font-medium text-neutral-500 uppercase tracking-wide">{MOCK_DATA.judge.court}</p>
                                 </div>

                                 <div className="flex-1 flex flex-col justify-center py-2">
                                    <div className="flex items-baseline gap-3">
                                       <span className="text-5xl font-serif text-neutral-900 tracking-tighter">{MOCK_DATA.judge.stat}</span>
                                       <div className="max-w-[100px] pb-1">
                                          <div className="h-px w-6 bg-neutral-900 mb-1.5"/>
                                          <p className="text-[10px] font-bold text-neutral-900 uppercase">{MOCK_DATA.judge.statLabel}</p>
                                          <p className="text-[8px] text-neutral-500 leading-tight mt-0.5">Precedent Alignment in S.34 (Setting Aside) matters.</p>
                                       </div>
                                    </div>
                                 </div>

                                 <div className="bg-white p-3 rounded-md border border-neutral-200/80 shadow-sm relative">
                                    <div className="absolute -left-[1px] top-3 bottom-3 w-[2px] bg-[#D4AF37] rounded-r-full"/>
                                    <p className="text-xs text-neutral-800 font-serif italic pl-2">"{MOCK_DATA.judge.insight}"</p>
                                    <div className="flex items-center gap-1.5 mt-2 pl-2 text-[9px] font-mono text-neutral-500">
                                       <AlertTriangle size={9} className="text-amber-600"/>
                                       <span className="uppercase tracking-wide">{MOCK_DATA.judge.caveat}</span>
                                    </div>
                                 </div>
                              </div>
                           </motion.div>

                           <motion.div 
                              initial={{ x: 10, opacity: 0 }}
                              animate={{ x: 0, opacity: 1 }}
                              transition={{ delay: 0.3, duration: 0.5 }}
                              className="flex-1 lg:flex-[5] flex flex-col gap-4"
                           >
                              <div className="flex items-end justify-between border-b border-neutral-200 pb-3">
                                 <div>
                                    <SwissLabel>Predicted Outcome</SwissLabel>
                                    <h2 className="text-2xl font-serif text-neutral-900 mt-1">Favourable</h2>
                                 </div>
                                 <div className="text-right">
                                    <div className="flex items-center justify-end gap-1.5 text-green-700 mb-0.5">
                                       <span className="text-[6px] font-bold uppercase tracking-wide">This petition aligns with 84% of recent successful judgments</span>
                                    </div>
                                 </div>
                              </div>

                              <div className="flex-1 bg-white rounded-xl border border-neutral-200 p-4 shadow-sm flex flex-col justify-center gap-4 relative overflow-hidden min-h-[180px]">
                                 <div className="absolute inset-0 bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:12px_12px] opacity-40" />
                                 
                                 <div className="relative z-10 flex flex-col sm:flex-row justify-between sm:items-center gap-2">
                                   <div className="flex items-center gap-1.5 text-neutral-900">
                                     <Activity size={12} />
                                     <span className="text-[10px] font-bold uppercase tracking-wider">Strategy Analysis</span>
                                   </div>
                                   <span className="text-[8px] font-mono text-neutral-400 px-1.5 py-0.5 bg-neutral-50 border border-neutral-100 rounded w-fit">
                                     COUNSEL: {MOCK_DATA.counsel.name.split(' ')[2].toUpperCase()}
                                   </span>
                                 </div>
                                 
                                 <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3">
                                   <div className="p-2.5 bg-[#FAFAF9]/80 backdrop-blur-sm rounded-md border border-neutral-200 hover:border-red-200 transition-colors">
                                     <span className="text-[8px] text-red-400 uppercase tracking-wider font-bold block mb-1">Their Argument</span>
                                     <p className="text-xs font-medium text-neutral-900 leading-snug">{MOCK_DATA.counsel.strategy}</p>
                                   </div>
                                   <div className="p-2.5 bg-[#FAFAF9]/80 backdrop-blur-sm rounded-md border border-neutral-200 hover:border-green-200 transition-colors">
                                     <span className="text-[8px] text-green-600 uppercase tracking-wider font-bold block mb-1">Our Rebuttal</span>
                                     <p className="text-xs font-medium text-neutral-900 leading-snug">{MOCK_DATA.counsel.counter}</p>
                                   </div>
                                 </div>
                              </div>
                           </motion.div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 shrink-0">
                           {MOCK_DATA.precedents.map((item, index) => (
                              <motion.div 
                                 key={item.id}
                                 initial={{ opacity: 0, y: 10 }}
                                 animate={{ opacity: 1, y: 0 }}
                                 transition={{ delay: 0.4 + (index * 0.1), duration: 0.5 }}
                                 className="bg-white rounded-lg border border-neutral-200 p-4 hover:border-[#D9D5CB] hover:shadow-[0_10px_30px_-10px_rgba(0,0,0,0.08)] transition-all duration-300 cursor-pointer group flex flex-col justify-between h-auto md:h-[130px]"
                              >
                                 <div>
                                   <div className="flex justify-between items-start mb-2">
                                      <div className="flex items-center gap-1.5">
                                         <BookOpen size={10} className="text-neutral-300 group-hover:text-neutral-900 transition-colors" />
                                         <span className="text-[8px] font-mono font-medium text-neutral-400 uppercase">{item.court}</span>
                                      </div>
                                      <LuxuryBadge type={index === 0 ? 'accent' : 'neutral'}>
                                         {item.relevance}
                                      </LuxuryBadge>
                                   </div>
                                   <h4 className="text-xs font-bold text-neutral-900 font-serif leading-tight group-hover:text-[#6B6350] transition-colors line-clamp-2">
                                      {item.case}
                                   </h4>
                                 </div>
                                 
                                 <div className="relative pt-2 border-t border-neutral-100 mt-1">
                                    <p className="text-[9px] text-neutral-500 leading-relaxed font-medium line-clamp-2">
                                       "{item.ratio}"
                                    </p>
                                 </div>
                              </motion.div>
                           ))}
                        </div>
                     </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            <div className="h-9 border-t border-neutral-100 flex items-center justify-between px-5 text-[8px] text-neutral-400 bg-white/50 backdrop-blur-md z-20 shrink-0">
               <div className="flex items-center gap-4">
                 <span className="font-mono tracking-widest flex items-center gap-1.5">
                   <div className="w-1 h-1 bg-neutral-300 rounded-full"/>
                   <span className="hidden sm:inline">CONFIDENTIAL | </span>ATTORNEY EYES ONLY
                 </span>
                 <span className="font-mono hidden md:inline">ID: <span className="text-neutral-600">884-XJ-92</span></span>
               </div>
               <div className="flex items-center gap-3 font-mono">
                  <span className="flex items-center gap-1 text-neutral-600 bg-neutral-50 px-1.5 py-0.5 rounded border border-neutral-100">
                    <Sparkles size={8}/> 
                    AI GENERATED
                  </span>
                  <span className="hidden sm:inline">LATENCY: 42ms</span>
               </div>
            </div>

          </div>
        </div>
      </div>
  );
}