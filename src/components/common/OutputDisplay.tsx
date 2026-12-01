import React from 'react';

interface OutputDisplayProps {
  label: string;
  value: number | string;
  isHigh?: boolean;
  sublabel?: string;
  color?: 'cyan' | 'emerald' | 'amber' | 'rose' | 'purple';
}

export const OutputDisplay: React.FC<OutputDisplayProps> = ({
  label,
  value,
  isHigh = false,
  sublabel,
  color = 'cyan',
}) => {
  const colorMap = {
    cyan: isHigh
      ? 'border-cyan-500 bg-cyan-950/40 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.25)]'
      : 'border-slate-700 bg-slate-900/60 text-slate-400',
    emerald: isHigh
      ? 'border-emerald-500 bg-emerald-950/40 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.25)]'
      : 'border-slate-700 bg-slate-900/60 text-slate-400',
    amber: isHigh
      ? 'border-amber-500 bg-amber-950/40 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.25)]'
      : 'border-slate-700 bg-slate-900/60 text-slate-400',
    rose: isHigh
      ? 'border-rose-500 bg-rose-950/40 text-rose-300 shadow-[0_0_15px_rgba(244,63,94,0.25)]'
      : 'border-slate-700 bg-slate-900/60 text-slate-400',
    purple: isHigh
      ? 'border-purple-500 bg-purple-950/40 text-purple-300 shadow-[0_0_15px_rgba(168,85,247,0.25)]'
      : 'border-slate-700 bg-slate-900/60 text-slate-400',
  };

  return (
    <div
      className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all duration-300 ${colorMap[color]}`}
    >
      <span className="text-xs font-semibold uppercase tracking-wider opacity-80 mb-1">
        {label}
      </span>
      <div className="text-2xl font-mono font-black">{value}</div>
      {sublabel && <span className="text-[11px] opacity-70 mt-1">{sublabel}</span>}
    </div>
  );
};
