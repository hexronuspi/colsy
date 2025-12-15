'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, Folder, FileText, Image as ImageIcon, Video, 
  MoreHorizontal, ChevronRight, UploadCloud, 
  Grid, List as ListIcon, Clock, Star, Trash2, 
  X, Download, Share2, ShieldCheck, Activity, Info, CornerUpLeft,
  Layout
} from 'lucide-react';
import truncate from '@/lib/trunc';

type FileType = 'folder' | 'pdf' | 'image' | 'video' | 'doc' | 'audio' | 'archive';
type ViewType = 'root' | 'recent' | 'starred' | 'shared' | 'bin';

interface FileSystemItem {
  id: string;
  parentId: string | null;
  name: string;
  type: FileType;
  size?: string;
  date: string;
  author?: string;
  tags?: string[];
  isStarred?: boolean;
  isDeleted?: boolean;
  isShared?: boolean;
  content?: string;
}

const INITIAL_DATA: FileSystemItem[] = [
  { id: 'f1', parentId: null, name: 'Supreme Court Matters', type: 'folder', date: 'Oct 24, 2023', size: '--' },
  { id: 'f2', parentId: null, name: 'Delhi High Court', type: 'folder', date: 'Nov 02, 2023', size: '--' },
  { id: 'f3', parentId: null, name: 'NCLT Insolvency', type: 'folder', date: 'Jan 15, 2024', size: '--' },
  { id: 'f4', parentId: null, name: 'SEBI & RBI Compliance', type: 'folder', date: 'Feb 10, 2024', size: '--' },
  { id: 'd1', parentId: 'f1', name: 'Writ_Petition_Sharma_v_Union_of_India.pdf', type: 'pdf', size: '4.2 MB', date: 'Jan 20, 2024', author: 'Snr. Adv. R. Nariman', tags: ['Constitutional'], isStarred: true },
  { id: 'd2', parentId: 'f1', name: 'SLP_Draft_Infra_Project.docx', type: 'doc', size: '1.8 MB', date: 'Jan 22, 2024', author: 'Assoc. P. Gupta' },
  { id: 'd3', parentId: 'f1', name: 'CJI_Bench_Listing_Notice.pdf', type: 'pdf', size: '840 KB', date: 'Feb 01, 2024', author: 'Registry', isShared: true },
  { id: 'd4', parentId: 'f2', name: 'Injunction_Suit_Tata_Sons.pdf', type: 'pdf', size: '12 MB', date: 'Dec 15, 2023', author: 'Litigation Team', isStarred: true },
  { id: 'd5', parentId: 'f2', name: 'Affidavit_in_Rejoinder.docx', type: 'doc', size: '2.1 MB', date: 'Jan 05, 2024', author: 'Adv. K. Singh' },
  { id: 'd6', parentId: 'f4', name: 'SEBI_Show_Cause_Notice_Reply.pdf', type: 'pdf', size: '24 MB', date: 'Mar 10, 2024', author: 'Compliance Dept' },
  { id: 'd7', parentId: 'f4', name: 'RBI_FEMA_Guidelines_2024.pdf', type: 'pdf', size: '45 MB', date: 'Mar 12, 2024', author: 'Banking Team', isShared: true },
  { id: 'r1', parentId: null, name: 'Bar_Council_Meeting_Minutes.pdf', type: 'pdf', size: '5.6 MB', date: 'Today', author: 'Managing Partner', isStarred: true },
];

const SwissLabel = ({ children, className = "", icon: Icon, active = false }: any) => (
  <div className={`
    text-[9px] font-mono uppercase tracking-[0.2em] select-none flex items-center gap-2 py-1
    transition-all duration-300
    ${active ? 'text-indigo-600 font-bold' : 'text-neutral-400 hover:text-neutral-600'}
    ${className}
  `}>
    {Icon && <Icon size={11} className={active ? "text-indigo-600" : "text-neutral-400"} />}
    {children}
  </div>
);

const FileIcon = ({ type, className = "" }: { type: FileType, className?: string }) => {
  const props = { className: `shrink-0 ${className}`, strokeWidth: 1.5 };
  switch (type) {
    case 'folder': return <Folder {...props} className={`${className} fill-indigo-50/50 text-indigo-600`} />;
    case 'pdf': return <FileText {...props} className={`${className} text-rose-500`} />;
    case 'image': return <ImageIcon {...props} className={`${className} text-purple-600`} />;
    case 'video': return <Video {...props} className={`${className} text-pink-500`} />;
    case 'doc': return <FileText {...props} className={`${className} text-blue-600`} />;
    default: return <FileText {...props} className={`${className} text-neutral-400`} />;
  }
};

