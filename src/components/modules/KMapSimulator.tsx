import React, { useState } from 'react';
import type { KMapVariableCount } from '../../engine/booleanEngine';
import {
  solveKMap,
  GRAY_CODE_2,
  GRAY_CODE_4,
  getMintermIndex,
} from '../../engine/booleanEngine';
import { ResetButton } from '../common/ResetButton';
import { Grid, Sparkles, BookOpen, Layers } from 'lucide-react';

export const KMapSimulator: React.FC = () => {
  const [varCount, setVarCount] = useState<KMapVariableCount>(3);
  const [form, setForm] = useState<'SOP' | 'POS'>('SOP');
  const [minterms, setMinterms] = useState<Set<number>>(new Set([0, 1, 2, 5]));
  const [dontCares, setDontCares] = useState<Set<number>>(new Set([3]));

  const toggleCell = (idx: number) => {
    const isMinterm = minterms.has(idx);
    const isDC = dontCares.has(idx);

    const nextMinterms = new Set(minterms);
    const nextDCs = new Set(dontCares);

    if (!isMinterm && !isDC) {
      // 0 -> 1 (Minterm)
      nextMinterms.add(idx);
    } else if (isMinterm) {
      // 1 -> X (Don't Care)
      nextMinterms.delete(idx);
      nextDCs.add(idx);
    } else {
      // X -> 0 (Clear)
      nextDCs.delete(idx);
    }

    setMinterms(nextMinterms);
    setDontCares(nextDCs);
  };

  const handleReset = () => {
    setMinterms(new Set());
    setDontCares(new Set());
  };

  const solution = solveKMap(varCount, minterms, dontCares, form);

  // Rows and Cols labels based on variable count
  const rowsLabels = varCount === 2 ? GRAY_CODE_2 : varCount === 3 ? GRAY_CODE_2 : GRAY_CODE_4;
  const colsLabels = varCount === 2 ? GRAY_CODE_2 : GRAY_CODE_4;

  const rowVarName = varCount === 2 ? 'A' : varCount === 3 ? 'A' : 'AB';
  const colVarName = varCount === 2 ? 'B' : varCount === 3 ? 'BC' : 'CD';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/90 p-5 rounded-2xl border border-slate-800 shadow-lg">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <span className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              02
            </span>
            K-Map & Boolean Simplification
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            2, 3 & 4 Variable Karnaugh Maps, SOP/POS optimization, Don't Cares, and automatic grouping.
          </p>
        </div>

        {/* Controls: Var count & Form toggle */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Var Count */}
          <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
            {([2, 3, 4] as KMapVariableCount[]).map((v) => (
              <button
                key={v}
                onClick={() => {
                  setVarCount(v);
                  handleReset();
                }}
                className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                  varCount === v
                    ? 'bg-cyan-500 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {v} Variables
              </button>
            ))}
          </div>

          {/* SOP / POS Toggle */}
          <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
            {(['SOP', 'POS'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setForm(f)}
                className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                  form === f
                    ? 'bg-purple-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {f} Form
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Interactive K-Map Grid (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 shadow-md space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
                  <Grid className="w-4 h-4 text-cyan-400" />
                  Interactive {varCount}-Variable K-Map Grid
                </h3>
                <p className="text-xs text-slate-400">
                  Click any cell to cycle states: <span className="text-slate-500">0</span> → <span className="text-cyan-400 font-bold">1</span> → <span className="text-amber-400 font-bold">X (Don't Care)</span> → 0
                </p>
              </div>
              <ResetButton onReset={handleReset} label="Clear Cells" />
            </div>

            {/* K-Map Rendered Table */}
            <div className="overflow-x-auto p-4 bg-slate-950/70 rounded-xl border border-slate-800 flex justify-center">
              <table className="border-collapse text-center">
                <thead>
                  <tr>
                    <th className="p-3 text-xs font-mono text-cyan-400 border-b border-r border-slate-800">
                      {rowVarName} \ {colVarName}
                    </th>
                    {colsLabels.map((cLabel, cIdx) => (
                      <th
                        key={cIdx}
                        className="p-3 text-xs font-mono text-slate-400 border-b border-slate-800"
                      >
                        {cLabel}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rowsLabels.map((rLabel, rIdx) => (
                    <tr key={rIdx}>
                      <th className="p-3 text-xs font-mono text-slate-400 border-r border-slate-800">
                        {rLabel}
                      </th>
                      {colsLabels.map((_, cIdx) => {
                        const minterm = getMintermIndex(varCount, rIdx, cIdx);
                        const isMinterm = minterms.has(minterm);
                        const isDC = dontCares.has(minterm);

                        // Find if belongs to any solution group
                        const matchedGroup = solution.groups.find((g) =>
                          g.cells.includes(minterm)
                        );

                        return (
                          <td key={cIdx} className="p-1.5">
                            <button
                              type="button"
                              onClick={() => toggleCell(minterm)}
                              className={`w-16 h-16 sm:w-20 sm:h-20 rounded-xl border-2 flex flex-col items-center justify-center transition-all duration-150 cursor-pointer relative group ${
                                isMinterm
                                  ? matchedGroup
                                    ? matchedGroup.colorClass
                                    : 'border-cyan-500 bg-cyan-500/20 text-cyan-300'
                                  : isDC
                                  ? 'border-amber-500/60 bg-amber-500/10 text-amber-400'
                                  : 'border-slate-800 bg-slate-900/60 text-slate-600 hover:border-slate-700'
                              }`}
                            >
                              <span className="absolute top-1 left-1.5 text-[10px] font-mono text-slate-500 group-hover:text-slate-300">
                                m{minterm}
                              </span>
                              <span className="text-xl sm:text-2xl font-mono font-black">
                                {isMinterm ? '1' : isDC ? 'X' : '0'}
                              </span>
                            </button>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Minimized Output Formula Card */}
            <div className="p-4 bg-cyan-950/20 border border-cyan-500/30 rounded-xl space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-wider text-cyan-400 font-bold flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" /> Minimized {form} Boolean Expression
                </span>
                <span className="text-xs font-mono text-slate-400">
                  {solution.groups.length} Group(s)
                </span>
              </div>
              <div className="text-lg sm:text-2xl font-mono font-black text-cyan-200">
                Y = {solution.expression}
              </div>
            </div>
          </div>

          {/* Implicant Groups List */}
          <div className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 shadow-md space-y-3">
            <h4 className="text-sm font-bold text-slate-200 flex items-center gap-2">
              <Layers className="w-4 h-4 text-purple-400" />
              Identified Implicant Groups
            </h4>
            {solution.groups.length === 0 ? (
              <p className="text-xs text-slate-500">
                No active terms specified. Select minterm cells (1) on the grid above.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {solution.groups.map((group, idx) => (
                  <div
                    key={idx}
                    className={`p-3 rounded-xl border ${group.colorClass} space-y-1`}
                  >
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span>Group {idx + 1} (Size {group.cells.length})</span>
                      <span className="font-mono text-sm">{group.term}</span>
                    </div>
                    <div className="text-[11px] font-mono opacity-80">
                      Minterms: [{group.cells.join(', ')}]
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right: Step-by-Step Simplification & Details (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 shadow-md space-y-4">
            <h4 className="text-sm font-bold text-slate-200 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-cyan-400" />
              Step-by-Step Simplification
            </h4>
            <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800 text-xs font-mono space-y-2 text-slate-300 max-h-[460px] overflow-y-auto">
              {solution.steps.map((st, i) => (
                <div key={i} className="leading-relaxed">
                  {st}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 shadow-md space-y-3 text-xs text-slate-300">
            <h4 className="font-bold text-slate-200">K-Map Minimization Rules</h4>
            <ul className="list-disc pl-4 space-y-1.5 text-slate-400">
              <li>Groups must contain 2ⁿ cells (1, 2, 4, 8, 16).</li>
              <li>Groups can wrap around outer edges and corners (Gray-code adjacency).</li>
              <li>Don't Care conditions ('X') can be included in groups to enlarge them, but need not be covered alone.</li>
              <li>SOP groups 1s to form product terms; POS groups 0s to form sum terms.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
