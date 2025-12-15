'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { 
  Search, 
  Share2, 
  FileText, 
  Zap,
  Maximize2,
  Cpu,
  ChevronDown,
  ChevronUp,
  Loader2,
  X,
  Check,
  Lock
} from 'lucide-react';

type NodeType = 'pdf';

interface NodeData {
  id: string;
  label: string;
  type: NodeType;
  x: number; 
  y: number;
  summary: string;
  metrics: { label: string; value: string }[];
  url: string;
}

const NODES: NodeData[] = [
  { 
    id: 'd1', 
    label: 'Hindenburg Report', 
    type: 'pdf', 
    x: 20, 
    y: 50,
    summary: 'Critical report alleging stock manipulation and accounting fraud.',
    metrics: [
      { label: 'Date', value: 'Jan 24, 2023' },
      { label: 'Pages', value: '106' },
      { label: 'Impact', value: 'High' }
    ],
    url: '#'
  },
  { 
    id: 'd2', 
    label: 'Mauritius Wire #1030', 
    type: 'pdf', 
    x: 50, 
    y: 20,
    summary: 'Wire transfer showing funds moving from Elara India Opportunities Fund.',
    metrics: [
      { label: 'Amount', value: '$10M' },
      { label: 'Date', value: 'Feb 12, 2022' },
      { label: 'Source', value: 'Mauritius' }
    ],
    url: '#'
  },
  { 
    id: 'd3', 
    label: 'HDFC Statement', 
    type: 'pdf', 
    x: 80, 
    y: 50,
    summary: 'Bank statement confirming receipt of funds in Adani Enterprises account.',
    metrics: [
      { label: 'Bank', value: 'HDFC' },
      { label: 'Credit', value: '₹4.2 Cr' },
      { label: 'Acct', value: '...8829' }
    ],
    url: '#'
  },
  { 
    id: 'd4', 
    label: 'SEBI Interim Order', 
    type: 'pdf', 
    x: 50, 
    y: 80,
    summary: 'Regulatory document outlining the investigation into shareholding norms.',
    metrics: [
      { label: 'Authority', value: 'SEBI' },
      { label: 'Status', value: 'Ongoing' },
      { label: 'Ref', value: 'O.P. No. 4' }
    ],
    url: '#'
  },
];

const CONNECTIONS = [
  { from: 'd1', to: 'd2', label: 'CITES EVIDENCE', description: 'Report references this specific wire transfer as proof.' },
  { from: 'd2', to: 'd3', label: 'FUND FLOW', description: 'Direct financial trail established between entities.' },
  { from: 'd4', to: 'd1', label: 'INVESTIGATES', description: 'Regulatory body probing allegations.' },
  { from: 'd4', to: 'd3', label: 'SCRUTINIES', description: 'Transaction flagged for review under PMLA.' }
];

const FILES = [
  { id: 1, name: 'Hindenburg_Report_Adani.pdf' },
  { id: 2, name: 'Mauritius_Wire_Transfer_1030.pdf' },
  { id: 3, name: 'HDFC_Bank_Statement_Feb22.pdf' },
  { id: 4, name: 'SEBI_Interim_Order_Aug23.pdf' },
];

const NATURAL_QUERY = "Adani Enterprises shell company transactions in Mauritius and HDFC Bank transfers";

const STRUCTURED_QUERY = `
{
  "subject": "Adani Enterprises",
  "documents": ["Hindenburg Report", "Wire Transfer #1030", "HDFC Statement"],
  "nexus": "Mauritius -> India Fund Flow",
  "risk_level": "Critical"
}`;

const SwissLabel = ({ children, className = "", icon: Icon }: any) => (
  <span className={`text-[9px] font-mono uppercase tracking-[0.15em] text-neutral-400 select-none flex items-center gap-1.5 ${className}`}>
    {Icon && <Icon size={10} className="text-neutral-500" />}
    {children}
  </span>
);

