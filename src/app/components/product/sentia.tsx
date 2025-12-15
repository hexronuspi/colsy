'use client';

import { motion } from 'framer-motion';
import { 
  Activity, Network, ShieldAlert, AlertTriangle, BarChart3, Zap
} from 'lucide-react';
import { 
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  BarChart, Bar, ReferenceArea, AreaChart, Area, Cell 
} from 'recharts';

const SENTIMENT_DATA = [
  { date: 'Mar 01', score: 88, tone: 'Casual' },
  { date: 'Mar 05', score: 85, tone: 'Friendly' },
  { date: 'Mar 08', score: 92, tone: 'Joking' },
  { date: 'Mar 10', score: 89, tone: 'Casual' },
  { date: 'Mar 12', score: 12, tone: 'Strict' },
  { date: 'Mar 13', score: 10, tone: 'Formal' },
  { date: 'Mar 15', score: 14, tone: 'Brief' },
];

const GAP_DATA = [
  { day: 'D28', vol: 45, status: 'normal' },
  { day: 'D30', vol: 52, status: 'normal' },
  { day: 'J01', vol: 0, status: 'gap' },
  { day: 'J05', vol: 0, status: 'gap' }, 
  { day: 'J10', vol: 5, status: 'low' },
  { day: 'J15', vol: 68, status: 'spike' },
  { day: 'J20', vol: 55, status: 'normal' },
];

const ENTITY_DATA = [
  { id: 1, alias: '"The Big Guy"', match: 'R. Sterling (CFO)', confidence: 99.8, type: 'EXECUTIVE', risk: 'CRITICAL' },
  { id: 2, alias: '"Project Omega"', match: 'Offshore Holdings Ltd', confidence: 96.5, type: 'SHELL_CORP', risk: 'HIGH' },
  { id: 3, alias: '"Bluebird"', match: 'K. Varga (Ext Vendor)', confidence: 89.2, type: 'OPERATIVE', risk: 'MED' },
];

const LOGS = [
  { id: 'EMA-8821', time: '14:12:09', subject: 'RE: Wire Transfer', risk: 'CRITICAL', context: 'Tone shift detected coincident with transfer request.' },
  { id: 'WA-992', time: '09:00:01', subject: 'WhatsApp Export', risk: 'HIGH', context: 'Entity "Big Guy" identified in encrypted chat.' },
];

const GlitchText = ({ text }: { text: string }) => (
  <motion.span 
    initial={{ opacity: 0 }} 
    animate={{ opacity: 1 }} 
    className="font-mono text-xs text-emerald-500"
  >
    {text}
  </motion.span>
);

const Panel = ({ title, icon: Icon, children, className = "", badge }: any) => (
  <div className={`bg-white rounded-lg border border-neutral-200 shadow-[0_2px_8px_rgba(0,0,0,0.04)] flex flex-col overflow-hidden ${className}`}>
    <div className="h-9 border-b border-neutral-100 flex items-center justify-between px-3 bg-neutral-50/50 backdrop-blur-sm shrink-0">
      <div className="flex items-center gap-2">
        <Icon size={13} className="text-neutral-500" />
        <span className="text-[10px] font-bold tracking-widest text-neutral-800 uppercase font-mono">{title}</span>
      </div>
      {badge && (
        <span className="text-[9px] px-1.5 py-0.5 rounded bg-rose-50 text-rose-600 border border-rose-100 font-mono font-medium">
          {badge}
        </span>
      )}
    </div>
    <div className="flex-1 min-h-0 relative p-3">
      {children}
    </div>
  </div>
);

