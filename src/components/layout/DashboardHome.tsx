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
  ArrowRight,
  Sparkles,
} from 'lucide-react';

interface DashboardHomeProps {
  onNavigate: (moduleKey: string) => void;
}

export const DashboardHome: React.FC<DashboardHomeProps> = ({ onNavigate }) => {
  const modules = [
    {
      id: 'gates',
      category: 'Combinational',
      title: 'Logic Gates Simulator',
      desc: 'AND, OR, NOT, NAND, NOR, XOR, XNOR with real-time dynamic switching and auto truth table generation.',
      icon: Cpu,
      color: 'from-blue-600/20 to-cyan-600/20 text-cyan-400 border-cyan-500/30',
    },
    {
      id: 'kmap',
      category: 'Combinational',
      title: 'K-Map & Boolean Solver',
      desc: '2, 3, and 4-variable interactive Karnaugh Map solver for SOP/POS minimization with Don’t Care grouping.',
      icon: Grid,
      color: 'from-purple-600/20 to-pink-600/20 text-purple-400 border-purple-500/30',
    },
    {
      id: 'adders',
      category: 'Arithmetic',
      title: 'Adders & Subtractors',
      desc: 'Half Adder, Full Adder, Half Subtractor, Full Subtractor with live bit arithmetic & logic equations.',
      icon: Calculator,
      color: 'from-emerald-600/20 to-teal-600/20 text-emerald-400 border-emerald-500/30',
    },
    {
      id: 'bcd',
      category: 'Arithmetic',
      title: 'BCD Adder (IC 7483)',
      desc: '4-bit binary adder with invalid BCD detection (Sum > 9) and automatic 0110₂ (6₁₀) correction logic.',
      icon: Sparkles,
      color: 'from-amber-600/20 to-orange-600/20 text-amber-400 border-amber-500/30',
    },
    {
      id: 'converters',
      category: 'Arithmetic',
      title: 'Code Converters',
      desc: 'Binary ↔ Gray Code and BCD ↔ Excess-3 conversions with mathematical step derivation and parity analysis.',
      icon: RefreshCw,
      color: 'from-indigo-600/20 to-blue-600/20 text-indigo-400 border-indigo-500/30',
    },
    {
      id: 'flipflops',
      category: 'Sequential',
      title: 'Flip-Flop Simulator',
      desc: 'Edge-triggered SR, JK, D, and T bistable multivibrators with manual clock pulse and characteristic tables.',
      icon: Activity,
      color: 'from-rose-600/20 to-red-600/20 text-rose-400 border-rose-500/30',
    },
    {
      id: 'registers',
      category: 'Sequential',
      title: 'Registers & Counters',
      desc: 'SISO, SIPO, PISO, PIPO shift registers plus Synchronous, Asynchronous, Ring, Johnson, and Mod-N counters.',
      icon: Layers,
      color: 'from-cyan-600/20 to-emerald-600/20 text-cyan-400 border-cyan-500/30',
    },
    {
      id: 'fsm',
      category: 'State Machines',
      title: 'FSM & ASM Simulator',
      desc: 'Sequence Detector ("1011") using Moore and Mealy State Machines with transition charts and ASM blocks.',
      icon: GitFork,
      color: 'from-fuchsia-600/20 to-purple-600/20 text-fuchsia-400 border-fuchsia-500/30',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <div className="relative overflow-hidden p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/40 border border-slate-800 shadow-xl">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            Digital Electronics & Microprocessors Lab
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Digital Logic Lab{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              Virtual Circuit Simulator
            </span>
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Interactive, mathematically validated laboratory suite designed for digital logic and circuit design. Test logic gates, minimize K-Maps, verify IC 7483 BCD addition, clock sequential flip-flops, and trace algorithmic state machines in real time.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              onClick={() => onNavigate('gates')}
              className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm shadow-lg shadow-cyan-500/30 transition-all flex items-center gap-2"
            >
              Start Simulating <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('learning')}
              className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm border border-slate-700 transition-all flex items-center gap-2"
            >
              <BookOpen className="w-4 h-4 text-cyan-400" /> Lab Quiz & Theory
            </button>
          </div>
        </div>
      </div>

      {/* Simulator Cards Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-white">Laboratory Modules</h2>
          <span className="text-xs text-slate-400 font-mono">8 Functional Simulators</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {modules.map((m) => {
            const IconComponent = m.icon;
            return (
              <div
                key={m.id}
                onClick={() => onNavigate(m.id)}
                className="group p-5 bg-slate-900/90 hover:bg-slate-800/90 rounded-2xl border border-slate-800 hover:border-cyan-500/40 shadow-md hover:shadow-cyan-500/10 transition-all duration-200 cursor-pointer flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-slate-400 bg-slate-800 px-2 py-0.5 rounded">
                      {m.category}
                    </span>
                    <div
                      className={`p-2.5 rounded-xl bg-gradient-to-br border ${m.color}`}
                    >
                      <IconComponent className="w-5 h-5" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-100 group-hover:text-cyan-300 transition-colors text-base">
                      {m.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1 line-clamp-3 leading-relaxed">
                      {m.desc}
                    </p>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-slate-400 group-hover:text-cyan-400">
                  <span>Open Simulator</span>
                  <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
