import React from 'react';
import {
  Cpu,
  Layers,
  Calculator,
  Grid,
  RefreshCw,
  Activity,
  GitFork,
  BookOpen,
  LayoutDashboard,
  Info,
  X,
} from 'lucide-react';

interface SidebarProps {
  currentView: string;
  onNavigate: (view: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentView,
  onNavigate,
  isOpen,
  onClose,
}) => {
  const navSections = [
    {
      title: 'Main Navigation',
      items: [
        { id: 'home', label: 'Overview & Dashboard', icon: LayoutDashboard },
        { id: 'all', label: 'All Simulators', icon: Layers },
      ],
    },
    {
      title: 'Combinational Logic',
      items: [
        { id: 'gates', label: 'Logic Gates', icon: Cpu },
        { id: 'kmap', label: 'K-Map Minimization', icon: Grid },
      ],
    },
    {
      title: 'Arithmetic & Sequential',
      items: [
        { id: 'adders', label: 'Adders & Subtractors', icon: Calculator },
        { id: 'bcd', label: 'IC 7483 BCD Adder', icon: Cpu },
        { id: 'converters', label: 'Code Converters', icon: RefreshCw },
        { id: 'flipflops', label: 'Flip-Flops', icon: Activity },
      ],
    },
    {
      title: 'Registers & State Machines',
      items: [
        { id: 'registers', label: 'Registers & Counters', icon: Layers },
        { id: 'fsm', label: 'FSM & ASM Detector', icon: GitFork },
      ],
    },
    {
      title: 'Resources',
      items: [
        { id: 'learning', label: 'Quiz & Viva Questions', icon: BookOpen },
        { id: 'about', label: 'About Project', icon: Info },
      ],
    },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/70 z-40 lg:hidden backdrop-blur-xs"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed lg:static top-0 bottom-0 left-0 z-50 w-64 bg-slate-900 border-r border-slate-800 flex flex-col justify-between transition-transform duration-200 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-5 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
                <Cpu className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-sm font-black text-white tracking-wide">DIGITAL LOGIC LAB</h1>
                <p className="text-[10px] text-slate-400 font-mono">Interactive Simulator</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            {navSections.map((section, idx) => (
              <div key={idx} className="space-y-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 px-3">
                  {section.title}
                </span>
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = currentView === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        onNavigate(item.id);
                        onClose();
                      }}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                        isActive
                          ? 'bg-cyan-500/15 text-cyan-300 font-bold border border-cyan-500/30 shadow-xs'
                          : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-400' : 'text-slate-500'}`} />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>

          {/* Footer Info */}
          <div className="p-4 border-t border-slate-800 bg-slate-950/40 text-[11px] text-slate-500 space-y-1">
            <div className="font-semibold text-slate-400">Digital Logic Lab</div>
            <div>Virtual Electronics Laboratory</div>
          </div>
        </div>
      </aside>
    </>
  );
};