export default function SmokingGunDetector() {
  return (
    <div className="w-full min-h-screen md:h-screen bg-[#FDFCF8] text-neutral-900 font-sans flex items-center justify-center p-2 sm:p-4 selection:bg-rose-500 selection:text-white overflow-y-auto md:overflow-hidden">
      
      <div className="w-full max-w-7xl bg-white rounded-xl border border-white/50 ring-1 ring-neutral-200 flex flex-col md:h-[85vh] md:max-h-[900px]">

        {/* Header Section */}
        <div className="px-6 pt-6 pb-4 border-b border-neutral-100/50 bg-white rounded-t-xl z-10">
            <h1 className="font-serif text-2xl md:text-3xl text-neutral-900 tracking-tight flex flex-col md:flex-row md:items-baseline gap-1 md:gap-3">
              Sentia
              <span className="text-neutral-400 font-light italic text-base md:text-lg">
                Understand the hidden narrative from your documents
              </span>
            </h1>
        </div>

        <div className="flex-1 bg-[#FAFAFA] p-3 md:p-4 overflow-y-auto md:overflow-hidden rounded-b-xl">
          <motion.div
            key="dashboard"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="w-full h-full grid grid-cols-1 md:grid-cols-12 md:grid-rows-12 gap-3 md:gap-4"
          >
                
                <Panel 
                  title="Sentiment Deviation" 
                  icon={Activity} 
                  badge="Anomaly Detected"
                  className="md:col-span-8 md:row-span-7 bg-white shadow-sm border-neutral-200 min-h-[320px] md:min-h-0"
                >
                  <div className="w-full h-full flex flex-col">
                    <div className="flex justify-between items-start mb-4 px-1">
                      <div>
                        <h3 className="text-lg font-semibold tracking-tight text-neutral-900">Tone Shift Detected</h3>
                        <p className="text-xs text-neutral-500 mt-0.5">Analysis of 5,000+ internal communications</p>
                      </div>
                      <div className="flex gap-3 text-[10px] font-medium">
                         <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-neutral-900"/> <span>Baseline</span></div>
                         <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-rose-500"/> <span>Anomaly</span></div>
                      </div>
                    </div>
                    <div className="flex-1 min-h-0 -ml-2">
                      <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
                        <AreaChart data={SENTIMENT_DATA} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
                          <defs>
                            <linearGradient id="colorSentiment" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#171717" stopOpacity={0.05}/>
                              <stop offset="95%" stopColor="#171717" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f5f5f5" />
                          <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#a3a3a3', dy: 10}} />
                          <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#a3a3a3'}} domain={[0, 100]} />
                          <Tooltip 
                            contentStyle={{ borderRadius: '0px', border: '1px solid #e5e5e5', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', fontSize: '11px' }}
                            itemStyle={{ color: '#171717', fontWeight: 600 }}
                          />
                          <ReferenceArea x1="Mar 12" x2="Mar 15" fill="#f43f5e" fillOpacity={0.05} />
                          <Area 
                            type="monotone" 
                            dataKey="score" 
                            stroke="#171717" 
                            strokeWidth={1.5} 
                            fillOpacity={1} 
                            fill="url(#colorSentiment)" 
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="mt-2 flex items-center gap-2 text-xs text-rose-600 bg-rose-50/50 p-2 rounded border border-rose-100">
                      <AlertTriangle size={14} />
                      <span className="font-medium">Insight:</span>
                      <span className="text-neutral-700">Sudden shift from "Joking" to "Strict" detected 2 hours prior to wire transfer request.</span>
                    </div>
                  </div>
                </Panel>

                <Panel 
                  title="Entity Resolution" 
                  icon={Network} 
                  className="md:col-span-4 md:row-span-7 bg-white shadow-sm border-neutral-200 min-h-[320px] md:min-h-0"
                >
                  <div className="flex flex-col h-full">
                    <div className="flex-1 overflow-hidden space-y-1">
                      {ENTITY_DATA.map((entity, i) => (
                        <motion.div 
                          key={entity.id}
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.1 * i }}
                          className="group p-2 rounded border border-neutral-100 hover:border-neutral-300 hover:shadow-sm transition-all bg-neutral-50/30 flex flex-col gap-1"
                        >
                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-1.5">
                              <div className={`w-1.5 h-1.5 rounded-full ${entity.risk === 'CRITICAL' ? 'bg-rose-500' : entity.risk === 'HIGH' ? 'bg-orange-500' : 'bg-amber-400'}`} />
                              <span className="text-xs font-bold text-neutral-900">{entity.alias}</span>
                            </div>
                             <span className={`text-[9px] font-bold tracking-wider uppercase ${entity.risk === 'CRITICAL' ? 'text-rose-600 bg-rose-50' : 'text-neutral-500 bg-neutral-100'} px-1.5 py-0.5 rounded`}>
                                {entity.risk}
                             </span>
                          </div>
                          
                          <div className="flex justify-between items-end pl-3">
                            <div>
                                <p className="text-[10px] text-neutral-600 font-medium leading-tight">{entity.match}</p>
                                <p className="text-[9px] text-neutral-400 mt-0.5">{entity.type}</p>
                            </div>
                            <span className="text-[9px] font-mono text-neutral-400">{entity.confidence}%</span>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </Panel>

                <Panel 
                  title="Communication Gaps" 
                  icon={BarChart3} 
                  className="md:col-span-4 md:row-span-5 bg-white shadow-sm border-neutral-200 min-h-[250px] md:min-h-0"
                >
                  <div className="w-full h-full flex flex-col">
                    <div className="flex-1 min-h-0 relative">
                      <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
                        <BarChart data={GAP_DATA} margin={{ top: 10, right: 0, left: -25, bottom: 0 }}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f5f5f5" />
                          <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#a3a3a3'}} />
                          <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#a3a3a3'}} />
                          <Tooltip cursor={{fill: '#f5f5f5'}} contentStyle={{fontSize: '11px', borderRadius: '0', border: '1px solid #e5e5e5'}} />
                          <Bar dataKey="vol" radius={[2, 2, 0, 0]} barSize={20}>
                            {GAP_DATA.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.status === 'gap' ? 'transparent' : entry.status === 'spike' ? '#171717' : '#a3a3a3'} />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                      
                      <div className="absolute top-0 bottom-6 left-[35%] w-[20%] border-x border-dashed border-rose-200 bg-rose-50/20 flex items-center justify-center pointer-events-none">
                         <div className="bg-white/80 backdrop-blur px-2 py-1 rounded border border-rose-100 shadow-sm">
                            <span className="text-[9px] font-bold text-rose-600 flex items-center gap-1">
                              <Zap size={10} /> SILENCE
                            </span>
                         </div>
                      </div>
                    </div>
                  </div>
                </Panel>

                <Panel 
                  title="Flagged Evidence" 
                  icon={ShieldAlert} 
                  className="md:col-span-8 md:row-span-5 bg-white shadow-sm border-neutral-200 min-h-[250px] md:min-h-0"
                >
                  <div className="flex flex-col h-full overflow-hidden">
                    <div className="grid grid-cols-12 text-[10px] font-medium text-neutral-400 border-b border-neutral-100 pb-2 mb-2 px-2">
                      <div className="col-span-2">ID</div>
                      <div className="col-span-2">TIME</div>
                      <div className="col-span-6">SUBJECT / CONTEXT</div>
                      <div className="col-span-2 text-right">RISK LEVEL</div>
                    </div>
                    <div className="flex-1 overflow-y-auto custom-scrollbar space-y-1">
                      {LOGS.map((log, i) => (
                        <motion.div 
                          key={log.id}
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.2 + (i * 0.1) }}
                          className="grid grid-cols-12 items-center p-2 rounded hover:bg-neutral-50 transition-colors text-xs border border-transparent hover:border-neutral-100"
                        >
                           <div className="col-span-2 font-mono text-neutral-500 text-[10px]">{log.id}</div>
                           <div className="col-span-2 font-mono text-neutral-400 text-[10px]">{log.time}</div>
                           <div className="col-span-6 pr-2">
                              <div className="font-semibold text-neutral-900">{log.subject}</div>
                              <div className="text-[10px] text-neutral-500 truncate">{log.context}</div>
                           </div>
                           <div className="col-span-2 text-right">
                              <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-bold ${log.risk === 'CRITICAL' ? 'bg-rose-100 text-rose-700' : 'bg-orange-100 text-orange-700'}`}>
                                {log.risk}
                              </span>
                           </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </Panel>

          </motion.div>
        </div>
      </div>
    </div>
  );
}