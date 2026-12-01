import React from 'react';

interface InputSwitchProps {
  label: string;
  value: number;
  onChange: (val: number) => void;
  disabled?: boolean;
}

export const InputSwitch: React.FC<InputSwitchProps> = ({
  label,
  value,
  onChange,
  disabled = false,
}) => {
  const isHigh = value === 1;

  return (
    <div className="flex flex-col items-center justify-center p-3 bg-slate-800/80 rounded-xl border border-slate-700 shadow-md">
      <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
        {label}
      </span>
      <button
        type="button"
        disabled={disabled}
        onClick={() => onChange(isHigh ? 0 : 1)}
        className={`w-16 h-8 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-200 ease-in-out ${
          isHigh ? 'bg-cyan-500 shadow-lg shadow-cyan-500/30' : 'bg-slate-700'
        } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        <div
          className={`bg-white w-6 h-6 rounded-full shadow-md transform transition-transform duration-200 ease-in-out flex items-center justify-center text-[10px] font-bold text-slate-900 ${
            isHigh ? 'translate-x-8' : 'translate-x-0'
          }`}
        >
          {value}
        </div>
      </button>
      <div className="mt-2 flex items-center gap-1.5">
        <span
          className={`w-2 h-2 rounded-full ${
            isHigh ? 'bg-cyan-400 shadow-[0_0_8px_#38bdf8]' : 'bg-slate-600'
          }`}
        />
        <span className={`text-xs font-mono font-bold ${isHigh ? 'text-cyan-400' : 'text-slate-500'}`}>
          {isHigh ? 'HIGH (1)' : 'LOW (0)'}
        </span>
      </div>
    </div>
  );
};