export default function FileManager() {
  const [fileSystem, setFileSystem] = useState<FileSystemItem[]>(INITIAL_DATA);
  const [currentFolder, setCurrentFolder] = useState<string | null>(null);
  const [activeView, setActiveView] = useState<ViewType>('root');
  
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [inspectorOpen, setInspectorOpen] = useState(false);
  
  const [contextMenu, setContextMenu] = useState<{x: number, y: number, id: string} | null>(null);
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  // Helper for truncation
  const truncate = (str: string, length: number) => {
    if (str.length <= length) return str;
    return str.slice(0, length) + '...';
  };

  useEffect(() => {
    localStorage.setItem('firm_docs_data_v1', JSON.stringify(fileSystem));
  }, [fileSystem]);
  
  const folderPath = useMemo(() => {
    if (activeView !== 'root') return [];
    const path = [];
    let curr = currentFolder;
    while (curr) {
      const folder = fileSystem.find(f => f.id === curr);
      if (folder) {
        path.unshift(folder);
        curr = folder.parentId;
      } else {
        break;
      }
    }
    return path;
  }, [currentFolder, fileSystem, activeView]);

  const filteredItems = useMemo(() => {
    let items = fileSystem;

    if (activeView === 'bin') {
      items = items.filter(i => i.isDeleted);
    } else {
      items = items.filter(i => !i.isDeleted); 

      if (activeView === 'recent') {
        items = items.filter(i => i.type !== 'folder' && (i.date.includes('2024') || i.date.includes('Today')));
      } else if (activeView === 'starred') {
        items = items.filter(i => i.isStarred);
      } else if (activeView === 'shared') {
        items = items.filter(i => i.isShared);
      } else {
        if (!searchQuery) {
            items = items.filter(i => i.parentId === currentFolder);
        }
      }
    }

    if (searchQuery) {
      items = items.filter(i => i.name.toLowerCase().includes(searchQuery.toLowerCase()));
    }

    return items.sort((a, b) => {
      if (a.type === 'folder' && b.type !== 'folder') return -1;
      if (a.type !== 'folder' && b.type === 'folder') return 1;
      return a.name.localeCompare(b.name);
    });
  }, [fileSystem, currentFolder, activeView, searchQuery]);

  const selectedItemData = useMemo(() => {
    if (selectedIds.size === 1) {
      const id = Array.from(selectedIds)[0];
      return fileSystem.find(f => f.id === id);
    }
    return null;
  }, [selectedIds, fileSystem]);

  const handleNavigate = (folderId: string | null) => {
    setActiveView('root');
    setCurrentFolder(folderId);
    setSelectedIds(new Set());
    setSearchQuery('');
  };

  const handleSidebarClick = (view: ViewType) => {
    setActiveView(view);
    setCurrentFolder(null);
    setSelectedIds(new Set());
    setInspectorOpen(false);
  };

  const handleContextMenu = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    setContextMenu({ x: e.clientX, y: e.clientY, id });
    setSelectedIds(new Set([id]));
  };

  const handleAction = (action: 'delete' | 'restore' | 'star' | 'info') => {
    if (!contextMenu) return;
    const { id } = contextMenu;

    setFileSystem(prev => prev.map(item => {
      if (item.id === id) {
        if (action === 'delete') return { ...item, isDeleted: true, isStarred: false };
        if (action === 'restore') return { ...item, isDeleted: false };
        if (action === 'star') return { ...item, isStarred: !item.isStarred };
      }
      return item;
    }));

    if (action === 'info') setInspectorOpen(true);
    setContextMenu(null);
  };

  return (
    <div 
        className="w-full min-h-screen bg-[#FDFCF8] text-neutral-900 font-sans flex flex-col items-center justify-center p-4 selection:bg-indigo-100 selection:text-indigo-900 relative"
        onClick={() => { setContextMenu(null); }}
    >
      
      <div className="fixed inset-0 pointer-events-none opacity-40" 
           style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, #ffffff 0%, transparent 60%)' }} />

      <div className="w-full max-w-[1400px] mb-8 flex flex-col md:flex-row md:items-end justify-between px-4 lg:w-[75%]">
        <div>
            <p className="text-sm font-mono text-neutral-500 mt-2 tracking-wide">A unified, secure file hub that plugs into your entire toolkit—fast, synced, and ready.</p>
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full lg:w-[75%] h-[80vh] md:h-[75vh] bg-[#FDFCFB] rounded-[24px] border border-white flex overflow-hidden ring-1 ring-neutral-900/5"
      >
        
        <motion.aside 
          initial={false}
          animate={{ width: isSidebarOpen ? 260 : 0, opacity: isSidebarOpen ? 1 : 0 }}
          className="h-full bg-[#FAFAF9] border-r border-[#EBEBEB] hidden md:flex flex-col shrink-0 overflow-hidden relative z-30"
        >
          <div className="p-6">
            <div className="flex items-center text-neutral-900 mb-8">
                <span className="font-serif text-xl pl-3">Archive</span>
            </div>

            <button className="w-full bg-white border border-neutral-200 hover:border-indigo-300 hover:shadow-sm text-neutral-600 hover:text-indigo-600 transition-all rounded-lg p-3 flex items-center gap-3 mb-6 group">
                <div className="w-8 h-8 rounded bg-neutral-50 group-hover:bg-indigo-50 flex items-center justify-center transition-colors">
                    <UploadCloud size={16} />
                </div>
                <div className="flex flex-col items-start text-left">
                    <span className="text-[11px] font-bold uppercase tracking-wide">Upload Doc</span>
                    <span className="text-[9px] text-neutral-400">Drag & drop</span>
                </div>
            </button>

            <div className="space-y-1">
                <NavItem icon={Layout} label="All Files" active={activeView === 'root'} onClick={() => handleSidebarClick('root')} />
                <NavItem icon={Clock} label="Recent" active={activeView === 'recent'} onClick={() => handleSidebarClick('recent')} />
                <NavItem icon={Star} label="Priority" active={activeView === 'starred'} onClick={() => handleSidebarClick('starred')} />
                <NavItem icon={Share2} label="Shared" active={activeView === 'shared'} onClick={() => handleSidebarClick('shared')} />
            </div>

            <div className="mt-8 pt-6 border-t border-neutral-100">
                <SwissLabel>Firm System</SwissLabel>
                <div className="mt-1 space-y-1">
                    <NavItem icon={Trash2} label="Deleted Items" active={activeView === 'bin'} onClick={() => handleSidebarClick('bin')} />
                </div>
            </div>
          </div>
          
          <div className="mt-auto p-6 bg-white border-t border-neutral-100">
             <div className="flex items-center justify-between mb-2">
                 <span className="text-[10px] font-mono text-neutral-400 uppercase">Storage | 1TB</span>
                 <span className="text-[10px] font-mono text-neutral-900 font-bold">72%</span>
             </div>
             <div className="w-full h-1 bg-neutral-100 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-500 w-[72%]" />
             </div>
          </div>
        </motion.aside>

        <main className="flex-1 flex flex-col h-full min-w-0 bg-[#FDFCFB] relative">
          
          <header className="h-16 border-b border-[#F0F0F0] flex items-center justify-between px-6 shrink-0 bg-white/80 backdrop-blur-md sticky top-0 z-20">
             <div className="flex items-center gap-4 flex-1 min-w-0">
                <button onClick={() => setSidebarOpen(!isSidebarOpen)} className="p-2 hover:bg-neutral-100 rounded-lg text-neutral-400 transition-colors hidden md:block">
                   <Layout size={16} />
                </button>

                <div className="flex items-center gap-1.5 text-sm overflow-hidden mask-linear-fade">
                    <button 
                         onClick={() => activeView !== 'root' ? handleSidebarClick('root') : handleNavigate(null)}
                         className={`px-2 py-1 rounded hover:bg-neutral-100 transition-colors ${activeView !== 'root' || !currentFolder ? 'font-semibold text-neutral-900' : 'text-neutral-500'}`}
                    >
                        {activeView === 'root' ? 'Home' : activeView.charAt(0).toUpperCase() + activeView.slice(1)}
                    </button>
                    {activeView === 'root' && folderPath.map((folder) => (
                        <React.Fragment key={folder.id}>
                            <ChevronRight size={12} className="text-neutral-300 shrink-0" />
                            <button 
                                onClick={() => handleNavigate(folder.id)}
                                className="font-semibold text-neutral-900 truncate hover:bg-neutral-100 px-2 py-1 rounded transition-colors"
                            >
                                {folder.name}
                            </button>
                        </React.Fragment>
                    ))}
                </div>
             </div>

             <div className="flex items-center gap-4">
                <div className="relative group w-48 md:w-64">
                    <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 group-focus-within:text-indigo-600 transition-colors" />
                    <input 
                        type="text" 
                        placeholder="Search assets..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-[#F4F4F4] focus:bg-white border border-transparent focus:border-indigo-200 rounded-full pl-9 pr-4 py-1.5 text-xs font-medium outline-none transition-all placeholder:text-neutral-400"
                    />
                </div>
                <div className="flex bg-[#F4F4F4] p-1 rounded-lg">
                    <button onClick={() => setViewMode('list')} className={`p-1.5 rounded transition-all ${viewMode === 'list' ? 'bg-white shadow text-neutral-900' : 'text-neutral-400'}`}><ListIcon size={14} /></button>
                    <button onClick={() => setViewMode('grid')} className={`p-1.5 rounded transition-all ${viewMode === 'grid' ? 'bg-white shadow text-neutral-900' : 'text-neutral-400'}`}><Grid size={14} /></button>
                </div>
             </div>
          </header>

          <div 
            className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar"
            onClick={() => { setSelectedIds(new Set()); setInspectorOpen(false); }}
            onContextMenu={(e) => { e.preventDefault(); setSelectedIds(new Set()); setContextMenu(null); }}
          >
             <AnimatePresence mode="wait">
                {filteredItems.length === 0 ? (
                    <motion.div 
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                        className="h-full flex flex-col items-center justify-center text-neutral-300"
                    >
                        <Folder size={48} strokeWidth={1} className="mb-4 text-neutral-200" />
                        <p className="font-serif text-lg text-neutral-400">Empty Directory</p>
                    </motion.div>
                ) : viewMode === 'grid' ? (
                    <motion.div 
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4"
                    >
                        {filteredItems.map(item => (
                            <FileCard 
                                key={item.id} 
                                item={item} 
                                selected={selectedIds.has(item.id)}
                                onSelect={(multi: any) => {
                                    const newSet = new Set(multi ? selectedIds : []);
                                    if(newSet.has(item.id)) newSet.delete(item.id); else newSet.add(item.id);
                                    setSelectedIds(newSet);
                                }}
                                onNavigate={() => item.type === 'folder' ? handleNavigate(item.id) : setInspectorOpen(true)}
                                onMenu={(e: React.MouseEvent<Element, MouseEvent>) => handleContextMenu(e, item.id)}
                            />
                        ))}
                    </motion.div>
                ) : (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col">
                        <div className="grid grid-cols-[auto_1fr_auto] md:grid-cols-[auto_1fr_auto_auto_auto] gap-4 px-4 py-2 text-[10px] font-mono text-neutral-400 uppercase tracking-wider border-b border-neutral-100 mb-2">
                            <span className="w-6"/>
                            <span>Name</span>
                            <span className="w-32 hidden md:block">Date</span>
                            <span className="w-24 hidden md:block">Size</span>
                            <span className="w-8"/>
                        </div>
                        {filteredItems.map(item => (
                            <FileRow 
                                key={item.id} 
                                item={item} 
                                selected={selectedIds.has(item.id)}
                                onSelect={(multi: any) => {
                                    const newSet = new Set(multi ? selectedIds : []);
                                    if(newSet.has(item.id)) newSet.delete(item.id); else newSet.add(item.id);
                                    setSelectedIds(newSet);
                                }}
                                onNavigate={() => item.type === 'folder' ? handleNavigate(item.id) : setInspectorOpen(true)}
                                onMenu={(e: React.MouseEvent<Element, MouseEvent>) => handleContextMenu(e, item.id)}
                            />
                        ))}
                    </motion.div>
                )}
             </AnimatePresence>
          </div>
        </main>

        <AnimatePresence>
            {(inspectorOpen && selectedItemData) && (
                <motion.aside 
                    initial={{ x: '100%' }}
                    animate={{ x: 0 }}
                    exit={{ x: '100%' }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    className="absolute right-0 top-0 bottom-0 w-full md:w-80 bg-white border-l border-[#EBEBEB] shadow-2xl z-40 flex flex-col"
                    onClick={(e) => e.stopPropagation()}
                >
                    <div className="p-4 border-b border-neutral-100 flex items-start justify-between bg-neutral-50/50">
                         <div className="flex items-center gap-3 min-w-0">
                            <div className="p-2 bg-white rounded-lg border border-neutral-100 shadow-sm shrink-0">
                                <FileIcon type={selectedItemData.type} className="w-5 h-5" />
                            </div>
                            <div className="min-w-0">
                                <SwissLabel icon={ShieldCheck} active className="mb-0.5">Secure Asset</SwissLabel>
                                <h2 className="font-serif text-lg leading-tight text-neutral-900 truncate" title={selectedItemData.name}>{selectedItemData.name}</h2>
                            </div>
                         </div>
                         <button onClick={() => setInspectorOpen(false)} className="text-neutral-400 hover:text-neutral-900 transition-colors shrink-0 ml-2">
                             <X size={18} />
                         </button>
                    </div>

                    <div className="flex-1 overflow-y-auto p-4 space-y-6">
                        <div className="space-y-3">
                            <div className="flex items-center gap-2 mb-2">
                                <Activity size={12} className="text-indigo-600" />
                                <span className="text-[10px] font-bold font-mono tracking-widest text-neutral-900 uppercase">Properties</span>
                            </div>
                            
                            <InfoRow label="Type" value={selectedItemData.type} />
                            <InfoRow label="Size" value={selectedItemData.size || '--'} />
                            <InfoRow label="Modified" value={selectedItemData.date} />
                            <InfoRow label="Author" value={selectedItemData.author || 'Unknown'} />
                            <InfoRow label="Location" value={selectedItemData.parentId ? 'Subfolder' : 'Root'} />
                        </div>
                        
                        {selectedItemData.tags && (
                             <div className="flex flex-wrap gap-2 pt-2">
                                {selectedItemData.tags.map(t => (
                                    <span key={t} className="text-[10px] font-mono bg-indigo-50 text-indigo-700 px-2 py-1 rounded border border-indigo-100">#{t}</span>
                                ))}
                             </div>
                        )}
                    </div>

                    <div className="p-4 bg-[#FAFAF9] border-t border-[#EBEBEB] space-y-2">
                        <button className="w-full bg-neutral-900 hover:bg-black text-white py-3 rounded-lg text-[10px] font-bold tracking-widest uppercase flex items-center justify-center gap-2 transition-all">
                            <Download size={12} />
                            Download
                        </button>
                        <button className="w-full bg-white border border-neutral-200 hover:border-neutral-300 text-neutral-900 py-3 rounded-lg text-[10px] font-bold tracking-widest uppercase flex items-center justify-center gap-2 transition-all">
                            <Share2 size={12} />
                            Share Link
                        </button>
                    </div>
                </motion.aside>
            )}
        </AnimatePresence>

        <AnimatePresence>
            {contextMenu && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    style={{ left: Math.min(contextMenu.x, window.innerWidth - 200), top: Math.min(contextMenu.y, window.innerHeight - 200) }}
                    className="fixed w-48 bg-white/90 backdrop-blur-xl border border-neutral-200 shadow-2xl rounded-lg p-1.5 z-50 flex flex-col gap-0.5 origin-top-left"
                    onClick={(e) => e.stopPropagation()}
                >
                    <ContextMenuBtn icon={CornerUpLeft} label="Open" onClick={() => { 
                         const item = fileSystem.find(i => i.id === contextMenu.id);
                         if(item?.type === 'folder') handleNavigate(item.id);
                         else setInspectorOpen(true);
                         setContextMenu(null);
                    }} />
                    <ContextMenuBtn icon={Info} label="Get Info" onClick={() => handleAction('info')} />
                    <div className="h-px bg-neutral-100 my-1" />
                    <ContextMenuBtn icon={Star} label="Star / Unstar" onClick={() => handleAction('star')} />
                    <ContextMenuBtn icon={Share2} label="Share" onClick={() => setContextMenu(null)} />
                    <div className="h-px bg-neutral-100 my-1" />
                    {activeView === 'bin' ? (
                         <ContextMenuBtn icon={CornerUpLeft} label="Restore" onClick={() => handleAction('restore')} />
                    ) : (
                         <ContextMenuBtn icon={Trash2} label="Move to Bin" color="text-red-600 hover:bg-red-50" onClick={() => handleAction('delete')} />
                    )}
                </motion.div>
            )}
        </AnimatePresence>

      </motion.div>
    </div>
  );
}

