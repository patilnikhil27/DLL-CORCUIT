import React, { useState } from 'react';
import type {
  FSMType,
  FSMSimulatorState,
} from '../../engine/stateMachineEngine';
import {
  createInitialFSMState,
  stepFSM,
  MOORE_STATES,
  MEALY_STATES,
  ASM_BLOCKS,
} from '../../engine/stateMachineEngine';
import { InputSwitch } from '../common/InputSwitch';
import { OutputDisplay } from '../common/OutputDisplay';
import { ResetButton } from '../common/ResetButton';
import { ClockControl } from '../common/ClockControl';
import { BookOpen, CheckCircle } from 'lucide-react';

export const FSMSimulator: React.FC = () => {
  const [model, setModel] = useState<FSMType>('MOORE');
  const [inputBit, setInputBit] = useState<number>(1);
  const [state, setState] = useState<FSMSimulatorState>(createInitialFSMState('MOORE'));
  const [activeTab, setActiveTab] = useState<'TRANSITIONS' | 'ASM'>('TRANSITIONS');

  const handlePulse = () => {
    setState((prev) => stepFSM(prev, inputBit));
  };

  const handleReset = () => {
    setState(createInitialFSMState(model));
    setInputBit(1);
  };

  const handleModelChange = (newModel: FSMType) => {
    setModel(newModel);
    setState(createInitialFSMState(newModel));
    setInputBit(1);
  };

  const currentStateDef = (model === 'MOORE' ? MOORE_STATES : MEALY_STATES).find(
    (s) => s.name === state.currentState
  );

  return (
    <div className="space-y-6">
      {/* Header & Model Selector */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/90 p-5 rounded-2xl border border-slate-800 shadow-lg">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <span className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              08
            </span>
            FSM & ASM Sequence Detector Simulator
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Finite State Machines (Moore & Mealy) detecting target bit sequence <strong>"1011"</strong>, with ASM charts and state diagrams.
          </p>
        </div>

        {/* Model Switch */}
        <div className="flex items-center gap-2 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
          {(['MOORE', 'MEALY'] as FSMType[]).map((m) => (
            <button
              key={m}
              onClick={() => handleModelChange(m)}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                model === m
                  ? 'bg-cyan-500 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {m} Machine
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Input, Clock & Current State Visuals (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 shadow-md space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-200">
                  Target Sequence: <span className="text-cyan-400 font-mono">"1011"</span>
                </h3>
                <span className="text-xs text-slate-400">
                  Model: <strong className="text-slate-200">{model}</strong> (
                  {model === 'MOORE'
                    ? 'Output depends purely on Present State'
                    : 'Output depends synchronously on Present State & Present Input'}
                  )
                </span>
              </div>
              <ResetButton onReset={handleReset} />
            </div>

            {/* Input Switch & Pulse */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-950/60 p-4 rounded-xl border border-slate-800 items-center">
              <InputSwitch
                label="Next Serial Input (X)"
                value={inputBit}
                onChange={setInputBit}
              />
              <ClockControl
                onPulse={handlePulse}
                onReset={handleReset}
                cycleCount={state.clockCycles}
              />
            </div>

            {/* State Machine Visualizer */}
            <div className="p-4 bg-slate-950/70 rounded-xl border border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  FSM Execution State
                </span>
                {state.output === 1 && (
                  <span className="flex items-center gap-1 text-xs font-bold text-emerald-400 bg-emerald-950/60 px-2.5 py-1 rounded-full border border-emerald-500/30">
                    <CheckCircle className="w-3.5 h-3.5" /> Target "1011" Detected!
                  </span>
                )}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <OutputDisplay
                  label="Current State"
                  value={state.currentState}
                  isHigh={true}
                  sublabel={currentStateDef?.description}
                  color="cyan"
                />
                <OutputDisplay
                  label="State Encoding"
                  value={currentStateDef?.code ?? '--'}
                  sublabel="Flip-Flop Binary Code"
                  color="purple"
                />
                <OutputDisplay
                  label="Detector Output (Z)"
                  value={state.output}
                  isHigh={state.output === 1}
                  sublabel={state.output === 1 ? '1 (Match Detected)' : '0 (Searching...)'}
                  color={state.output === 1 ? 'emerald' : 'cyan'}
                />
              </div>

              {/* State Diagram Nodes Representation */}
              <div className="pt-3 border-t border-slate-800">
                <span className="text-xs font-bold text-slate-400 block mb-2">
                  State Graph Progress:
                </span>
                <div className="flex items-center justify-between gap-1 overflow-x-auto py-2">
                  {(model === 'MOORE' ? MOORE_STATES : MEALY_STATES).map((st) => {
                    const isActive = state.currentState === st.name;
                    return (
                      <div
                        key={st.name}
                        className={`px-3 py-2 rounded-xl border text-center transition-all ${
                          isActive
                            ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200 ring-2 ring-cyan-500/50 shadow-md scale-105'
                            : 'bg-slate-900 border-slate-800 text-slate-500'
                        }`}
                      >
                        <div className="text-sm font-mono font-bold">{st.name}</div>
                        <div className="text-[10px] opacity-70">
                          {model === 'MOORE' ? `Z=${st.mooreOutput}` : st.code}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Explanation of Latest Transition */}
            <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800 space-y-1.5">
              <span className="text-xs font-bold text-cyan-400 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" /> Latest Step Transition Analysis:
              </span>
              <p className="text-xs font-mono text-slate-300">{state.explanation}</p>
            </div>
          </div>
        </div>

        {/* Right: State Transition Table or ASM Chart (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 shadow-md space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveTab('TRANSITIONS')}
                  className={`text-xs font-bold px-3 py-1.5 rounded-lg transition-colors ${
                    activeTab === 'TRANSITIONS'
                      ? 'bg-cyan-500 text-slate-950'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Transition Table
                </button>
                <button
                  onClick={() => setActiveTab('ASM')}
                  className={`text-xs font-bold px-3 py-1.5 rounded-lg transition-colors ${
                    activeTab === 'ASM'
                      ? 'bg-cyan-500 text-slate-950'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  ASM Chart
                </button>
              </div>
            </div>

            {activeTab === 'TRANSITIONS' ? (
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  {model} State Transition Table
                </h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-center text-xs font-mono border-collapse">
                    <thead>
                      <tr className="bg-slate-800/60 text-slate-300 border-b border-slate-700">
                        <th className="p-2" rowSpan={2}>Present State</th>
                        <th className="p-2" colSpan={2}>Next State (X=0 / X=1)</th>
                        <th className="p-2" rowSpan={2}>Output (Z)</th>
                      </tr>
                      <tr className="bg-slate-800/40 text-slate-400 border-b border-slate-700">
                        <th className="p-1">X=0</th>
                        <th className="p-1">X=1</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                      {(model === 'MOORE' ? MOORE_STATES : MEALY_STATES).map((st) => {
                        const isActive = state.currentState === st.name;
                        return (
                          <tr
                            key={st.name}
                            className={isActive ? 'bg-cyan-500/20 text-cyan-200 font-bold' : 'text-slate-400'}
                          >
                            <td className="p-2">{st.name} ({st.code})</td>
                            <td className="p-2">
                              {st.name === 'S0' ? 'S0' : st.name === 'S1' ? 'S2' : st.name === 'S2' ? 'S0' : st.name === 'S3' ? 'S2' : 'S2'}
                            </td>
                            <td className="p-2">
                              {st.name === 'S0' ? 'S1' : st.name === 'S1' ? 'S1' : st.name === 'S2' ? 'S3' : model === 'MOORE' ? 'S4' : 'S1'}
                            </td>
                            <td className="p-2 text-cyan-300">
                              {model === 'MOORE'
                                ? st.mooreOutput
                                : st.name === 'S3'
                                ? '1 (if X=1)'
                                : '0'}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div className="space-y-4 text-xs font-mono">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Algorithmic State Machine (ASM) Blocks
                </h4>
                <div className="space-y-3">
                  {ASM_BLOCKS.map((blk) => (
                    <div
                      key={blk.state}
                      className="p-3 bg-slate-950/80 rounded-xl border border-slate-800 space-y-2"
                    >
                      {/* State Box (Rectangle) */}
                      <div className="p-2 bg-slate-900 border border-slate-700 rounded text-center font-bold text-cyan-400">
                        State Box: [{blk.state}] | Output: {blk.stateBoxOutput}
                      </div>
                      {/* Decision Box (Diamond) */}
                      <div className="p-2 bg-purple-950/40 border border-purple-500/40 rounded text-center text-purple-300">
                        Decision: {blk.decisionBoxCondition}
                      </div>
                      {/* Paths */}
                      <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
                        <span>If 1 → Next State: <strong className="text-slate-200">{blk.nextStateOn1}</strong></span>
                        <span>If 0 → Next State: <strong className="text-slate-200">{blk.nextStateOn0}</strong></span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
