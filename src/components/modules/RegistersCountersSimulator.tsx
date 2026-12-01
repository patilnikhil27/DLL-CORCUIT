import React, { useState, useEffect } from 'react';
import type {
  RegisterType,
  RegisterState,
} from '../../engine/sequentialEngine';
import {
  createInitialRegisterState,
  clockRegister,
} from '../../engine/sequentialEngine';
import type {
  CounterType,
  CounterState,
} from '../../engine/counterEngine';
import {
  createInitialCounterState,
  clockCounter,
} from '../../engine/counterEngine';
import { InputSwitch } from '../common/InputSwitch';
import { BinaryDisplay } from '../common/BinaryDisplay';
import { OutputDisplay } from '../common/OutputDisplay';
import { ClockControl } from '../common/ClockControl';
import { Layers, Activity } from 'lucide-react';

type SubView = 'REGISTERS' | 'COUNTERS';

export const RegistersCountersSimulator: React.FC = () => {
  const [subView, setSubView] = useState<SubView>('REGISTERS');

  // Register State
  const [regType, setRegType] = useState<RegisterType>('SISO');
  const [regState, setRegState] = useState<RegisterState>(createInitialRegisterState());
  const [serialIn, setSerialIn] = useState<number>(1);
  const [parallelIn, setParallelIn] = useState<number[]>([1, 0, 1, 1]);
  const [pisoMode, setPisoMode] = useState<'LOAD' | 'SHIFT'>('SHIFT');

  // Counter State
  const [counterType, setCounterType] = useState<CounterType>('SYNCHRONOUS');
  const [modulus, setModulus] = useState<number>(10);
  const [direction, setDirection] = useState<'UP' | 'DOWN'>('UP');
  const [counterState, setCounterState] = useState<CounterState>(
    createInitialCounterState('SYNCHRONOUS', 10)
  );

  // Auto-Clock Timer
  const [isAutoClock, setIsAutoClock] = useState<boolean>(false);

  useEffect(() => {
    let timer: ReturnType<typeof setInterval> | null = null;
    if (isAutoClock) {
      timer = setInterval(() => {
        if (subView === 'REGISTERS') {
          handleRegisterPulse();
        } else {
          handleCounterPulse();
        }
      }, 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isAutoClock, subView, regState, counterState, serialIn, parallelIn, pisoMode, regType]);

  const handleRegisterPulse = () => {
    setRegState((prev) =>
      clockRegister(prev, regType, {
        serialIn,
        parallelIn,
        pisoMode,
      })
    );
  };

  const handleCounterPulse = () => {
    setCounterState((prev) => clockCounter({ ...prev, direction, modulus }));
  };

  const handleReset = () => {
    setIsAutoClock(false);
    if (subView === 'REGISTERS') {
      setRegState(createInitialRegisterState());
    } else {
      setCounterState(createInitialCounterState(counterType, modulus));
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Main Mode Toggle */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/90 p-5 rounded-2xl border border-slate-800 shadow-lg">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <span className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              07
            </span>
            Registers & Counters Simulator
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Shift Registers (SISO, SIPO, PISO, PIPO) and Synchronous/Asynchronous/Ring/Johnson/Mod-N Counters.
          </p>
        </div>

        {/* Sub-view Switch */}
        <div className="flex items-center gap-2 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
          <button
            onClick={() => {
              setSubView('REGISTERS');
              handleReset();
            }}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              subView === 'REGISTERS'
                ? 'bg-cyan-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Layers className="w-4 h-4" /> Shift Registers
          </button>
          <button
            onClick={() => {
              setSubView('COUNTERS');
              handleReset();
            }}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              subView === 'COUNTERS'
                ? 'bg-purple-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Activity className="w-4 h-4" /> Digital Counters
          </button>
        </div>
      </div>

      {/* VIEW 1: REGISTERS */}
      {subView === 'REGISTERS' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Controls & Visuals (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 shadow-md space-y-5">
              {/* Type Selectors */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-sm font-bold text-slate-200">Select Register Architecture:</span>
                <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
                  {(['SISO', 'SIPO', 'PISO', 'PIPO'] as RegisterType[]).map((t) => (
                    <button
                      key={t}
                      onClick={() => {
                        setRegType(t);
                        handleReset();
                      }}
                      className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                        regType === t
                          ? 'bg-cyan-500 text-slate-950 shadow-md'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Data Input Options */}
              <div className="p-4 bg-slate-950/60 rounded-xl border border-slate-800 space-y-4">
                {(regType === 'SISO' || regType === 'SIPO') && (
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs font-bold text-slate-300">Serial Data In Bit:</span>
                    <InputSwitch label="Serial In" value={serialIn} onChange={setSerialIn} />
                  </div>
                )}

                {(regType === 'PIPO' || regType === 'PISO') && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-300">Parallel Data Inputs [D3..D0]:</span>
                      {regType === 'PISO' && (
                        <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-lg border border-slate-700 text-xs font-mono">
                          <button
                            onClick={() => setPisoMode('LOAD')}
                            className={`px-2.5 py-1 rounded ${
                              pisoMode === 'LOAD'
                                ? 'bg-cyan-500 text-slate-950 font-bold'
                                : 'text-slate-400'
                            }`}
                          >
                            Load (0)
                          </button>
                          <button
                            onClick={() => setPisoMode('SHIFT')}
                            className={`px-2.5 py-1 rounded ${
                              pisoMode === 'SHIFT'
                                ? 'bg-cyan-500 text-slate-950 font-bold'
                                : 'text-slate-400'
                            }`}
                          >
                            Shift (1)
                          </button>
                        </div>
                      )}
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                      {parallelIn.map((bit, idx) => (
                        <InputSwitch
                          key={idx}
                          label={`D${3 - idx}`}
                          value={bit}
                          onChange={(v) => {
                            const updated = [...parallelIn];
                            updated[idx] = v;
                            setParallelIn(updated);
                          }}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Clock Pulse Bar */}
              <ClockControl
                onPulse={handleRegisterPulse}
                isRunning={isAutoClock}
                onToggleRunning={() => setIsAutoClock(!isAutoClock)}
                onReset={handleReset}
                cycleCount={regState.clockCycles}
              />

              {/* Live 4-Bit Register Visualizer */}
              <div className="p-5 bg-slate-950/80 rounded-xl border border-slate-800 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    4-Bit Internal Flip-Flop Stage [Q3, Q2, Q1, Q0]
                  </span>
                  <span className="text-xs font-mono text-cyan-400">
                    Decimal: {parseInt(regState.bits.join(''), 2)}₁₀
                  </span>
                </div>

                <div className="grid grid-cols-4 gap-3">
                  {regState.bits.map((bit, idx) => (
                    <div
                      key={idx}
                      className="p-3 bg-slate-900/90 rounded-xl border border-slate-700 text-center space-y-1 shadow-md"
                    >
                      <div className="text-[10px] uppercase font-bold text-slate-500">
                        FF Stage {3 - idx} (Q{3 - idx})
                      </div>
                      <div
                        className={`text-2xl font-mono font-black ${
                          bit === 1 ? 'text-cyan-300' : 'text-slate-500'
                        }`}
                      >
                        {bit}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Serial / Parallel Output indicator */}
                <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-400">
                    Serial Output (Q0): <strong className="text-cyan-400">{regState.serialOut}</strong>
                  </span>
                  <span className="text-slate-400">
                    Parallel Output: <strong className="text-cyan-400">[{regState.parallelOut.join(', ')}]</strong>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: State History & Timing Table (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 shadow-md space-y-3">
              <h4 className="text-sm font-bold text-slate-200">Clock Cycle Transition History</h4>
              <div className="max-h-[380px] overflow-y-auto overflow-x-auto">
                <table className="w-full text-center text-xs font-mono border-collapse">
                  <thead>
                    <tr className="bg-slate-800/60 text-slate-300 border-b border-slate-700">
                      <th className="p-2">Cycle</th>
                      <th className="p-2">Bits [Q3..Q0]</th>
                      <th className="p-2">Serial Out</th>
                      <th className="p-2">Operation</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {regState.history.slice(-8).map((h, i) => (
                      <tr key={i} className="hover:bg-slate-800/30">
                        <td className="p-2 text-cyan-400 font-bold">{h.cycle}</td>
                        <td className="p-2 text-slate-200">{h.bits.join('')}</td>
                        <td className="p-2 text-emerald-400">{h.serialOut}</td>
                        <td className="p-2 text-slate-400 text-[10px]">{h.action}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 shadow-md space-y-2 text-xs text-slate-300">
              <h4 className="font-bold text-slate-200">DSAM Register Concepts</h4>
              <p className="text-slate-400 leading-relaxed">
                Registers are cascade connections of flip-flops used for data storage, serial/parallel data format conversion, and bit shifting in digital computing units.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 2: COUNTERS */}
      {subView === 'COUNTERS' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Controls & Counter Displays (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 shadow-md space-y-5">
              {/* Counter Type Selector */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-sm font-bold text-slate-200">Select Counter Type:</span>
                <div className="flex flex-wrap items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
                  {(
                    [
                      { id: 'ASYNCHRONOUS', label: 'Asynchronous (Ripple)' },
                      { id: 'SYNCHRONOUS', label: 'Synchronous' },
                      { id: 'RING', label: 'Ring Counter' },
                      { id: 'JOHNSON', label: 'Johnson Counter' },
                      { id: 'MOD_N', label: 'Mod-N' },
                    ] as const
                  ).map((c) => (
                    <button
                      key={c.id}
                      onClick={() => {
                        setCounterType(c.id);
                        handleReset();
                      }}
                      className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                        counterType === c.id
                          ? 'bg-purple-600 text-white shadow-md'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Extra Parameters (Up/Down & Modulus) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-slate-950/60 rounded-xl border border-slate-800">
                {(counterType === 'ASYNCHRONOUS' ||
                  counterType === 'SYNCHRONOUS' ||
                  counterType === 'MOD_N') && (
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-300">Counting Direction:</span>
                    <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-lg border border-slate-700 text-xs">
                      <button
                        onClick={() => setDirection('UP')}
                        className={`px-3 py-1 rounded font-bold ${
                          direction === 'UP'
                            ? 'bg-cyan-500 text-slate-950'
                            : 'text-slate-400'
                        }`}
                      >
                        UP ↑
                      </button>
                      <button
                        onClick={() => setDirection('DOWN')}
                        className={`px-3 py-1 rounded font-bold ${
                          direction === 'DOWN'
                            ? 'bg-cyan-500 text-slate-950'
                            : 'text-slate-400'
                        }`}
                      >
                        DOWN ↓
                      </button>
                    </div>
                  </div>
                )}

                {counterType === 'MOD_N' && (
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-300">Modulus (N):</span>
                    <select
                      value={modulus}
                      onChange={(e) => {
                        setModulus(Number(e.target.value));
                        handleReset();
                      }}
                      className="bg-slate-900 border border-slate-700 text-cyan-400 px-3 py-1 rounded-lg text-xs font-mono font-bold"
                    >
                      {[3, 5, 6, 8, 10, 12, 16].map((m) => (
                        <option key={m} value={m}>
                          Mod-{m}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              {/* Clock Control */}
              <ClockControl
                onPulse={handleCounterPulse}
                isRunning={isAutoClock}
                onToggleRunning={() => setIsAutoClock(!isAutoClock)}
                onReset={handleReset}
                cycleCount={counterState.clockCycles}
              />

              {/* Output Display */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-slate-950/70 rounded-xl border border-slate-800">
                <BinaryDisplay
                  label="Binary Counter Output"
                  bits={counterState.bits}
                  decimal={counterState.decimalValue}
                />
                <OutputDisplay
                  label="Current State Value"
                  value={counterState.decimalValue}
                  isHigh={true}
                  sublabel={
                    counterType === 'RING'
                      ? `Active Bit: Q${3 - counterState.bits.indexOf(1)}`
                      : counterType === 'JOHNSON'
                      ? `Johnson Sequence State`
                      : `Mod-${modulus} Counter`
                  }
                  color="purple"
                />
              </div>
            </div>
          </div>

          {/* Right: State Transition Table (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 shadow-md space-y-3">
              <h4 className="text-sm font-bold text-slate-200">State Transition Log</h4>
              <div className="max-h-[380px] overflow-y-auto">
                <table className="w-full text-center text-xs font-mono border-collapse">
                  <thead>
                    <tr className="bg-slate-800/60 text-slate-300 border-b border-slate-700">
                      <th className="p-2">Cycle</th>
                      <th className="p-2">Q3 Q2 Q1 Q0</th>
                      <th className="p-2">Decimal</th>
                      <th className="p-2">Phase</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {counterState.history.slice(-10).map((h, i) => (
                      <tr key={i} className="hover:bg-slate-800/30">
                        <td className="p-2 text-purple-400 font-bold">{h.cycle}</td>
                        <td className="p-2 text-slate-200">{h.bits.join(' ')}</td>
                        <td className="p-2 text-cyan-300 font-bold">{h.decimal}</td>
                        <td className="p-2 text-slate-400 text-[10px]">{h.stateName}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 shadow-md space-y-2 text-xs text-slate-300">
              <h4 className="font-bold text-slate-200">Synchronous vs Asynchronous</h4>
              <p className="text-slate-400 leading-relaxed">
                In <strong>Synchronous counters</strong>, all flip-flops share a common clock pulse, preventing ripple propagation delay. In <strong>Asynchronous (Ripple) counters</strong>, each flip-flop is clocked by the preceding stage's output.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
