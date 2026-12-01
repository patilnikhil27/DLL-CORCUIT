import React from 'react';

interface BinaryDisplayProps {
  label: string;
  bits: number[] | string;
  decimal?: number;
  highlightIndex?: number;
  subtext?: string;
}

export const BinaryDisplay: React.FC<BinaryDisplayProps> = ({
  label,
  bits,
  decimal,
  highlightIndex,
  subtext,
}) => {
  const bitArray = typeof bits === 'string' ? bits.split('') : bits;

  return (
    <div className="flex flex-col items-center justify-center p-3 bg-slate-900/90 rounded-xl border border-slate-700/80 shadow-md">
      <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
        {label}
      </span>
      <div className="flex items-center gap-1.5 bg-slate-950 px-3 py-2 rounded-lg border border-slate-800">
        {bitArray.map((bit, idx) => {
          const isHigh = bit === '1' || bit === 1;
          const isHighlighted = highlightIndex === idx;
          return (
            <div
              key={idx}
              className={`w-7 h-9 flex items-center justify-center font-mono text-base font-bold rounded ${
                isHighlighted
                  ? 'ring-2 ring-cyan-400'
                  : ''
              } ${
                isHigh
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 shadow-[0_0_10px_rgba(6,182,212,0.2)]'
                  : 'bg-slate-800/80 text-slate-400 border border-slate-700'
              }`}
            >
              {bit}
            </div>
          );
        })}
      </div>
      {decimal !== undefined && (
        <span className="text-xs font-mono text-slate-400 mt-1.5">
          Decimal: <span className="text-cyan-400 font-bold">{decimal}₁₀</span>
        </span>
      )}
      {subtext && <span className="text-[11px] text-slate-500 mt-1">{subtext}</span>}
    </div>
  );
};
