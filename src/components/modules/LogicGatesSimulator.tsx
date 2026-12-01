import React, { useState } from 'react';
import type { LogicGateType } from '../../engine/booleanEngine';
import {
  GATES_INFO,
  calculateGate,
  generateGateTruthTable,
} from '../../engine/booleanEngine';
import { InputSwitch } from '../common/InputSwitch';
import { OutputDisplay } from '../common/OutputDisplay';
import { TruthTable } from '../common/TruthTable';
import { CircuitDiagram } from '../common/CircuitDiagram';
import { ResetButton } from '../common/ResetButton';
import { Info, BookOpen } from 'lucide-react';

export const LogicGatesSimulator: React.FC = () => {
  const [selectedGate, setSelectedGate] = useState<LogicGateType>('AND');
  const [inputA, setInputA] = useState<number>(0);
  const [inputB, setInputB] = useState<number>(0);

  const gateInfo = GATES_INFO[selectedGate];
  const inputs = gateInfo.inputsCount === 1 ? [inputA] : [inputA, inputB];
  const output = calculateGate(selectedGate, inputs);

  const truthTableData = generateGateTruthTable(selectedGate);
  const truthTableRows = truthTableData.map((row) => ({
    A: row.inputs[0],
    ...(gateInfo.inputsCount > 1 ? { B: row.inputs[1] } : {}),
    Y: row.output,
  }));

  const truthTableCols = [
    { key: 'A', label: 'Input A' },
    ...(gateInfo.inputsCount > 1 ? [{ key: 'B', label: 'Input B' }] : []),
    { key: 'Y', label: 'Output Y', isOutput: true },
  ];

  const handleReset = () => {
    setInputA(0);
    setInputB(0);
  };

  return (
    <div className="space-y-6">
      {/* Header and Gate Selector Tabs */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/90 p-5 rounded-2xl border border-slate-800 shadow-lg">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <span className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              01
            </span>
            Logic Gates Simulator
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Fundamental Boolean logic operations, mathematical truth tables & live circuit simulation.
          </p>
        </div>

        {/* Gate Selectors */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-950/80 rounded-xl border border-slate-800">
          {(Object.keys(GATES_INFO) as LogicGateType[]).map((gate) => (
            <button
              key={gate}
              onClick={() => {
                setSelectedGate(gate);
                handleReset();
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                selectedGate === gate
                  ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              {gate}
            </button>
          ))}
        </div>
      </div>

      {/* Main Interactive Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Interactive & Circuit Simulation (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 shadow-md space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-200">{gateInfo.name}</h3>
                <span className="text-xs font-mono text-cyan-400">{gateInfo.expression}</span>
              </div>
              <ResetButton onReset={handleReset} />
            </div>

            {/* Interactive Switches & Live Output */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center bg-slate-950/60 p-4 rounded-xl border border-slate-800">
              <InputSwitch label="Input A" value={inputA} onChange={setInputA} />
              {gateInfo.inputsCount > 1 ? (
                <InputSwitch label="Input B" value={inputB} onChange={setInputB} />
              ) : (
                <div className="p-3 bg-slate-800/30 rounded-xl border border-slate-800 text-center text-xs text-slate-500">
                  Single-Input Gate
                </div>
              )}
              <OutputDisplay
                label="Output Y"
                value={output}
                isHigh={output === 1}
                sublabel={output === 1 ? 'Logic HIGH' : 'Logic LOW'}
              />
            </div>

            {/* Circuit Diagram */}
            <CircuitDiagram
              type={selectedGate}
              inputs={{ A: inputA, B: inputB }}
              outputs={{ Y: output }}
              title="Real-Time Schematic Diagram"
            />
          </div>

          {/* Step-by-Step Logic Analysis */}
          <div className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 shadow-md">
            <h4 className="text-sm font-bold text-slate-300 flex items-center gap-2 mb-3">
              <BookOpen className="w-4 h-4 text-cyan-400" />
              Step-by-Step Mathematical Explanation
            </h4>
            <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800/80 font-mono text-xs space-y-2 text-slate-300">
              <div>
                <span className="text-slate-500">Inputs:</span> A = {inputA}
                {gateInfo.inputsCount > 1 && `, B = ${inputB}`}
              </div>
              <div>
                <span className="text-slate-500">Boolean Function:</span> {gateInfo.expression}
              </div>
              <div className="text-cyan-300 font-semibold pt-1 border-t border-slate-800">
                Evaluation:{' '}
                {selectedGate === 'AND' && `${inputA} · ${inputB} = ${output} (${output === 1 ? 'Both inputs HIGH' : 'Not all inputs are HIGH'})`}
                {selectedGate === 'OR' && `${inputA} + ${inputB} = ${output} (${output === 1 ? 'At least one input is HIGH' : 'Both inputs are LOW'})`}
                {selectedGate === 'NOT' && `${inputA}' = ${output} (Inverted state)`}
                {selectedGate === 'NAND' && `(${inputA} · ${inputB})' = (${inputA & inputB})' = ${output}`}
                {selectedGate === 'NOR' && `(${inputA} + ${inputB})' = (${inputA | inputB})' = ${output}`}
                {selectedGate === 'XOR' && `${inputA} ⊕ ${inputB} = ${output} (${inputA !== inputB ? 'Inputs differ (Odd parity)' : 'Inputs identical (Even parity)'})`}
                {selectedGate === 'XNOR' && `(${inputA} ⊕ ${inputB})' = ${output} (${inputA === inputB ? 'Inputs identical (Equivalence)' : 'Inputs differ'})`}
              </div>
            </div>
          </div>
        </div>

        {/* Right Info & Truth Table (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Truth Table */}
          <div className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 shadow-md space-y-3">
            <h4 className="text-sm font-bold text-slate-300">Truth Table</h4>
            <TruthTable
              columns={truthTableCols}
              rows={truthTableRows}
              activeInputs={gateInfo.inputsCount === 1 ? { A: inputA } : { A: inputA, B: inputB }}
            />
            <p className="text-[11px] text-slate-400">
              Active operating condition row is automatically highlighted in cyan.
            </p>
          </div>

          {/* Theory Card */}
          <div className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 shadow-md space-y-3">
            <div className="flex items-center gap-2 text-cyan-400 font-bold text-sm">
              <Info className="w-4 h-4" /> Short Theory & Specifications
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              {gateInfo.description}
            </p>
            <div className="text-xs text-slate-400 space-y-1 pt-2 border-t border-slate-800">
              <div><strong className="text-slate-300">Standard Representation:</strong> {gateInfo.symbol}</div>
              <div><strong className="text-slate-300">Algebraic Form:</strong> {gateInfo.expression}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
