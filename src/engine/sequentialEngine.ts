/**
 * Sequential Engine: Flip-Flops and Registers
 * Covers: SR, JK, D, T Flip-Flops
 * Registers: SISO, SIPO, PISO, PIPO (4-bit default)
 */

export type FlipFlopType = 'SR' | 'JK' | 'D' | 'T';

export interface FlipFlopState {
  type: FlipFlopType;
  q: number;
  qBar: number;
  inputs: Record<string, number>;
  nextQ: number;
  nextQBar: number;
  actionDescription: string;
  isInvalid: boolean;
}

export function computeNextFlipFlopState(
  type: FlipFlopType,
  inputs: Record<string, number>,
  currentQ: number
): { nextQ: number; nextQBar: number; actionDescription: string; isInvalid: boolean } {
  switch (type) {
    case 'SR': {
      const s = inputs.S ?? 0;
      const r = inputs.R ?? 0;
      if (s === 0 && r === 0) {
        return {
          nextQ: currentQ,
          nextQBar: 1 - currentQ,
          actionDescription: 'No Change (Hold State): Q(t+1) = Q(t)',
          isInvalid: false,
        };
      }
      if (s === 0 && r === 1) {
        return {
          nextQ: 0,
          nextQBar: 1,
          actionDescription: 'Reset State: Q(t+1) = 0',
          isInvalid: false,
        };
      }
      if (s === 1 && r === 0) {
        return {
          nextQ: 1,
          nextQBar: 0,
          actionDescription: 'Set State: Q(t+1) = 1',
          isInvalid: false,
        };
      }
      // S=1, R=1: Invalid/Race condition
      return {
        nextQ: 0,
        nextQBar: 0,
        actionDescription: 'Invalid / Forbidden condition (S=1, R=1 produces indeterminate output)',
        isInvalid: true,
      };
    }

    case 'JK': {
      const j = inputs.J ?? 0;
      const k = inputs.K ?? 0;
      if (j === 0 && k === 0) {
        return {
          nextQ: currentQ,
          nextQBar: 1 - currentQ,
          actionDescription: 'No Change (Hold State): Q(t+1) = Q(t)',
          isInvalid: false,
        };
      }
      if (j === 0 && k === 1) {
        return {
          nextQ: 0,
          nextQBar: 1,
          actionDescription: 'Reset State: Q(t+1) = 0',
          isInvalid: false,
        };
      }
      if (j === 1 && k === 0) {
        return {
          nextQ: 1,
          nextQBar: 0,
          actionDescription: 'Set State: Q(t+1) = 1',
          isInvalid: false,
        };
      }
      // J=1, K=1: Toggle
      const toggled = 1 - currentQ;
      return {
        nextQ: toggled,
        nextQBar: 1 - toggled,
        actionDescription: `Toggle State: Q(t+1) = Q'(t) = ${toggled}`,
        isInvalid: false,
      };
    }

    case 'D': {
      const d = inputs.D ?? 0;
      return {
        nextQ: d,
        nextQBar: 1 - d,
        actionDescription: d === 1 ? 'Data Stored HIGH: Q(t+1) = 1' : 'Data Stored LOW: Q(t+1) = 0',
        isInvalid: false,
      };
    }

    case 'T': {
      const t = inputs.T ?? 0;
      if (t === 0) {
        return {
          nextQ: currentQ,
          nextQBar: 1 - currentQ,
          actionDescription: 'Hold State (T=0): Q(t+1) = Q(t)',
          isInvalid: false,
        };
      }
      const toggled = 1 - currentQ;
      return {
        nextQ: toggled,
        nextQBar: 1 - toggled,
        actionDescription: `Toggle State (T=1): Q(t+1) = Q'(t) = ${toggled}`,
        isInvalid: false,
      };
    }
  }
}

/**
 * 4-Bit Shift Register State and Transitions
 * Types:
 * - SISO: Serial In Serial Out
 * - SIPO: Serial In Parallel Out
 * - PISO: Parallel In Serial Out (Load / Shift modes)
 * - PIPO: Parallel In Parallel Out
 */
export type RegisterType = 'SISO' | 'SIPO' | 'PISO' | 'PIPO';

export interface RegisterState {
  bits: number[]; // [Q3, Q2, Q1, Q0]
  serialOut: number;
  parallelOut: number[];
  clockCycles: number;
  history: { cycle: number; bits: number[]; serialIn?: number; serialOut?: number; action: string }[];
}

export function createInitialRegisterState(): RegisterState {
  return {
    bits: [0, 0, 0, 0],
    serialOut: 0,
    parallelOut: [0, 0, 0, 0],
    clockCycles: 0,
    history: [{ cycle: 0, bits: [0, 0, 0, 0], serialOut: 0, action: 'Initial State: Reset' }],
  };
}

export function clockRegister(
  state: RegisterState,
  regType: RegisterType,
  options: {
    serialIn?: number;
    parallelIn?: number[]; // [D3, D2, D1, D0]
    pisoMode?: 'LOAD' | 'SHIFT';
  }
): RegisterState {
  const current = [...state.bits];
  let nextBits = [...current];
  let outBit = current[3]; // LSB output on right shift
  let action = '';

  const { serialIn = 0, parallelIn = [0, 0, 0, 0], pisoMode = 'SHIFT' } = options;

  switch (regType) {
    case 'SISO':
    case 'SIPO': {
      // Shift right: Q3 <- serialIn, Q2 <- Q3, Q1 <- Q2, Q0 <- Q1
      outBit = current[3];
      nextBits = [serialIn, current[0], current[1], current[2]];
      action = `Shifted Right with Serial In = ${serialIn}. Out = ${outBit}`;
      break;
    }

    case 'PIPO': {
      // Direct parallel load on clock
      nextBits = [...parallelIn];
      outBit = nextBits[3];
      action = `Parallel loaded [${parallelIn.join(', ')}] on clock pulse`;
      break;
    }

    case 'PISO': {
      if (pisoMode === 'LOAD') {
        nextBits = [...parallelIn];
        outBit = nextBits[3];
        action = `Parallel Loaded [${parallelIn.join(', ')}] (Shift/Load' = 0)`;
      } else {
        // Shift mode (Shift/Load' = 1)
        outBit = current[3];
        nextBits = [0, current[0], current[1], current[2]];
        action = `Shifted out bit Q0 = ${outBit}`;
      }
      break;
    }
  }

  const nextCycle = state.clockCycles + 1;
  const newHistory = [
    ...state.history,
    {
      cycle: nextCycle,
      bits: nextBits,
      serialIn: regType !== 'PIPO' ? serialIn : undefined,
      serialOut: outBit,
      action,
    },
  ];

  return {
    bits: nextBits,
    serialOut: outBit,
    parallelOut: [...nextBits],
    clockCycles: nextCycle,
    history: newHistory,
  };
}