const NavItem = ({ icon: Icon, label, active, onClick }: any) => (
    <button 
        onClick={onClick}
        className={`w-full text-left px-3 py-2 rounded-lg flex items-center gap-3 text-xs font-medium transition-all duration-200 
        ${active ? 'bg-white shadow-sm text-indigo-600 ring-1 ring-neutral-100' : 'text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900'}`}
    >
        <Icon size={14} className={active ? "text-indigo-600" : "text-neutral-400"} />
        {label}
    </button>
);

const FileCard = ({ item, selected, onSelect, onNavigate, onMenu }: any) => (
    <motion.div 
        layout
        onClick={(e) => { e.stopPropagation(); onSelect(e.metaKey || e.ctrlKey); }}
        onDoubleClick={(e) => { e.stopPropagation(); onNavigate(); }}
        onContextMenu={onMenu}
        className={`
            group relative p-4 rounded-xl border transition-all duration-200 cursor-pointer flex flex-col gap-3 select-none
            ${selected 
                ? 'bg-indigo-50/40 border-indigo-200 shadow-[0_0_0_1px_rgba(79,70,229,0.1)]' 
                : 'bg-white border-neutral-100 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-500/5 hover:-translate-y-0.5'
            }
        `}
    >
        <div className="flex justify-between items-start">
            <div className={`p-2 rounded-lg transition-colors ${selected ? 'bg-white' : 'bg-[#F7F7F5] group-hover:bg-white'}`}>
                <FileIcon type={item.type} className="w-6 h-6" />
            </div>
            
            <button onClick={(e) => {e.stopPropagation(); onMenu(e);}} className="text-neutral-300 hover:text-neutral-600 opacity-0 group-hover:opacity-100 transition-opacity">
                <MoreHorizontal size={16} />
            </button>
        </div>

        <div className="min-w-0 pt-2">
            <h3 className={`text-xs font-semibold truncate mb-1 ${selected ? 'text-indigo-900' : 'text-neutral-700'}`} title={item.name}>
                {truncate(item.name, 15)}
            </h3>
            <div className="flex items-center gap-2 text-[9px] text-neutral-400 font-mono uppercase">
                <span>{item.date}</span>
            </div>
        </div>
        
        {item.isStarred && <Star size={10} className="absolute bottom-4 right-4 text-indigo-400 fill-indigo-400" />}
    </motion.div>
);

