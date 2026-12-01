import React, { useState } from 'react';
import type { FlipFlopType } from '../../engine/sequentialEngine';
import { computeNextFlipFlopState } from '../../engine/sequentialEngine';
import { InputSwitch } from '../common/InputSwitch';
import { OutputDisplay } from '../common/OutputDisplay';
import { TruthTable } from '../common/TruthTable';
import { ResetButton } from '../common/ResetButton';
import { ClockControl } from '../common/ClockControl';
import { BookOpen, Cpu, AlertTriangle } from 'lucide-react';

export const FlipFlopSimulator: React.FC = () => {
  const [selectedFF, setSelectedFF] = useState<FlipFlopType>('SR');
  const [q, setQ] = useState<number>(0);
  const [inputs, setInputs] = useState<Record<string, number>>({ S: 0, R: 0 });
  const [clockCycles, setClockCycles] = useState<number>(0);

  const preview = computeNextFlipFlopState(selectedFF, inputs, q);

  const handlePulse = () => {
    if (!preview.isInvalid) {
      setQ(preview.nextQ);
    }
    setClockCycles((prev) => prev + 1);
  };

  const handleReset = () => {
    setQ(0);
    setClockCycles(0);
    if (selectedFF === 'SR') setInputs({ S: 0, R: 0 });
    else if (selectedFF === 'JK') setInputs({ J: 0, K: 0 });
    else if (selectedFF === 'D') setInputs({ D: 0 });
    else setInputs({ T: 0 });
  };

  const handleTypeChange = (type: FlipFlopType) => {
    setSelectedFF(type);
    setQ(0);
    setClockCycles(0);
    if (type === 'SR') setInputs({ S: 0, R: 0 });
    else if (type === 'JK') setInputs({ J: 0, K: 0 });
    else if (type === 'D') setInputs({ D: 0 });
    else setInputs({ T: 0 });
  };

  // Characteristic Tables
  const getCharacteristicTable = () => {
    if (selectedFF === 'SR') {
      return {
        columns: [
          { key: 'S', label: 'S' },
          { key: 'R', label: 'R' },
          { key: 'Qn', label: 'Q(t)' },
          { key: 'Qnext', label: 'Q(t+1)', isOutput: true },
          { key: 'State', label: 'State Action' },
        ],
        rows: [
          { S: 0, R: 0, Qn: 0, Qnext: 0, State: 'No Change (Hold)' },
          { S: 0, R: 0, Qn: 1, Qnext: 1, State: 'No Change (Hold)' },
          { S: 0, R: 1, Qn: 0, Qnext: 0, State: 'Reset' },
          { S: 0, R: 1, Qn: 1, Qnext: 0, State: 'Reset' },
          { S: 1, R: 0, Qn: 0, Qnext: 1, State: 'Set' },
          { S: 1, R: 0, Qn: 1, Qnext: 1, State: 'Set' },
          { S: 1, R: 1, Qn: 0, Qnext: 'Invalid (X)', State: 'Indeterminate / Race' },
          { S: 1, R: 1, Qn: 1, Qnext: 'Invalid (X)', State: 'Indeterminate / Race' },
        ],
      };
    }
    if (selectedFF === 'JK') {
      return {
        columns: [
          { key: 'J', label: 'J' },
          { key: 'K', label: 'K' },
          { key: 'Qn', label: 'Q(t)' },
          { key: 'Qnext', label: 'Q(t+1)', isOutput: true },
          { key: 'State', label: 'State Action' },
        ],
        rows: [
          { J: 0, K: 0, Qn: 0, Qnext: 0, State: 'Hold' },
          { J: 0, K: 0, Qn: 1, Qnext: 1, State: 'Hold' },
          { J: 0, K: 1, Qn: 0, Qnext: 0, State: 'Reset' },
          { J: 0, K: 1, Qn: 1, Qnext: 0, State: 'Reset' },
          { J: 1, K: 0, Qn: 0, Qnext: 1, State: 'Set' },
          { J: 1, K: 0, Qn: 1, Qnext: 1, State: 'Set' },
          { J: 1, K: 1, Qn: 0, Qnext: 1, State: 'Toggle (Q\')' },
          { J: 1, K: 1, Qn: 1, Qnext: 0, State: 'Toggle (Q\')' },
        ],
      };
    }
    if (selectedFF === 'D') {
      return {
        columns: [
          { key: 'D', label: 'D' },
          { key: 'Qn', label: 'Q(t)' },
          { key: 'Qnext', label: 'Q(t+1)', isOutput: true },
          { key: 'State', label: 'State Action' },
        ],
        rows: [
          { D: 0, Qn: 0, Qnext: 0, State: 'Reset / Store 0' },
          { D: 0, Qn: 1, Qnext: 0, State: 'Reset / Store 0' },
          { D: 1, Qn: 0, Qnext: 1, State: 'Set / Store 1' },
          { D: 1, Qn: 1, Qnext: 1, State: 'Set / Store 1' },
        ],
      };
    }
    return {
      columns: [
        { key: 'T', label: 'T' },
        { key: 'Qn', label: 'Q(t)' },
        { key: 'Qnext', label: 'Q(t+1)', isOutput: true },
        { key: 'State', label: 'State Action' },
      ],
      rows: [
        { T: 0, Qn: 0, Qnext: 0, State: 'Hold' },
        { T: 0, Qn: 1, Qnext: 1, State: 'Hold' },
        { T: 1, Qn: 0, Qnext: 1, State: 'Toggle' },
        { T: 1, Qn: 1, Qnext: 0, State: 'Toggle' },
      ],
    };
  };

  const charTable = getCharacteristicTable();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/90 p-5 rounded-2xl border border-slate-800 shadow-lg">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <span className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              06
            </span>
            Flip-Flop Simulator
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Edge-triggered bistable multivibrators — SR, JK, D, and T Flip-Flops with manual clock pulse triggering.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-950/80 rounded-xl border border-slate-800">
          {(['SR', 'JK', 'D', 'T'] as FlipFlopType[]).map((ff) => (
            <button
              key={ff}
              onClick={() => handleTypeChange(ff)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                selectedFF === ff
                  ? 'bg-cyan-500 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {ff} Flip-Flop
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Interactive Controls & State Outputs (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 shadow-md space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
                <Cpu className="w-4 h-4 text-cyan-400" />
                Inputs & Clock Pulse
              </h3>
              <ResetButton onReset={handleReset} />
            </div>

            {/* Input Switches depending on selected FF */}
            <div className="grid grid-cols-2 gap-4 bg-slate-950/60 p-4 rounded-xl border border-slate-800">
              {selectedFF === 'SR' && (
                <>
                  <InputSwitch
                    label="Set (S)"
                    value={inputs.S ?? 0}
                    onChange={(val) => setInputs({ ...inputs, S: val })}
                  />
                  <InputSwitch
                    label="Reset (R)"
                    value={inputs.R ?? 0}
                    onChange={(val) => setInputs({ ...inputs, R: val })}
                  />
                </>
              )}
              {selectedFF === 'JK' && (
                <>
                  <InputSwitch
                    label="Input (J)"
                    value={inputs.J ?? 0}
                    onChange={(val) => setInputs({ ...inputs, J: val })}
                  />
                  <InputSwitch
                    label="Input (K)"
                    value={inputs.K ?? 0}
                    onChange={(val) => setInputs({ ...inputs, K: val })}
                  />
                </>
              )}
              {selectedFF === 'D' && (
                <div className="col-span-2 flex justify-center">
                  <div className="w-48">
                    <InputSwitch
                      label="Data (D)"
                      value={inputs.D ?? 0}
                      onChange={(val) => setInputs({ D: val })}
                    />
                  </div>
                </div>
              )}
              {selectedFF === 'T' && (
                <div className="col-span-2 flex justify-center">
                  <div className="w-48">
                    <InputSwitch
                      label="Toggle (T)"
                      value={inputs.T ?? 0}
                      onChange={(val) => setInputs({ T: val })}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Clock Control Bar */}
            <ClockControl
              onPulse={handlePulse}
              onReset={handleReset}
              cycleCount={clockCycles}
            />

            {/* Invalid State Alert for SR */}
            {preview.isInvalid && (
              <div className="p-4 bg-rose-950/30 border border-rose-500/40 rounded-xl flex items-center gap-3 text-rose-300 text-xs">
                <AlertTriangle className="w-5 h-5 shrink-0 text-rose-400" />
                <div>
                  <div className="font-bold">Indeterminate / Forbidden State (S=1, R=1)</div>
                  <div>In SR flip-flops, S=1 and R=1 violates complementary output requirements and leads to race conditions. Use JK flip-flop to avoid this.</div>
                </div>
              </div>
            )}

            {/* Current vs Next State Displays */}
            <div className="p-4 bg-slate-950/70 rounded-xl border border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase font-bold text-slate-400">
                  Flip-Flop Output Latches
                </span>
                <span className="text-xs font-mono text-cyan-400">
                  Action: {preview.actionDescription}
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <OutputDisplay
                  label="Present Q"
                  value={q}
                  isHigh={q === 1}
                  sublabel="Current State"
                  color="cyan"
                />
                <OutputDisplay
                  label="Present Q'"
                  value={1 - q}
                  isHigh={1 - q === 1}
                  sublabel="Complement"
                  color="purple"
                />
                <OutputDisplay
                  label="Next Q(t+1)"
                  value={preview.isInvalid ? 'X' : preview.nextQ}
                  isHigh={!preview.isInvalid && preview.nextQ === 1}
                  sublabel="On Next Clock"
                  color="emerald"
                />
                <OutputDisplay
                  label="Next Q'(t+1)"
                  value={preview.isInvalid ? 'X' : preview.nextQBar}
                  isHigh={!preview.isInvalid && preview.nextQBar === 1}
                  sublabel="On Next Clock"
                  color="amber"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right: Characteristic Table & Equations (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 shadow-md space-y-3">
            <h4 className="text-sm font-bold text-slate-200">Characteristic Table</h4>
            <div className="max-h-[380px] overflow-y-auto">
              <TruthTable
                columns={charTable.columns}
                rows={charTable.rows}
                activeInputs={
                  selectedFF === 'SR'
                    ? { S: inputs.S ?? 0, R: inputs.R ?? 0, Qn: q }
                    : selectedFF === 'JK'
                    ? { J: inputs.J ?? 0, K: inputs.K ?? 0, Qn: q }
                    : selectedFF === 'D'
                    ? { D: inputs.D ?? 0, Qn: q }
                    : { T: inputs.T ?? 0, Qn: q }
                }
              />
            </div>
          </div>

          <div className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 shadow-md space-y-3 text-xs text-slate-300">
            <h4 className="font-bold text-slate-200 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-cyan-400" />
              Characteristic Equations (DSAM Exam Reference)
            </h4>
            <div className="space-y-1.5 font-mono text-cyan-300 bg-slate-950/60 p-3 rounded-xl border border-slate-800">
              <div>SR: Q(t+1) = S + R'Q (with S·R = 0)</div>
              <div>JK: Q(t+1) = J·Q' + K'·Q</div>
              <div>D: Q(t+1) = D</div>
              <div>T: Q(t+1) = T ⊕ Q = T·Q' + T'·Q</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
