import React from 'react';
import { Play, Pause, RotateCcw, ArrowRight } from 'lucide-react';

interface ClockControlProps {
  onPulse: () => void;
  isRunning?: boolean;
  onToggleRunning?: () => void;
  onReset: () => void;
  cycleCount: number;
  frequency?: number;
}

export const ClockControl: React.FC<ClockControlProps> = ({
  onPulse,
  isRunning = false,
  onToggleRunning,
  onReset,
  cycleCount,
}) => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-slate-900/90 rounded-xl border border-slate-700/80 shadow-md">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onPulse}
          disabled={isRunning}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-lg font-semibold text-sm transition-all shadow-md ${
            isRunning
              ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
              : 'bg-cyan-600 hover:bg-cyan-500 text-white shadow-cyan-600/30 active:scale-95'
          }`}
        >
          <ArrowRight className="w-4 h-4" />
          Single Pulse
        </button>

        {onToggleRunning && (
          <button
            type="button"
            onClick={onToggleRunning}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg font-semibold text-sm transition-all shadow-md ${
              isRunning
                ? 'bg-amber-600 hover:bg-amber-500 text-white shadow-amber-600/30'
                : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-600/30'
            }`}
          >
            {isRunning ? (
              <>
                <Pause className="w-4 h-4" /> Pause Auto Clock
              </>
            ) : (
              <>
                <Play className="w-4 h-4" /> Start Auto Clock
              </>
            )}
          </button>
        )}

        <button
          type="button"
          onClick={onReset}
          className="flex items-center gap-1.5 px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-sm font-medium transition-colors border border-slate-700"
        >
          <RotateCcw className="w-4 h-4" /> Reset
        </button>
      </div>

      <div className="flex items-center gap-2 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800 font-mono text-sm">
        <span className="text-slate-400">Clock Cycles:</span>
        <span className="text-cyan-400 font-bold">{cycleCount}</span>
      </div>
    </div>
  );
};
