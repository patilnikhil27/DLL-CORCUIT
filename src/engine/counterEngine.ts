/**
 * Counter Engine:
 * - Asynchronous (Ripple) Up/Down Counter
 * - Synchronous Counter
 * - Ring Counter
 * - Johnson Counter
 * - Mod-N Counter (custom modulo)
 */

export type CounterType =
  | 'ASYNCHRONOUS'
  | 'SYNCHRONOUS'
  | 'RING'
  | 'JOHNSON'
  | 'MOD_N';

export interface CounterState {
  type: CounterType;
  bits: number[]; // e.g. 4-bit [Q3, Q2, Q1, Q0]
  decimalValue: number;
  clockCycles: number;
  direction?: 'UP' | 'DOWN';
  modulus?: number; // for Mod-N
  history: {
    cycle: number;
    bits: number[];
    decimal: number;
    stateName?: string;
  }[];
}

export function createInitialCounterState(type: CounterType, modulus: number = 10): CounterState {
  let initialBits = [0, 0, 0, 0];
  let decimal = 0;

  if (type === 'RING') {
    initialBits = [1, 0, 0, 0];
    decimal = 8;
  } else if (type === 'JOHNSON') {
    initialBits = [0, 0, 0, 0];
    decimal = 0;
  }

  return {
    type,
    bits: initialBits,
    decimalValue: decimal,
    clockCycles: 0,
    direction: 'UP',
    modulus,
    history: [
      {
        cycle: 0,
        bits: [...initialBits],
        decimal,
        stateName: type === 'RING' ? 'State 0 (Bit 3 HIGH)' : 'State 0',
      },
    ],
  };
}

export function clockCounter(state: CounterState): CounterState {
  const current = [...state.bits];
  let next = [...current];
  let nextDecimal = 0;
  const mod = state.modulus ?? 10;
  const dir = state.direction ?? 'UP';

  switch (state.type) {
    case 'ASYNCHRONOUS':
    case 'SYNCHRONOUS': {
      // 4-bit binary counter (0 to 15)
      const currentVal = parseInt(current.join(''), 2);
      if (dir === 'UP') {
        nextDecimal = (currentVal + 1) % 16;
      } else {
        nextDecimal = (currentVal - 1 + 16) % 16;
      }
      next = nextDecimal.toString(2).padStart(4, '0').split('').map(Number);
      break;
    }

    case 'MOD_N': {
      const currentVal = parseInt(current.join(''), 2);
      if (dir === 'UP') {
        nextDecimal = (currentVal + 1) % mod;
      } else {
        nextDecimal = (currentVal - 1 + mod) % mod;
      }
      next = nextDecimal.toString(2).padStart(4, '0').split('').map(Number);
      break;
    }

    case 'RING': {
      // 4-bit Ring counter: Circulate right: Q0 -> Q3, Q3 -> Q2, Q2 -> Q1, Q1 -> Q0
      const last = current[3];
      next = [last, current[0], current[1], current[2]];
      nextDecimal = parseInt(next.join(''), 2);
      break;
    }

    case 'JOHNSON': {
      // 4-bit Johnson (Twisted Ring) counter: Inverted Q0 feed to Q3
      const lastInverted = current[3] === 0 ? 1 : 0;
      next = [lastInverted, current[0], current[1], current[2]];
      nextDecimal = parseInt(next.join(''), 2);
      break;
    }
  }

  const nextCycle = state.clockCycles + 1;
  const newHistory = [
    ...state.history,
    {
      cycle: nextCycle,
      bits: next,
      decimal: nextDecimal,
      stateName: `State ${nextCycle % (state.type === 'RING' ? 4 : state.type === 'JOHNSON' ? 8 : mod)}`,
    },
  ];

  // Keep last 16 records for performance
  if (newHistory.length > 20) {
    newHistory.shift();
  }

  return {
    ...state,
    bits: next,
    decimalValue: nextDecimal,
    clockCycles: nextCycle,
    history: newHistory,
  };
}
