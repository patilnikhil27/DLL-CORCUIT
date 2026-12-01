import React from 'react';
import type { LogicGateType } from '../../engine/booleanEngine';

interface CircuitDiagramProps {
  type: LogicGateType | 'HALF_ADDER' | 'FULL_ADDER' | 'HALF_SUBTRACTOR' | 'FULL_SUBTRACTOR' | 'IC7483' | 'FLIP_FLOP';
  inputs: Record<string, number>;
  outputs: Record<string, number>;
  title?: string;
}

export const CircuitDiagram: React.FC<CircuitDiagramProps> = ({
  type,
  inputs,
  outputs,
  title,
}) => {
  const getGateSVG = () => {
    const a = inputs.A ?? inputs.a ?? 0;
    const b = inputs.B ?? inputs.b ?? 0;
    const y = outputs.Y ?? outputs.y ?? outputs.out ?? 0;

    const wireColor = (val: number) => (val === 1 ? '#38bdf8' : '#64748b');

    switch (type) {
      case 'AND':
        return (
          <svg viewBox="0 0 240 120" className="w-full h-32 max-w-xs">
            {/* Input wires */}
            <line x1="20" y1="40" x2="80" y2="40" stroke={wireColor(a)} strokeWidth="4" />
            <line x1="20" y1="80" x2="80" y2="80" stroke={wireColor(b)} strokeWidth="4" />
            <text x="10" y="44" fill="#94a3b8" fontSize="12" fontWeight="bold">A={a}</text>
            <text x="10" y="84" fill="#94a3b8" fontSize="12" fontWeight="bold">B={b}</text>

            {/* AND Gate shape */}
            <path
              d="M 80 25 L 120 25 A 35 35 0 0 1 120 95 L 80 95 Z"
              fill="#1e293b"
              stroke="#38bdf8"
              strokeWidth="3"
            />
            {/* Output wire */}
            <line x1="155" y1="60" x2="200" y2="60" stroke={wireColor(y)} strokeWidth="4" />
            <text x="205" y="64" fill="#38bdf8" fontSize="13" fontWeight="bold">Y={y}</text>
          </svg>
        );

      case 'OR':
        return (
          <svg viewBox="0 0 240 120" className="w-full h-32 max-w-xs">
            <line x1="20" y1="40" x2="85" y2="40" stroke={wireColor(a)} strokeWidth="4" />
            <line x1="20" y1="80" x2="85" y2="80" stroke={wireColor(b)} strokeWidth="4" />
            <text x="10" y="44" fill="#94a3b8" fontSize="12" fontWeight="bold">A={a}</text>
            <text x="10" y="84" fill="#94a3b8" fontSize="12" fontWeight="bold">B={b}</text>

            <path
              d="M 75 25 C 95 45, 95 75, 75 95 C 120 95, 150 75, 160 60 C 150 45, 120 25, 75 25 Z"
              fill="#1e293b"
              stroke="#38bdf8"
              strokeWidth="3"
            />
            <line x1="160" y1="60" x2="200" y2="60" stroke={wireColor(y)} strokeWidth="4" />
            <text x="205" y="64" fill="#38bdf8" fontSize="13" fontWeight="bold">Y={y}</text>
          </svg>
        );

      case 'NOT':
        return (
          <svg viewBox="0 0 240 120" className="w-full h-32 max-w-xs">
            <line x1="30" y1="60" x2="80" y2="60" stroke={wireColor(a)} strokeWidth="4" />
            <text x="10" y="64" fill="#94a3b8" fontSize="12" fontWeight="bold">A={a}</text>

            <polygon points="80,30 140,60 80,90" fill="#1e293b" stroke="#38bdf8" strokeWidth="3" />
            <circle cx="146" cy="60" r="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />

            <line x1="152" y1="60" x2="200" y2="60" stroke={wireColor(y)} strokeWidth="4" />
            <text x="205" y="64" fill="#38bdf8" fontSize="13" fontWeight="bold">Y={y}</text>
          </svg>
        );

      case 'NAND':
        return (
          <svg viewBox="0 0 240 120" className="w-full h-32 max-w-xs">
            <line x1="20" y1="40" x2="80" y2="40" stroke={wireColor(a)} strokeWidth="4" />
            <line x1="20" y1="80" x2="80" y2="80" stroke={wireColor(b)} strokeWidth="4" />
            <text x="10" y="44" fill="#94a3b8" fontSize="12" fontWeight="bold">A={a}</text>
            <text x="10" y="84" fill="#94a3b8" fontSize="12" fontWeight="bold">B={b}</text>

            <path
              d="M 80 25 L 120 25 A 35 35 0 0 1 120 95 L 80 95 Z"
              fill="#1e293b"
              stroke="#38bdf8"
              strokeWidth="3"
            />
            <circle cx="161" cy="60" r="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />

            <line x1="167" y1="60" x2="200" y2="60" stroke={wireColor(y)} strokeWidth="4" />
            <text x="205" y="64" fill="#38bdf8" fontSize="13" fontWeight="bold">Y={y}</text>
          </svg>
        );

      case 'NOR':
        return (
          <svg viewBox="0 0 240 120" className="w-full h-32 max-w-xs">
            <line x1="20" y1="40" x2="85" y2="40" stroke={wireColor(a)} strokeWidth="4" />
            <line x1="20" y1="80" x2="85" y2="80" stroke={wireColor(b)} strokeWidth="4" />
            <text x="10" y="44" fill="#94a3b8" fontSize="12" fontWeight="bold">A={a}</text>
            <text x="10" y="84" fill="#94a3b8" fontSize="12" fontWeight="bold">B={b}</text>

            <path
              d="M 75 25 C 95 45, 95 75, 75 95 C 120 95, 150 75, 160 60 C 150 45, 120 25, 75 25 Z"
              fill="#1e293b"
              stroke="#38bdf8"
              strokeWidth="3"
            />
            <circle cx="166" cy="60" r="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />

            <line x1="172" y1="60" x2="205" y2="60" stroke={wireColor(y)} strokeWidth="4" />
            <text x="210" y="64" fill="#38bdf8" fontSize="13" fontWeight="bold">Y={y}</text>
          </svg>
        );

      case 'XOR':
        return (
          <svg viewBox="0 0 240 120" className="w-full h-32 max-w-xs">
            <line x1="15" y1="40" x2="72" y2="40" stroke={wireColor(a)} strokeWidth="4" />
            <line x1="15" y1="80" x2="72" y2="80" stroke={wireColor(b)} strokeWidth="4" />
            <text x="5" y="44" fill="#94a3b8" fontSize="12" fontWeight="bold">A={a}</text>
            <text x="5" y="84" fill="#94a3b8" fontSize="12" fontWeight="bold">B={b}</text>

            {/* Extra arc for XOR */}
            <path d="M 68 25 C 88 45, 88 75, 68 95" fill="none" stroke="#38bdf8" strokeWidth="3" />

            <path
              d="M 78 25 C 98 45, 98 75, 78 95 C 123 95, 153 75, 163 60 C 153 45, 123 25, 78 25 Z"
              fill="#1e293b"
              stroke="#38bdf8"
              strokeWidth="3"
            />
            <line x1="163" y1="60" x2="200" y2="60" stroke={wireColor(y)} strokeWidth="4" />
            <text x="205" y="64" fill="#38bdf8" fontSize="13" fontWeight="bold">Y={y}</text>
          </svg>
        );

      case 'XNOR':
        return (
          <svg viewBox="0 0 240 120" className="w-full h-32 max-w-xs">
            <line x1="15" y1="40" x2="72" y2="40" stroke={wireColor(a)} strokeWidth="4" />
            <line x1="15" y1="80" x2="72" y2="80" stroke={wireColor(b)} strokeWidth="4" />
            <text x="5" y="44" fill="#94a3b8" fontSize="12" fontWeight="bold">A={a}</text>
            <text x="5" y="84" fill="#94a3b8" fontSize="12" fontWeight="bold">B={b}</text>

            <path d="M 68 25 C 88 45, 88 75, 68 95" fill="none" stroke="#38bdf8" strokeWidth="3" />
            <path
              d="M 78 25 C 98 45, 98 75, 78 95 C 123 95, 153 75, 163 60 C 153 45, 123 25, 78 25 Z"
              fill="#1e293b"
              stroke="#38bdf8"
              strokeWidth="3"
            />
            <circle cx="169" cy="60" r="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />

            <line x1="175" y1="60" x2="205" y2="60" stroke={wireColor(y)} strokeWidth="4" />
            <text x="210" y="64" fill="#38bdf8" fontSize="13" fontWeight="bold">Y={y}</text>
          </svg>
        );

      case 'HALF_ADDER':
        return (
          <svg viewBox="0 0 300 140" className="w-full h-36 max-w-md">
            <rect x="70" y="20" width="160" height="100" rx="8" fill="#1e293b" stroke="#38bdf8" strokeWidth="2.5" />
            <text x="110" y="65" fill="#38bdf8" fontSize="14" fontWeight="bold">HALF ADDER</text>
            <text x="120" y="85" fill="#94a3b8" fontSize="10">XOR + AND</text>

            <line x1="20" y1="45" x2="70" y2="45" stroke={wireColor(inputs.A ?? 0)} strokeWidth="3" />
            <text x="10" y="48" fill="#94a3b8" fontSize="12">A={inputs.A}</text>

            <line x1="20" y1="95" x2="70" y2="95" stroke={wireColor(inputs.B ?? 0)} strokeWidth="3" />
            <text x="10" y="98" fill="#94a3b8" fontSize="12">B={inputs.B}</text>

            <line x1="230" y1="45" x2="270" y2="45" stroke={wireColor(outputs.Sum ?? 0)} strokeWidth="3" />
            <text x="275" y="48" fill="#38bdf8" fontSize="12" fontWeight="bold">Sum={outputs.Sum}</text>

            <line x1="230" y1="95" x2="270" y2="95" stroke={wireColor(outputs.Carry ?? 0)} strokeWidth="3" />
            <text x="275" y="98" fill="#38bdf8" fontSize="12" fontWeight="bold">Carry={outputs.Carry}</text>
          </svg>
        );

      case 'FULL_ADDER':
        return (
          <svg viewBox="0 0 320 160" className="w-full h-40 max-w-md">
            <rect x="80" y="20" width="160" height="120" rx="8" fill="#1e293b" stroke="#38bdf8" strokeWidth="2.5" />
            <text x="120" y="70" fill="#38bdf8" fontSize="14" fontWeight="bold">FULL ADDER</text>
            <text x="110" y="90" fill="#94a3b8" fontSize="10">2x HA + OR gate</text>

            <line x1="20" y1="40" x2="80" y2="40" stroke={wireColor(inputs.A ?? 0)} strokeWidth="3" />
            <text x="10" y="44" fill="#94a3b8" fontSize="12">A={inputs.A}</text>

            <line x1="20" y1="80" x2="80" y2="80" stroke={wireColor(inputs.B ?? 0)} strokeWidth="3" />
            <text x="10" y="84" fill="#94a3b8" fontSize="12">B={inputs.B}</text>

            <line x1="20" y1="120" x2="80" y2="120" stroke={wireColor(inputs.Cin ?? 0)} strokeWidth="3" />
            <text x="5" y="124" fill="#94a3b8" fontSize="11">Cin={inputs.Cin}</text>

            <line x1="240" y1="50" x2="280" y2="50" stroke={wireColor(outputs.Sum ?? 0)} strokeWidth="3" />
            <text x="285" y="54" fill="#38bdf8" fontSize="12" fontWeight="bold">Sum={outputs.Sum}</text>

            <line x1="240" y1="110" x2="280" y2="110" stroke={wireColor(outputs.Cout ?? 0)} strokeWidth="3" />
            <text x="285" y="114" fill="#38bdf8" fontSize="12" fontWeight="bold">Cout={outputs.Cout}</text>
          </svg>
        );

      case 'IC7483':
        return (
          <svg viewBox="0 0 340 180" className="w-full h-44 max-w-lg">
            <rect x="70" y="25" width="200" height="130" rx="8" fill="#1e293b" stroke="#06b6d4" strokeWidth="3" />
            <text x="125" y="55" fill="#38bdf8" fontSize="14" fontWeight="bold">IC 7483</text>
            <text x="95" y="75" fill="#94a3b8" fontSize="11">4-Bit Binary Full Adder</text>
            <text x="100" y="95" fill="#64748b" fontSize="10">+ BCD Correction Logic</text>

            <rect x="95" y="110" width="150" height="30" rx="4" fill="#0f172a" stroke="#475569" />
            <text x="105" y="130" fill="#38bdf8" fontSize="11" fontWeight="bold">Add 0110 if Sum &gt; 9</text>

            <line x1="20" y1="60" x2="70" y2="60" stroke="#38bdf8" strokeWidth="3" />
            <text x="10" y="64" fill="#94a3b8" fontSize="11">A[3:0]</text>

            <line x1="20" y1="110" x2="70" y2="110" stroke="#38bdf8" strokeWidth="3" />
            <text x="10" y="114" fill="#94a3b8" fontSize="11">B[3:0]</text>

            <line x1="270" y1="65" x2="310" y2="65" stroke="#38bdf8" strokeWidth="3" />
            <text x="315" y="69" fill="#38bdf8" fontSize="11" fontWeight="bold">S[3:0]</text>

            <line x1="270" y1="120" x2="310" y2="120" stroke="#38bdf8" strokeWidth="3" />
            <text x="315" y="124" fill="#38bdf8" fontSize="11" fontWeight="bold">Cout</text>
          </svg>
        );

      default:
        return (
          <div className="p-4 text-center text-slate-400 font-mono text-xs">
            Interactive Logic Circuit Active
          </div>
        );
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-4 bg-slate-900/90 rounded-xl border border-slate-700/80 shadow-md w-full">
      {title && (
        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 self-start">
          {title}
        </span>
      )}
      <div className="flex items-center justify-center w-full py-2">
        {getGateSVG()}
      </div>
    </div>
  );
};