const GlassCard = ({ children, className = "" }: any) => (
  <div className={`bg-white border border-neutral-200 shadow-lg ${className}`}>
    {children}
  </div>
);

export default function EntityRelationshipGraph() {
  const containerRef = useRef(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { amount: 0.2, once: true });
  
  const [phase, setPhase] = useState<'idle' | 'typing_natural' | 'converting' | 'typing_structured' | 'visualizing' | 'focus'>('idle');
  const [naturalText, setNaturalText] = useState('');
  const [structuredText, setStructuredText] = useState('');
  const [showStructured, setShowStructured] = useState(false);
  
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [hoveredEdge, setHoveredEdge] = useState<number | null>(null);
  
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [selectedEdge, setSelectedEdge] = useState<number | null>(null);

  const handleNodeClick = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setSelectedNode(id);
    setSelectedEdge(null);
  };

  const handleEdgeClick = (e: React.MouseEvent, index: number) => {
    e.stopPropagation();
    setSelectedEdge(index);
    setSelectedNode(null);
  };

  const handleBackgroundClick = () => {
    setSelectedNode(null);
    setSelectedEdge(null);
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [naturalText]);

  useEffect(() => {
    if (!isInView || phase !== 'idle') return;

    let isMounted = true;

    const runSequence = async () => {
        setPhase('typing_natural');
        for (let i = 0; i <= NATURAL_QUERY.length; i++) {
            if (!isMounted) return;
            setNaturalText(NATURAL_QUERY.slice(0, i));
            await new Promise(r => setTimeout(r, 20));
        }
        
        await new Promise(r => setTimeout(r, 200));
        if (!isMounted) return;

        setPhase('converting');
        await new Promise(r => setTimeout(r, 500));
        if (!isMounted) return;

        setPhase('typing_structured');
         for (let i = 0; i <= STRUCTURED_QUERY.length; i++) {
            if (!isMounted) return;
            setStructuredText(STRUCTURED_QUERY.slice(0, i));
            await new Promise(r => setTimeout(r, 3)); 
        }

        await new Promise(r => setTimeout(r, 200));
        if (!isMounted) return;
        
        setPhase('visualizing');
        await new Promise(r => setTimeout(r, 600));
        if (!isMounted) return;

        setPhase('focus');
    };

    runSequence();

    return () => { isMounted = false; };
  }, [isInView]);

  return (
    <div ref={containerRef} className="w-full min-h-screen md:h-screen bg-[#FDFCFB] flex flex-col items-center justify-center p-0 md:p-6 font-sans overflow-y-auto md:overflow-hidden">
      <div className="w-full max-w-[1100px] mb-6 px-6 md:px-0">
            <h2 className="font-serif text-4xl text-neutral-900 leading-tight">Search.</h2>
            <p className="text-xl text-neutral-500 mt-1">Everything you need, right where you need it.</p>
      </div>

    <motion.div 
      className="relative w-full max-w-[1100px] h-auto md:h-[65vh] bg-[#F2F1ED] md:rounded-[24px] overflow-hidden flex flex-col md:flex-row border border-neutral-200"
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="w-full md:w-[300px] bg-[#FAFAF9] border-r border-[#E5E5E5] flex flex-col z-20 relative h-auto md:h-full shrink-0">
        
        <div className="p-6 pb-2 shrink-0">
        <SwissLabel icon={Search} className="mb-3">Investigation Query</SwissLabel>
        
        <div className="relative group">
          <div className="absolute -inset-2 bg-gradient-to-r from-orange-100 to-neutral-100 rounded-xl blur opacity-20 group-hover:opacity-40 transition duration-500" />
          
          <div className="relative bg-white border border-[#EBEBEB] rounded-xl p-4 shadow-sm flex flex-col gap-2">
            <div 
              ref={scrollRef}
              className="font-serif text-lg text-neutral-800 leading-relaxed h-[6rem] overflow-y-auto custom-scrollbar scroll-smooth"
            >
                {naturalText}
                {phase === 'typing_natural' && (
                  <motion.span 
                    animate={{ opacity: [0, 1, 0] }} 
                    transition={{ repeat: Infinity, duration: 0.8 }}
                    className="inline-block w-0.5 h-5 bg-orange-600 ml-1 align-middle"
                  />
                )}
            </div>

            <div className="border-t border-neutral-100 pt-2 mt-1">
                {phase === 'converting' ? (
                  <div className="flex items-center gap-2 text-orange-600">
                     <Loader2 size={12} className="animate-spin" />
                     <span className="text-[10px] font-bold tracking-wider">PROCESSING</span>
                  </div>
                ) : (
                  <>
                    <button 
                      onClick={() => setShowStructured(!showStructured)}
                      className="w-full flex items-center justify-between text-[10px] text-neutral-400 hover:text-neutral-600 transition-colors group/btn"
                    >
                      <div className="flex items-center gap-1.5">
                        <Cpu size={12} className={phase === 'focus' ? "text-emerald-600" : ""} />
                        <span className={phase === 'focus' ? "text-emerald-600 font-medium" : ""}>
                            {phase === 'focus' ? 'ANALYSIS COMPLETE' : 'QUERY PARAMETERS'}
                        </span>
                      </div>
                      <div className="bg-neutral-100 rounded p-0.5 group-hover/btn:bg-neutral-200 transition-colors">
                         {showStructured ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                      </div>
                    </button>
                    
                    <AnimatePresence>
                      {showStructured && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                        >
                            <pre className="font-mono text-[10px] leading-relaxed text-neutral-500 pt-3 pl-1 border-l-2 border-neutral-100 ml-1 overflow-x-auto whitespace-pre custom-scrollbar pb-2">
                              {structuredText}
                            </pre>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </>
                )}
            </div>
          </div>
        </div>
        </div>

        <div className="h-64 md:h-auto md:flex-1 flex flex-col min-h-0 px-6 py-4">
         <AnimatePresence>
          {(phase === 'typing_structured' || phase === 'visualizing' || phase === 'focus') && (
            <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col h-full"
            >
            <SwissLabel icon={FileText} className="mb-4">Evidentiary Sources</SwissLabel>
            
            <div className="flex-1 overflow-y-auto pr-2 space-y-2 custom-scrollbar">
              {FILES.map((file) => (
                <div key={file.id} className="group p-2 bg-white border border-[#F0F0F0] rounded-lg hover:border-orange-200 transition-all cursor-pointer flex items-center gap-2 shrink-0 relative">
                    <div className="w-6 h-6 bg-[#F7F7F5] rounded flex items-center justify-center text-neutral-400 group-hover:text-orange-600 transition-colors shrink-0">
                      <FileText size={12} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[10px] font-serif font-medium text-neutral-900 truncate pr-4">{file.name}</div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                        <div className="w-3 h-3 rounded-full bg-blue-100 flex items-center justify-center">
                            <Check size={8} className="text-blue-600" strokeWidth={3} />
                        </div>
                        <Lock size={10} className="text-red-500" />
                    </div>
                </div>
              ))}
            </div>
            </motion.div>
          )}
        </AnimatePresence>
        </div>

        <div className="h-12 border-t border-[#E5E5E5] px-6 flex items-center justify-between text-[10px] text-neutral-500 font-mono bg-[#FAFAF9] shrink-0">
         <span>NODES: 4</span>
         <span>JURISDICTION: INDIA</span>
        </div>
      </div>

      <div className="w-full h-[500px] md:h-auto md:flex-1 relative bg-[#F4F4F4] overflow-hidden isolate">
        <div className="absolute inset-0 z-0 opacity-[0.4]"
           style={{ 
             backgroundImage: 'linear-gradient(#D4D4D4 1px, transparent 1px), linear-gradient(90deg, #D4D4D4 1px, transparent 1px)', 
             backgroundSize: '40px 40px' 
           }} 
        />
        <AnimatePresence>
        {phase === 'converting' && (
          <motion.div 
            key="processing"
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, pointerEvents: 'none' }}
            className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-[#F4F4F4]/90 backdrop-blur-sm"
          >
             <motion.div 
             animate={{ rotate: 360 }}
             transition={{ duration: 1, ease: "linear", repeat: Infinity }}
             className="w-12 h-12 border-2 border-neutral-200 border-t-orange-600 rounded-full mb-4"
             />
             <h3 className="font-serif text-lg text-neutral-900">Parsing Financial Data</h3>
             <p className="text-xs font-mono text-neutral-400 mt-2">MAPPING ENTITIES...</p>
          </motion.div>
        )}
        </AnimatePresence>

        <div 
            className="absolute inset-0 flex items-center justify-center z-10"
            onClick={handleBackgroundClick}
        >
         <motion.div
           className="relative w-[90%] h-[90%] md:w-[500px] md:h-[380px]"
           initial={{ scale: 0.95, opacity: 0 }}
           animate={
             phase === 'typing_structured' || phase === 'visualizing' || phase === 'focus' ? { scale: 1, opacity: 1 } : { opacity: 0 }
           }
           transition={{ duration: 0.8, ease: "easeOut" }}
         >
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible">
                {CONNECTIONS.map((conn, i) => {
                    const fromNode = NODES.find(n => n.id === conn.from)!;
                    const toNode = NODES.find(n => n.id === conn.to)!;
                    
                    const isHovered = hoveredEdge === i;
                    const isSelected = selectedEdge === i;

                    const x1 = `${fromNode.x}%`;
                    const y1 = `${fromNode.y}%`;
                    const x2 = `${toNode.x}%`;
                    const y2 = `${toNode.y}%`;

                    const mx = (fromNode.x + toNode.x) / 2;
                    const my = (fromNode.y + toNode.y) / 2;

                    return (
                        <g key={i} className="pointer-events-auto cursor-pointer"
                           onMouseEnter={() => setHoveredEdge(i)}
                           onMouseLeave={() => setHoveredEdge(null)}
                           onClick={(e) => handleEdgeClick(e, i)}
                        >
                            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="transparent" strokeWidth="20" />
                            
                            <motion.line 
                                x1={x1} y1={y1} x2={x2} y2={y2}
                                stroke={isHovered || isSelected ? '#EA580C' : '#D4D4D4'}
                                strokeWidth={isHovered || isSelected ? 2 : 1}
                                strokeDasharray={isSelected ? "4 2" : "0"}
                                initial={{ pathLength: 0 }}
                                animate={{ pathLength: 1 }}
                                transition={{ duration: 1, delay: i * 0.2 }}
                            />

                            <foreignObject x={`${mx - 10}%`} y={`${my - 5}%`} width="20%" height="10%" style={{ overflow: 'visible' }}>
                                <div className="flex items-center justify-center w-full h-full">
                                    <div className={`
                                        text-[10px] font-mono font-bold bg-[#F4F4F4] px-1 py-0.5 rounded
                                        ${isHovered || isSelected ? 'text-orange-600' : 'text-neutral-400'}
                                    `}>
                                        {conn.label}
                                    </div>
                                </div>
                            </foreignObject>
                        </g>
                    );
                })}
            </svg>

            {NODES.map((node, i) => {
                const isHovered = hoveredNode === node.id;
                const isSelected = selectedNode === node.id;

                return (
                    <motion.div
                        key={node.id}
                        className="absolute z-10"
                        style={{ left: `${node.x}%`, top: `${node.y}%` }}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.5, delay: i * 0.1 }}
                    >
                        <div 
                            className={`
                                relative -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white flex items-center justify-center cursor-pointer transition-all duration-300
                                border-2 
                                ${isHovered || isSelected ? 'border-orange-500 scale-110 shadow-md' : 'border-neutral-300 shadow-sm'}
                            `}
                            onMouseEnter={() => setHoveredNode(node.id)}
                            onMouseLeave={() => setHoveredNode(null)}
                            onClick={(e) => handleNodeClick(e, node.id)}
                        >
                            <FileText size={16} className={isHovered || isSelected ? "text-orange-600" : "text-neutral-400"} />
                        </div>

                        <div className="absolute top-6 left-1/2 -translate-x-1/2 w-32 text-center pointer-events-none">
                            <span className={`
                                text-[10px] font-bold px-2 py-1 rounded bg-white/80 backdrop-blur-sm border transition-colors
                                ${isHovered || isSelected ? 'text-orange-800 border-orange-200' : 'text-neutral-600 border-transparent'}
                            `}>
                                {node.label}
                            </span>
                        </div>
                    </motion.div>
                );
            })}

            <AnimatePresence>
                {selectedNode && (
                    (() => {
                        const node = NODES.find(n => n.id === selectedNode)!;
                        return (
                            <motion.div
                                key="node-popup"
                                className="absolute z-50 w-64 pointer-events-auto"
                                style={{ 
                                    left: `${node.x}%`, 
                                    top: `${node.y}%`,
                                    transform: node.y > 50 ? 'translate(-50%, -105%)' : 'translate(-50%, 15%)' 
                                }}
                                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                onClick={(e) => e.stopPropagation()}
                            >
                                <GlassCard className="p-4 rounded-lg text-left">
                                    <button onClick={() => setSelectedNode(null)} className="absolute top-2 right-2 text-neutral-400 hover:text-black"><X size={12}/></button>
                                    <h4 className="font-bold text-sm mb-2">{node.label}</h4>
                                    <p className="text-xs text-neutral-500 mb-3 leading-relaxed">{node.summary}</p>
                                    <div className="space-y-1 border-t border-neutral-100 pt-2">
                                        {node.metrics.map((m, idx) => (
                                            <div key={idx} className="flex justify-between text-[10px]">
                                                <span className="text-neutral-400 uppercase">{m.label}</span>
                                                <span className="font-mono">{m.value}</span>
                                            </div>
                                        ))}
                                    </div>
                                </GlassCard>
                            </motion.div>
                        )
                    })()
                )}

                {selectedEdge !== null && (
                    (() => {
                        const conn = CONNECTIONS[selectedEdge];
                        const from = NODES.find(n => n.id === conn.from)!;
                        const to = NODES.find(n => n.id === conn.to)!;
                        const mx = (from.x + to.x) / 2;
                        const my = (from.y + to.y) / 2;

                        return (
                            <motion.div
                                key="edge-popup"
                                className="absolute z-50 w-60 pointer-events-auto"
                                style={{ left: `${mx}%`, top: `${my}%`, transform: 'translate(-50%, -50%)' }}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                onClick={(e) => e.stopPropagation()}
                            >
                                <GlassCard className="p-3 rounded-lg border-orange-200">
                                    <button onClick={() => setSelectedEdge(null)} className="absolute top-2 right-2 text-neutral-400 hover:text-black"><X size={12}/></button>
                                    <div className="flex items-center gap-2 text-orange-600 mb-1">
                                        <Zap size={12} fill="currentColor" />
                                        <span className="text-[10px] font-bold uppercase">{conn.label}</span>
                                    </div>
                                    <p className="text-xs text-neutral-800">{conn.description}</p>
                                </GlassCard>
                            </motion.div>
                        )
                    })()
                )}
            </AnimatePresence>

         </motion.div>
        </div>

        <div className="absolute bottom-6 right-6 flex flex-col gap-2 z-50">
         <button className="w-9 h-9 bg-white rounded-full shadow-sm border border-neutral-200 flex items-center justify-center text-neutral-500 hover:text-neutral-900 hover:scale-105 transition-all">
           <Share2 size={16} />
         </button>
         <button className="w-9 h-9 bg-white rounded-full shadow-sm border border-neutral-200 flex items-center justify-center text-neutral-500 hover:text-neutral-900 hover:scale-105 transition-all">
           <Maximize2 size={16} />
         </button>
        </div>
      </div>

    </motion.div>
    </div>
  );
}