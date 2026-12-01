import React, { useState } from 'react';
import { calculateBCDAdder } from '../../engine/arithmeticEngine';
import { BinaryDisplay } from '../common/BinaryDisplay';
import { OutputDisplay } from '../common/OutputDisplay';
import { CircuitDiagram } from '../common/CircuitDiagram';
import { ResetButton } from '../common/ResetButton';
import { BookOpen, Cpu, AlertTriangle, CheckCircle2 } from 'lucide-react';

export const BCDAdderSimulator: React.FC = () => {
  const [digit1, setDigit1] = useState<number>(7);
  const [digit2, setDigit2] = useState<number>(8);
  const [cin, setCin] = useState<number>(0);

  const result = calculateBCDAdder(digit1, digit2, cin);

  const handlePreset = (d1: number, d2: number) => {
    setDigit1(d1);
    setDigit2(d2);
    setCin(0);
  };

  const handleReset = () => {
    setDigit1(0);
    setDigit2(0);
    setCin(0);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/90 p-5 rounded-2xl border border-slate-800 shadow-lg">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <span className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              04
            </span>
            BCD Adder Using IC 7483 Simulator
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            4-Bit Binary Addition with IC 7483, invalid BCD detection (Sum &gt; 9), and automatic 0110₂ (6₁₀) correction.
          </p>
        </div>

        {/* Quick Test Presets */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400 font-semibold hidden sm:inline">Presets:</span>
          <button
            onClick={() => handlePreset(7, 8)}
            className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-cyan-300 rounded-lg text-xs font-mono font-bold border border-slate-700"
          >
            7 + 8 = 15
          </button>
          <button
            onClick={() => handlePreset(9, 9)}
            className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-cyan-300 rounded-lg text-xs font-mono font-bold border border-slate-700"
          >
            9 + 9 = 18
          </button>
          <button
            onClick={() => handlePreset(5, 3)}
            className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-cyan-300 rounded-lg text-xs font-mono font-bold border border-slate-700"
          >
            5 + 3 = 8
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Inputs and Stages (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 shadow-md space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
                <Cpu className="w-4 h-4 text-cyan-400" />
                Decimal & BCD Input Stage
              </h3>
              <ResetButton onReset={handleReset} />
            </div>

            {/* Decimal Sliders / Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-950/60 p-4 rounded-xl border border-slate-800">
              {/* Digit 1 */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-300">Digit 1 (A):</span>
                  <span className="text-lg font-mono font-bold text-cyan-400">{digit1}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="9"
                  value={digit1}
                  onChange={(e) => setDigit1(Number(e.target.value))}
                  className="w-full accent-cyan-500 cursor-pointer"
                />
                <BinaryDisplay label="BCD Input A" bits={result.bin1} />
              </div>

              {/* Digit 2 */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-300">Digit 2 (B):</span>
                  <span className="text-lg font-mono font-bold text-cyan-400">{digit2}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="9"
                  value={digit2}
                  onChange={(e) => setDigit2(Number(e.target.value))}
                  className="w-full accent-cyan-500 cursor-pointer"
                />
                <BinaryDisplay label="BCD Input B" bits={result.bin2} />
              </div>
            </div>

            {/* Stage 1: IC 7483 Binary Addition result */}
            <div className="p-4 bg-slate-950/60 rounded-xl border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Stage 1: IC 7483 Raw Binary Sum
                </span>
                <span className="text-xs font-mono text-cyan-400">
                  {result.bin1} + {result.bin2} = {result.binarySumStr}₂ ({result.binarySum}₁₀)
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <OutputDisplay
                  label="Binary Sum"
                  value={result.binarySumStr}
                  sublabel={`${result.binarySum} Decimal`}
                />
                <OutputDisplay
                  label="Carry K (Cout)"
                  value={result.binarySum >= 16 ? 1 : 0}
                  isHigh={result.binarySum >= 16}
                  color="amber"
                />
                <OutputDisplay
                  label="Correction Term"
                  value={result.correctionTerm}
                  sublabel={result.needsCorrection ? 'Add 6 (0110)' : 'No addition'}
                  color={result.needsCorrection ? 'rose' : 'emerald'}
                />
              </div>
            </div>

            {/* Circuit Block Diagram */}
            <CircuitDiagram
              type="IC7483"
              inputs={{ A: digit1, B: digit2 }}
              outputs={{ Sum: result.decimalResult, Cout: result.carryOut }}
              title="IC 7483 Architecture & Correction Block"
            />
          </div>
        </div>

        {/* Right Output & Calculation Steps (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Correction Status Badge */}
          <div
            className={`p-4 rounded-2xl border flex items-center gap-3 ${
              result.needsCorrection
                ? 'bg-rose-950/30 border-rose-500/40 text-rose-300'
                : 'bg-emerald-950/30 border-emerald-500/40 text-emerald-300'
            }`}
          >
            {result.needsCorrection ? (
              <AlertTriangle className="w-6 h-6 shrink-0 text-rose-400" />
            ) : (
              <CheckCircle2 className="w-6 h-6 shrink-0 text-emerald-400" />
            )}
            <div className="text-xs">
              <div className="font-bold text-sm">
                {result.needsCorrection
                  ? 'Correction Triggered (Sum > 9)'
                  : 'Valid BCD State (No Correction)'}
              </div>
              <div className="opacity-80 mt-0.5">
                {result.needsCorrection
                  ? 'Condition: K + S₃·S₂ + S₃·S₁ = 1. Added 0110₂ to normalize BCD.'
                  : 'Condition: Sum ≤ 9. Raw 4-bit output is directly valid BCD.'}
              </div>
            </div>
          </div>

          {/* Final Corrected BCD Result */}
          <div className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 shadow-md space-y-4">
            <h4 className="text-sm font-bold text-slate-200">Final Valid BCD Output</h4>
            <div className="grid grid-cols-2 gap-3">
              <BinaryDisplay
                label="Tens Digit (Carry)"
                bits={result.finalBCDHigh}
                decimal={result.carryOut}
              />
              <BinaryDisplay
                label="Units Digit"
                bits={result.finalBCDLow}
                decimal={result.decimalResult % 10}
              />
            </div>
            <div className="p-3 bg-cyan-950/30 border border-cyan-500/30 rounded-xl text-center">
              <span className="text-xs text-slate-400 font-semibold block">Decimal Total:</span>
              <span className="text-3xl font-mono font-black text-cyan-300">
                {digit1} + {digit2} = {result.decimalResult}
              </span>
            </div>
          </div>

          {/* Step-by-Step Breakdown */}
          <div className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 shadow-md space-y-3">
            <h4 className="text-sm font-bold text-slate-200 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-cyan-400" />
              Step-by-Step IC 7483 Calculation
            </h4>
            <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800 text-xs font-mono space-y-1.5 text-slate-300 max-h-[300px] overflow-y-auto">
              {result.steps.map((st, i) => (
                <div key={i}>{st}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
