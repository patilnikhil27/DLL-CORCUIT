import React, { useState } from 'react';
import {
  binaryToGray,
  grayToBinary,
  bcdToExcess3,
  excess3ToBCD,
} from '../../engine/conversionEngine';
import { InputSwitch } from '../common/InputSwitch';
import { BinaryDisplay } from '../common/BinaryDisplay';
import { TruthTable } from '../common/TruthTable';
import { ResetButton } from '../common/ResetButton';
import { BookOpen, RefreshCw, AlertCircle } from 'lucide-react';

type ConversionType = 'BIN_TO_GRAY' | 'GRAY_TO_BIN' | 'BCD_TO_XS3' | 'XS3_TO_BCD';

export const CodeConverterSimulator: React.FC = () => {
  const [conversionType, setConversionType] = useState<ConversionType>('BIN_TO_GRAY');
  const [bits, setBits] = useState<number[]>([1, 0, 1, 0]);

  const toggleBit = (index: number) => {
    const updated = [...bits];
    updated[index] = updated[index] === 1 ? 0 : 1;
    setBits(updated);
  };

  const handleReset = () => {
    setBits([0, 0, 0, 0]);
  };

  const bitString = bits.join('');

  let result = binaryToGray(bitString);
  if (conversionType === 'GRAY_TO_BIN') {
    result = grayToBinary(bitString);
  } else if (conversionType === 'BCD_TO_XS3') {
    result = bcdToExcess3(bitString);
  } else if (conversionType === 'XS3_TO_BCD') {
    result = excess3ToBCD(bitString);
  }

  // Pre-generate truth tables for each converter
  const getTruthTable = () => {
    if (conversionType === 'BIN_TO_GRAY') {
      const rows = [];
      for (let i = 0; i < 16; i++) {
        const bin = i.toString(2).padStart(4, '0');
        const res = binaryToGray(bin);
        rows.push({
          B: bin,
          G: res.outputBinary,
        });
      }
      return {
        columns: [
          { key: 'B', label: 'Binary (B₃B₂B₁B₀)' },
          { key: 'G', label: 'Gray (G₃G₂G₁G₀)', isOutput: true },
        ],
        rows,
      };
    }
    if (conversionType === 'GRAY_TO_BIN') {
      const rows = [];
      for (let i = 0; i < 16; i++) {
        const gray = i.toString(2).padStart(4, '0');
        const res = grayToBinary(gray);
        rows.push({
          G: gray,
          B: res.outputBinary,
        });
      }
      return {
        columns: [
          { key: 'G', label: 'Gray (G₃G₂G₁G₀)' },
          { key: 'B', label: 'Binary (B₃B₂B₁B₀)', isOutput: true },
        ],
        rows,
      };
    }
    if (conversionType === 'BCD_TO_XS3') {
      const rows = [];
      for (let i = 0; i <= 9; i++) {
        const bcd = i.toString(2).padStart(4, '0');
        const res = bcdToExcess3(bcd);
        rows.push({
          Dec: i,
          BCD: bcd,
          XS3: res.outputBinary,
        });
      }
      return {
        columns: [
          { key: 'Dec', label: 'Decimal' },
          { key: 'BCD', label: 'BCD (8421)' },
          { key: 'XS3', label: 'Excess-3 (+3)', isOutput: true },
        ],
        rows,
      };
    }
    // XS3 to BCD
    const rows = [];
    for (let i = 3; i <= 12; i++) {
      const xs3 = i.toString(2).padStart(4, '0');
      const res = excess3ToBCD(xs3);
      rows.push({
        Dec: i,
        XS3: xs3,
        BCD: res.outputBinary,
      });
    }
    return {
      columns: [
        { key: 'Dec', label: 'Decimal' },
        { key: 'XS3', label: 'Excess-3' },
        { key: 'BCD', label: 'BCD (8421)', isOutput: true },
      ],
      rows,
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
              05
            </span>
            Code Converter Simulator
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Binary ↔ Gray Code & BCD ↔ Excess-3 conversions with mathematical step derivation.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-950/80 rounded-xl border border-slate-800">
          {(
            [
              { id: 'BIN_TO_GRAY', name: 'Binary → Gray' },
              { id: 'GRAY_TO_BIN', name: 'Gray → Binary' },
              { id: 'BCD_TO_XS3', name: 'BCD → Excess-3' },
              { id: 'XS3_TO_BCD', name: 'Excess-3 → BCD' },
            ] as const
          ).map((c) => (
            <button
              key={c.id}
              onClick={() => {
                setConversionType(c.id);
                if (c.id === 'XS3_TO_BCD') {
                  setBits([0, 1, 0, 1]); // default to 5 in XS3
                } else if (c.id === 'BCD_TO_XS3') {
                  setBits([0, 1, 0, 1]); // default to 5 in BCD
                } else {
                  setBits([1, 0, 1, 0]);
                }
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                conversionType === c.id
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
        {/* Left Interactive Switches & Conversion Display (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 shadow-md space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
                <RefreshCw className="w-4 h-4 text-cyan-400" />
                4-Bit Interactive Switches
              </h3>
              <ResetButton onReset={handleReset} />
            </div>

            {/* Input Switches */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-950/60 p-4 rounded-xl border border-slate-800">
              {bits.map((bit, idx) => (
                <InputSwitch
                  key={idx}
                  label={`Bit ${3 - idx}`}
                  value={bit}
                  onChange={() => toggleBit(idx)}
                />
              ))}
            </div>

            {/* Invalid condition warning if any */}
            {!result.isValid && (
              <div className="p-4 bg-rose-950/30 border border-rose-500/40 rounded-xl flex items-center gap-3 text-rose-300 text-xs">
                <AlertCircle className="w-5 h-5 shrink-0 text-rose-400" />
                <div>
                  <div className="font-bold">{result.errorMessage}</div>
                  <div>Adjust the 4-bit switches above to stay within legal code range.</div>
                </div>
              </div>
            )}

            {/* Interactive Visual Converter Display */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-slate-950/70 rounded-xl border border-slate-800">
              <BinaryDisplay
                label="Input Representation"
                bits={result.inputBinary}
                decimal={result.inputDecimal}
              />
              <BinaryDisplay
                label="Converted Output"
                bits={result.outputBinary}
                decimal={result.outputDecimal}
              />
            </div>

            {/* Formula Card */}
            <div className="p-4 bg-cyan-950/20 border border-cyan-500/30 rounded-xl space-y-1">
              <div className="text-xs uppercase tracking-wider text-cyan-400 font-bold">
                Conversion Formula
              </div>
              <div className="text-sm font-mono font-bold text-cyan-200">{result.formula}</div>
            </div>
          </div>

          {/* Step-by-Step Explanation */}
          <div className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 shadow-md space-y-3">
            <h4 className="text-sm font-bold text-slate-200 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-cyan-400" />
              Step-by-Step Conversion Derivation
            </h4>
            <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800 text-xs font-mono space-y-1.5 text-slate-300">
              {result.steps.map((st, i) => (
                <div key={i}>{st}</div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Truth Table (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 shadow-md space-y-3">
            <h4 className="text-sm font-bold text-slate-200">Standard Conversion Table</h4>
            <div className="max-h-[460px] overflow-y-auto">
              <TruthTable
                columns={tt.columns}
                rows={tt.rows}
                activeInputs={
                  conversionType === 'BIN_TO_GRAY'
                    ? { B: bitString }
                    : conversionType === 'GRAY_TO_BIN'
                    ? { G: bitString }
                    : conversionType === 'BCD_TO_XS3'
                    ? { BCD: bitString }
                    : { XS3: bitString }
                }
              />
            </div>
          </div>

          <div className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 shadow-md space-y-3 text-xs text-slate-300">
            <h4 className="font-bold text-slate-200">Academic Context (DSAM)</h4>
            <p className="text-slate-400 leading-relaxed">
              <strong>Gray Code:</strong> Non-weighted, reflective, unit-distance code where only one bit changes between successive states, eliminating switching hazards in rotary shaft encoders and high-speed ADCs.
            </p>
            <p className="text-slate-400 leading-relaxed">
              <strong>Excess-3 (XS3):</strong> Self-complementing unweighted BCD code formed by adding 3 (0011₂) to each decimal digit. 9's complement can be obtained directly by complementing each individual bit (1s complement).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