const FileRow = ({ item, selected, onSelect, onNavigate, onMenu }: any) => (
    <motion.div
        layout
        onClick={(e) => { e.stopPropagation(); onSelect(e.metaKey || e.ctrlKey); }}
        onDoubleClick={(e) => { e.stopPropagation(); onNavigate(); }}
        onContextMenu={onMenu}
        className={`
            grid grid-cols-[auto_1fr_auto] md:grid-cols-[auto_1fr_auto_auto_auto] gap-4 items-center px-4 py-3 rounded-lg border-b cursor-pointer transition-colors group select-none
            ${selected 
                ? 'bg-indigo-50/50 border-indigo-100 z-10' 
                : 'bg-white border-neutral-50 hover:bg-neutral-50'
            }
        `}
    >
        <div className="p-1.5 bg-[#F7F7F5] rounded">
            <FileIcon type={item.type} className="w-4 h-4" />
        </div>
        
        <span className={`text-xs font-medium truncate ${selected ? 'text-indigo-900' : 'text-neutral-700'}`} title={item.name}>
            {truncate(item.name, 25)}
        </span>
        
        <span className="text-[10px] text-neutral-400 font-mono hidden md:block">{item.date}</span>
        <span className="text-[10px] text-neutral-400 font-mono hidden md:block">{item.size || '--'}</span>
        
        <div className="flex items-center justify-end gap-2">
            {item.isStarred && <Star size={12} className="text-indigo-400 fill-indigo-400" />}
            <button onClick={(e) => {e.stopPropagation(); onMenu(e);}} className="p-1 hover:bg-neutral-200 rounded text-neutral-400 hover:text-neutral-900 transition-all opacity-0 group-hover:opacity-100">
                <MoreHorizontal size={14} />
            </button>
        </div>
    </motion.div>
);

const ContextMenuBtn = ({ icon: Icon, label, onClick, color = "text-neutral-600 hover:bg-neutral-100" }: any) => (
    <button onClick={onClick} className={`w-full flex items-center gap-2 px-2 py-1.5 rounded text-[11px] font-medium transition-colors text-left ${color}`}>
        <Icon size={14} />
        {label}
    </button>
);

const InfoRow = ({ label, value }: { label: string, value: string }) => (
    <div className="flex justify-between items-baseline border-b border-neutral-100 pb-2">
        <span className="text-[9px] text-neutral-400 uppercase tracking-widest">{label}</span>
        <span className="text-[11px] font-mono text-neutral-700 truncate max-w-[60%]">{value}</span>
    </div>
);