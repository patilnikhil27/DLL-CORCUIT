import React from 'react';
import { RotateCcw } from 'lucide-react';

interface ResetButtonProps {
  onReset: () => void;
  label?: string;
}

export const ResetButton: React.FC<ResetButtonProps> = ({
  onReset,
  label = 'Reset Inputs',
}) => {
  return (
    <button
      type="button"
      onClick={onReset}
      className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors shadow-sm cursor-pointer"
    >
      <RotateCcw className="w-3.5 h-3.5" />
      {label}
    </button>
  );
};
