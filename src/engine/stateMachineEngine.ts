/**
 * State Machine & ASM Engine:
 * Finite State Machines (Moore & Mealy)
 * Working Sequence Detector: Detect "1011" (overlapping or non-overlapping)
 * State Transition Tables, ASM Block logic
 */

export type FSMType = 'MOORE' | 'MEALY';

export interface FSMStateDefinition {
  name: string;
  code: string; // binary state code e.g. "00"
  description: string;
  mooreOutput: number;
}

export interface FSMTransition {
  fromState: string;
  input: number;
  nextState: string;
  mealyOutput: number;
}

export interface ASMBlock {
  state: string;
  stateBoxOutput: string;
  decisionBoxCondition: string;
  conditionalOutputOn1?: string;
  conditionalOutputOn0?: string;
  nextStateOn1: string;
  nextStateOn0: string;
}

// Sequence Detector for pattern "1011" (Classic DSAM curriculum example)
export const SEQUENCE_PATTERN = '1011';

export const MOORE_STATES: FSMStateDefinition[] = [
  { name: 'S0', code: '000', description: 'Reset / Idle (No matched bits)', mooreOutput: 0 },
  { name: 'S1', code: '001', description: 'Matched "1"', mooreOutput: 0 },
  { name: 'S2', code: '010', description: 'Matched "10"', mooreOutput: 0 },
  { name: 'S3', code: '011', description: 'Matched "101"', mooreOutput: 0 },
  { name: 'S4', code: '100', description: 'Matched "1011" [Target Detected!]', mooreOutput: 1 },
];

export const MEALY_STATES: FSMStateDefinition[] = [
  { name: 'S0', code: '00', description: 'Reset / Idle (No matched bits)', mooreOutput: 0 },
  { name: 'S1', code: '01', description: 'Matched "1"', mooreOutput: 0 },
  { name: 'S2', code: '10', description: 'Matched "10"', mooreOutput: 0 },
  { name: 'S3', code: '11', description: 'Matched "101"', mooreOutput: 0 },
];

export interface FSMSimulatorState {
  model: FSMType;
  sequence: string;
  currentState: string;
  output: number;
  inputHistory: number[];
  stateHistory: string[];
  outputHistory: number[];
  clockCycles: number;
  explanation: string;
}

export function createInitialFSMState(model: FSMType = 'MOORE'): FSMSimulatorState {
  return {
    model,
    sequence: '1011',
    currentState: 'S0',
    output: 0,
    inputHistory: [],
    stateHistory: ['S0'],
    outputHistory: [0],
    clockCycles: 0,
    explanation: 'System initialized at S0 (Reset state). Awaiting input pulses.',
  };
}

/**
 * Calculates Next State and Output for Sequence Detector "1011" (overlapping)
 */
export function stepFSM(
  currentState: FSMSimulatorState,
  inputBit: number
): FSMSimulatorState {
  const { model, currentState: state } = currentState;
  let nextState = 'S0';
  let out = 0;
  let explain = '';

  if (model === 'MOORE') {
    switch (state) {
      case 'S0':
        if (inputBit === 1) {
          nextState = 'S1';
          explain = 'Input 1: Started sequence match ("1"). Transition to S1.';
        } else {
          nextState = 'S0';
          explain = 'Input 0: Pattern mismatch. Remain in S0.';
        }
        break;
      case 'S1':
        if (inputBit === 0) {
          nextState = 'S2';
          explain = 'Input 0: Matched "10". Transition to S2.';
        } else {
          nextState = 'S1';
          explain = 'Input 1: Redundant start bit ("1"). Remain in S1.';
        }
        break;
      case 'S2':
        if (inputBit === 1) {
          nextState = 'S3';
          explain = 'Input 1: Matched "101". Transition to S3.';
        } else {
          nextState = 'S0';
          explain = 'Input 0: Broken sequence ("100"). Reset to S0.';
        }
        break;
      case 'S3':
        if (inputBit === 1) {
          nextState = 'S4';
          explain = 'Input 1: Complete "1011" sequence matched! Transition to S4 (Output=1).';
        } else {
          nextState = 'S2';
          explain = 'Input 0: Sequence is "1010" -> suffixes with "10". Fall back to S2.';
        }
        break;
      case 'S4':
        if (inputBit === 1) {
          nextState = 'S1';
          explain = 'Input 1: Sequence continues with "1". Transition to S1.';
        } else {
          nextState = 'S2';
          explain = 'Input 0: Sequence continues with "10". Transition to S2.';
        }
        break;
    }
    const stateDef = MOORE_STATES.find((s) => s.name === nextState);
    out = stateDef ? stateDef.mooreOutput : 0;
  } else {
    // MEALY MODEL
    // Output depends synchronously on current state AND current input
    switch (state) {
      case 'S0':
        if (inputBit === 1) {
          nextState = 'S1';
          out = 0;
          explain = 'Input 1: Matched "1". Next State: S1, Output: 0';
        } else {
          nextState = 'S0';
          out = 0;
          explain = 'Input 0: Mismatch. Remain in S0, Output: 0';
        }
        break;
      case 'S1':
        if (inputBit === 0) {
          nextState = 'S2';
          out = 0;
          explain = 'Input 0: Matched "10". Next State: S2, Output: 0';
        } else {
          nextState = 'S1';
          out = 0;
          explain = 'Input 1: Hold "1". Remain in S1, Output: 0';
        }
        break;
      case 'S2':
        if (inputBit === 1) {
          nextState = 'S3';
          out = 0;
          explain = 'Input 1: Matched "101". Next State: S3, Output: 0';
        } else {
          nextState = 'S0';
          out = 0;
          explain = 'Input 0: Broken sequence. Return to S0, Output: 0';
        }
        break;
      case 'S3':
        if (inputBit === 1) {
          nextState = 'S1';
          out = 1; // Triggered on input 1!
          explain = 'Input 1: Target "1011" completed! Next State: S1 (overlapping prefix "1"), Output: 1 [HIGH]!';
        } else {
          nextState = 'S2';
          out = 0;
          explain = 'Input 0: Sequence became "1010" -> suffixes "10". Next State: S2, Output: 0';
        }
        break;
    }
  }

  const nextCycles = currentState.clockCycles + 1;
  return {
    ...currentState,
    currentState: nextState,
    output: out,
    inputHistory: [...currentState.inputHistory, inputBit],
    stateHistory: [...currentState.stateHistory, nextState],
    outputHistory: [...currentState.outputHistory, out],
    clockCycles: nextCycles,
    explanation: explain,
  };
}

/**
 * ASM Blocks definition for sequence detector
 */
export const ASM_BLOCKS: ASMBlock[] = [
  {
    state: 'S0',
    stateBoxOutput: 'Z = 0',
    decisionBoxCondition: 'X == 1 ?',
    nextStateOn1: 'S1',
    nextStateOn0: 'S0',
  },
  {
    state: 'S1',
    stateBoxOutput: 'Z = 0',
    decisionBoxCondition: 'X == 1 ?',
    nextStateOn1: 'S1',
    nextStateOn0: 'S2',
  },
  {
    state: 'S2',
    stateBoxOutput: 'Z = 0',
    decisionBoxCondition: 'X == 1 ?',
    nextStateOn1: 'S3',
    nextStateOn0: 'S0',
  },
  {
    state: 'S3',
    stateBoxOutput: 'Z = 0',
    decisionBoxCondition: 'X == 1 ?',
    conditionalOutputOn1: 'Z = 1 (Mealy) / S4 (Moore)',
    nextStateOn1: 'S4 / S1',
    nextStateOn0: 'S2',
  },
];
