import React, { useState } from 'react';
import {
  calculateHalfAdder,
  calculateFullAdder,
  calculateHalfSubtractor,
  calculateFullSubtractor,
} from '../../engine/arithmeticEngine';
import { InputSwitch } from '../common/InputSwitch';
import { OutputDisplay } from '../common/OutputDisplay';
import { TruthTable } from '../common/TruthTable';
import { CircuitDiagram } from '../common/CircuitDiagram';
import { ResetButton } from '../common/ResetButton';
import { BookOpen, Cpu } from 'lucide-react';

type ArithmeticCircuit = 'HALF_ADDER' | 'FULL_ADDER' | 'HALF_SUBTRACTOR' | 'FULL_SUBTRACTOR';

export const AdderSubtractorSimulator: React.FC = () => {
  const [selectedCircuit, setSelectedCircuit] = useState<ArithmeticCircuit>('HALF_ADDER');
  const [a, setA] = useState<number>(1);
  const [b, setB] = useState<number>(1);
  const [cinBin, setCinBin] = useState<number>(0);

  const handleReset = () => {
    setA(0);
    setB(0);
    setCinBin(0);
  };

  const isFull = selectedCircuit === 'FULL_ADDER' || selectedCircuit === 'FULL_SUBTRACTOR';
  const isAdder = selectedCircuit === 'HALF_ADDER' || selectedCircuit === 'FULL_ADDER';

  let out1 = 0; // Sum or Diff
  let out2 = 0; // Carry or Borrow
  let steps: string[] = [];

  if (selectedCircuit === 'HALF_ADDER') {
    const res = calculateHalfAdder(a, b);
    out1 = res.sum;
    out2 = res.carry;
    steps = res.intermediateSteps;
  } else if (selectedCircuit === 'FULL_ADDER') {
    const res = calculateFullAdder(a, b, cinBin);
    out1 = res.sum;
    out2 = res.carry;
    steps = res.intermediateSteps;
  } else if (selectedCircuit === 'HALF_SUBTRACTOR') {
    const res = calculateHalfSubtractor(a, b);
    out1 = res.difference;
    out2 = res.borrow;
    steps = res.intermediateSteps;
  } else {
    const res = calculateFullSubtractor(a, b, cinBin);
    out1 = res.difference;
    out2 = res.borrow;
    steps = res.intermediateSteps;
  }

  // Generate Truth Table Rows
  const getTruthTable = () => {
    if (selectedCircuit === 'HALF_ADDER') {
      return {
        columns: [
          { key: 'A', label: 'A' },
          { key: 'B', label: 'B' },
          { key: 'Sum', label: 'Sum (S)', isOutput: true },
          { key: 'Carry', label: 'Carry (C)', isOutput: true },
        ],
        rows: [
          { A: 0, B: 0, Sum: 0, Carry: 0 },
          { A: 0, B: 1, Sum: 1, Carry: 0 },
          { A: 1, B: 0, Sum: 1, Carry: 0 },
          { A: 1, B: 1, Sum: 0, Carry: 1 },
        ],
      };
    }
    if (selectedCircuit === 'FULL_ADDER') {
      return {
        columns: [
          { key: 'A', label: 'A' },
          { key: 'B', label: 'B' },
          { key: 'Cin', label: 'Cin' },
          { key: 'Sum', label: 'Sum (S)', isOutput: true },
          { key: 'Cout', label: 'Cout', isOutput: true },
        ],
        rows: [
          { A: 0, B: 0, Cin: 0, Sum: 0, Cout: 0 },
          { A: 0, B: 0, Cin: 1, Sum: 1, Cout: 0 },
          { A: 0, B: 1, Cin: 0, Sum: 1, Cout: 0 },
          { A: 0, B: 1, Cin: 1, Sum: 0, Cout: 1 },
          { A: 1, B: 0, Cin: 0, Sum: 1, Cout: 0 },
          { A: 1, B: 0, Cin: 1, Sum: 0, Cout: 1 },
          { A: 1, B: 1, Cin: 0, Sum: 0, Cout: 1 },
          { A: 1, B: 1, Cin: 1, Sum: 1, Cout: 1 },
        ],
      };
    }
    if (selectedCircuit === 'HALF_SUBTRACTOR') {
      return {
        columns: [
          { key: 'A', label: 'A' },
          { key: 'B', label: 'B' },
          { key: 'Diff', label: 'Diff (D)', isOutput: true },
          { key: 'Borrow', label: 'Borrow (B)', isOutput: true },
        ],
        rows: [
          { A: 0, B: 0, Diff: 0, Borrow: 0 },
          { A: 0, B: 1, Diff: 1, Borrow: 1 },
          { A: 1, B: 0, Diff: 1, Borrow: 0 },
          { A: 1, B: 1, Diff: 0, Borrow: 0 },
        ],
      };
    }
    return {
      columns: [
        { key: 'A', label: 'A' },
        { key: 'B', label: 'B' },
        { key: 'Bin', label: 'Bin' },
        { key: 'Diff', label: 'Diff (D)', isOutput: true },
        { key: 'Bout', label: 'Bout', isOutput: true },
      ],
      rows: [
        { A: 0, B: 0, Bin: 0, Diff: 0, Bout: 0 },
        { A: 0, B: 0, Bin: 1, Diff: 1, Bout: 1 },
        { A: 0, B: 1, Bin: 0, Diff: 1, Bout: 1 },
        { A: 0, B: 1, Bin: 1, Diff: 0, Bout: 1 },
        { A: 1, B: 0, Bin: 0, Diff: 1, Bout: 0 },
        { A: 1, B: 0, Bin: 1, Diff: 0, Bout: 0 },
        { A: 1, B: 1, Bin: 0, Diff: 0, Bout: 0 },
        { A: 1, B: 1, Bin: 1, Diff: 1, Bout: 1 },
      ],
    };
  };

  const tt = getTruthTable();

  return (
    <div className="space-y-6">
      {/* Header & Tabs */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/90 p-5 rounded-2xl border border-slate-800 shadow-lg">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <span className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              03
            </span>
            Adders & Subtractors Simulator
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Combinational Arithmetic Logic Circuits — Half/Full Adders & Subtractors with live bit arithmetic.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-950/80 rounded-xl border border-slate-800">
          {(
            [
              { id: 'HALF_ADDER', name: 'Half Adder' },
              { id: 'FULL_ADDER', name: 'Full Adder' },
              { id: 'HALF_SUBTRACTOR', name: 'Half Subtractor' },
              { id: 'FULL_SUBTRACTOR', name: 'Full Subtractor' },
            ] as const
          ).map((c) => (
            <button
              key={c.id}
              onClick={() => {
                setSelectedCircuit(c.id);
                handleReset();
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                selectedCircuit === c.id
                  ? 'bg-cyan-500 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Interactive Switches & Diagram (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 shadow-md space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
                <Cpu className="w-4 h-4 text-cyan-400" />
                Live Binary Inputs & Computed Outputs
              </h3>
              <ResetButton onReset={handleReset} />
            </div>

            {/* Input Switches */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-950/60 p-4 rounded-xl border border-slate-800">
              <InputSwitch label="Input A" value={a} onChange={setA} />
              <InputSwitch label="Input B" value={b} onChange={setB} />
              {isFull ? (
                <InputSwitch
                  label={isAdder ? 'Carry In (Cin)' : 'Borrow In (Bin)'}
                  value={cinBin}
                  onChange={setCinBin}
                />
              ) : (
                <div className="p-3 bg-slate-800/30 rounded-xl border border-slate-800 text-center text-xs text-slate-500 flex items-center justify-center">
                  2-Input Circuit
                </div>
              )}

              {/* Output displays */}
              <div className="space-y-2">
                <OutputDisplay
                  label={isAdder ? 'Sum (S)' : 'Diff (D)'}
                  value={out1}
                  isHigh={out1 === 1}
                  color="cyan"
                />
                <OutputDisplay
                  label={isAdder ? 'Carry (Cout)' : 'Borrow (Bout)'}
                  value={out2}
                  isHigh={out2 === 1}
                  color="emerald"
                />
              </div>
            </div>

            {/* Circuit Diagram */}
            <CircuitDiagram
              type={selectedCircuit}
              inputs={{ A: a, B: b, Cin: cinBin, Bin: cinBin }}
              outputs={{
                Sum: out1,
                Diff: out1,
                Carry: out2,
                Cout: out2,
                Borrow: out2,
                Bout: out2,
              }}
              title="Logic Block Representation"
            />
          </div>

          {/* Step-by-Step Explanation */}
          <div className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 shadow-md space-y-3">
            <h4 className="text-sm font-bold text-slate-200 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-cyan-400" />
              Mathematical Derivation & Calculation
            </h4>
            <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800 text-xs font-mono space-y-1.5 text-slate-300">
              {steps.map((st, i) => (
                <div key={i}>{st}</div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Truth Table & Boolean Expressions (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 shadow-md space-y-3">
            <h4 className="text-sm font-bold text-slate-200">Truth Table</h4>
            <TruthTable
              columns={tt.columns}
              rows={tt.rows}
              activeInputs={
                isFull
                  ? { A: a, B: b, Cin: cinBin, Bin: cinBin }
                  : { A: a, B: b }
              }
            />
          </div>

          <div className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 shadow-md space-y-3 text-xs text-slate-300">
            <h4 className="font-bold text-slate-200">Standard Boolean Formulas</h4>
            <div className="space-y-2 font-mono text-cyan-300 bg-slate-950/60 p-3 rounded-xl border border-slate-800">
              {isAdder ? (
                <>
                  <div>Half Adder: S = A ⊕ B, C = A · B</div>
                  <div>Full Adder: S = A ⊕ B ⊕ Cin</div>
                  <div>Cout = AB + Cin(A ⊕ B) = AB + BCin + ACin</div>
                </>
              ) : (
                <>
                  <div>Half Subtractor: D = A ⊕ B, B = A' · B</div>
                  <div>Full Subtractor: D = A ⊕ B ⊕ Bin</div>
                  <div>Bout = A'B + Bin(A ⊕ B)' = A'B + A'Bin + BBin</div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
