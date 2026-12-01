import React from 'react';
import { CheckCircle2, GraduationCap } from 'lucide-react';

export const AboutProject: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-slate-900/90 p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-xl space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
          <GraduationCap className="w-4 h-4 text-cyan-400" />
          Academic Information & Course Alignment
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-white">
          Digital Logic Lab Simulator
        </h2>
        <p className="text-sm text-slate-300 leading-relaxed">
          An interactive laboratory workspace for digital electronics, logic circuit design, and sequential systems.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-5 bg-slate-900/90 rounded-2xl border border-slate-800 space-y-2">
          <span className="text-xs font-mono font-bold text-cyan-400">Combinational Logic</span>
          <h3 className="text-base font-bold text-white">Boolean & K-Maps</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Boolean algebra, canonical SOP/POS expressions, standard logic gates, and 2/3/4-variable K-Map optimization with Don’t Care analysis.
          </p>
        </div>

        <div className="p-5 bg-slate-900/90 rounded-2xl border border-slate-800 space-y-2">
          <span className="text-xs font-mono font-bold text-cyan-400">Arithmetic & Sequential</span>
          <h3 className="text-base font-bold text-white">Adders, Converters & Flip-Flops</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Half/Full Adders & Subtractors, IC 7483 4-bit BCD Adder with 0110 correction, Binary/Gray and BCD/Excess-3 converters, and SR/JK/D/T flip-flops.
          </p>
        </div>

        <div className="p-5 bg-slate-900/90 rounded-2xl border border-slate-800 space-y-2">
          <span className="text-xs font-mono font-bold text-cyan-400">Advanced Sequential</span>
          <h3 className="text-base font-bold text-white">Registers & State Machines</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            SISO, SIPO, PISO, PIPO shift registers, Synchronous/Ripple/Ring/Johnson counters, and Moore/Mealy sequence detector FSMs with ASM chart formulation.
          </p>
        </div>
      </div>

      <div className="bg-slate-900/90 p-6 rounded-2xl border border-slate-800 space-y-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          Engineering Architecture & Calculation Validity
        </h3>
        <p className="text-xs text-slate-300 leading-relaxed">
          All logic calculations are performed programmatically using modular TypeScript logic engines in <code className="text-cyan-400 bg-slate-950 px-1 py-0.5 rounded">src/engine/</code>. No hardcoded or mock outputs are used. The platform runs automated unit tests covering Boolean evaluation, K-map minimization, BCD addition with carry/correction, Gray code conversions, register clocking, and FSM transition tables.
        </p>
      </div>
    </div>
  );
};
