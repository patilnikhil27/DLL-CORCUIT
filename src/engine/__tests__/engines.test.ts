import { describe, it, expect } from 'vitest';
import { calculateGate, generateGateTruthTable, solveKMap } from '../booleanEngine';
import { calculateHalfAdder, calculateFullAdder, calculateHalfSubtractor, calculateFullSubtractor, calculateBCDAdder } from '../arithmeticEngine';
import { binaryToGray, grayToBinary, bcdToExcess3, excess3ToBCD } from '../conversionEngine';
import { computeNextFlipFlopState, createInitialRegisterState, clockRegister } from '../sequentialEngine';
import { createInitialCounterState, clockCounter } from '../counterEngine';
import { createInitialFSMState, stepFSM } from '../stateMachineEngine';

describe('Digital Logic Lab Core Engines Test Suite', () => {
  describe('Boolean & Gate Engine', () => {
    it('accurately evaluates all 7 standard logic gates', () => {
      expect(calculateGate('AND', [1, 1])).toBe(1);
      expect(calculateGate('AND', [1, 0])).toBe(0);
      expect(calculateGate('OR', [0, 0])).toBe(0);
      expect(calculateGate('OR', [0, 1])).toBe(1);
      expect(calculateGate('NOT', [0])).toBe(1);
      expect(calculateGate('NOT', [1])).toBe(0);
      expect(calculateGate('NAND', [1, 1])).toBe(0);
      expect(calculateGate('NAND', [1, 0])).toBe(1);
      expect(calculateGate('NOR', [0, 0])).toBe(1);
      expect(calculateGate('NOR', [0, 1])).toBe(0);
      expect(calculateGate('XOR', [1, 0])).toBe(1);
      expect(calculateGate('XOR', [1, 1])).toBe(0);
      expect(calculateGate('XNOR', [1, 1])).toBe(1);
      expect(calculateGate('XNOR', [1, 0])).toBe(0);
    });

    it('generates correct truth table for XOR gate', () => {
      const tt = generateGateTruthTable('XOR');
      expect(tt).toHaveLength(4);
      expect(tt[0].output).toBe(0);
      expect(tt[1].output).toBe(1);
      expect(tt[2].output).toBe(1);
      expect(tt[3].output).toBe(0);
    });

    it('solves 3-variable K-Map correctly with Don\'t Care', () => {
      // minterms: 0, 1, 2, 5; don't care: 3
      const result = solveKMap(3, new Set([0, 1, 2, 5]), new Set([3]), 'SOP');
      expect(result.groups.length).toBeGreaterThan(0);
      expect(result.expression).toBeDefined();
    });
  });

  describe('Arithmetic Engine', () => {
    it('calculates Half Adder and Full Adder', () => {
      const ha = calculateHalfAdder(1, 1);
      expect(ha.sum).toBe(0);
      expect(ha.carry).toBe(1);

      const fa = calculateFullAdder(1, 1, 1);
      expect(fa.sum).toBe(1);
      expect(fa.carry).toBe(1);
    });

    it('calculates Half Subtractor and Full Subtractor', () => {
      const hs = calculateHalfSubtractor(0, 1);
      expect(hs.difference).toBe(1);
      expect(hs.borrow).toBe(1);

      const fs = calculateFullSubtractor(0, 1, 1);
      expect(fs.difference).toBe(0);
      expect(fs.borrow).toBe(1);
    });

    it('executes IC 7483 BCD Adder with 0110 correction', () => {
      // Test example 1: 7 + 8 = 15
      const ex1 = calculateBCDAdder(7, 8);
      expect(ex1.binarySum).toBe(15);
      expect(ex1.needsCorrection).toBe(true);
      expect(ex1.carryOut).toBe(1);
      expect(ex1.decimalResult).toBe(15);

      // Test example 2: 9 + 9 = 18
      const ex2 = calculateBCDAdder(9, 9);
      expect(ex2.binarySum).toBe(18);
      expect(ex2.needsCorrection).toBe(true);
      expect(ex2.carryOut).toBe(1);
      expect(ex2.decimalResult).toBe(18);

      // Test example 3: 5 + 3 = 8
      const ex3 = calculateBCDAdder(5, 3);
      expect(ex3.binarySum).toBe(8);
      expect(ex3.needsCorrection).toBe(false);
      expect(ex3.carryOut).toBe(0);
      expect(ex3.decimalResult).toBe(8);
    });
  });

  describe('Code Conversion Engine', () => {
    it('converts Binary to Gray and Gray to Binary correctly', () => {
      const grayRes = binaryToGray('1010');
      expect(grayRes.outputBinary).toBe('1111');

      const binRes = grayToBinary('1111');
      expect(binRes.outputBinary).toBe('1010');
    });

    it('converts BCD to Excess-3 and Excess-3 to BCD with validation', () => {
      // 5 (0101) + 3 = 8 (1000)
      const xs3 = bcdToExcess3('0101');
      expect(xs3.isValid).toBe(true);
      expect(xs3.outputBinary).toBe('1000');

      const bcd = excess3ToBCD('1000');
      expect(bcd.isValid).toBe(true);
      expect(bcd.outputBinary).toBe('0101');

      // Invalid BCD (12 = 1100)
      const invalidBcd = bcdToExcess3('1100');
      expect(invalidBcd.isValid).toBe(false);
    });
  });

  describe('Sequential Engine', () => {
    it('computes Flip-Flop transitions correctly', () => {
      // JK toggle
      const jkToggle = computeNextFlipFlopState('JK', { J: 1, K: 1 }, 0);
      expect(jkToggle.nextQ).toBe(1);

      // SR reset
      const srReset = computeNextFlipFlopState('SR', { S: 0, R: 1 }, 1);
      expect(srReset.nextQ).toBe(0);

      // SR invalid condition
      const srInvalid = computeNextFlipFlopState('SR', { S: 1, R: 1 }, 0);
      expect(srInvalid.isInvalid).toBe(true);
    });

    it('simulates 4-bit Shift Register', () => {
      let reg = createInitialRegisterState();
      reg = clockRegister(reg, 'SISO', { serialIn: 1 });
      expect(reg.bits).toEqual([1, 0, 0, 0]);

      reg = clockRegister(reg, 'SISO', { serialIn: 0 });
      expect(reg.bits).toEqual([0, 1, 0, 0]);
    });
  });

  describe('Counter Engine', () => {
    it('advances 4-bit binary counter correctly', () => {
      let counter = createInitialCounterState('SYNCHRONOUS');
      counter = clockCounter(counter);
      expect(counter.decimalValue).toBe(1);
      counter = clockCounter(counter);
      expect(counter.decimalValue).toBe(2);
    });

    it('advances Ring and Johnson counters', () => {
      let ring = createInitialCounterState('RING');
      expect(ring.bits).toEqual([1, 0, 0, 0]);
      ring = clockCounter(ring);
      expect(ring.bits).toEqual([0, 1, 0, 0]);

      let johnson = createInitialCounterState('JOHNSON');
      expect(johnson.bits).toEqual([0, 0, 0, 0]);
      johnson = clockCounter(johnson);
      expect(johnson.bits).toEqual([1, 0, 0, 0]);
    });
  });

  describe('State Machine Engine (Sequence Detector 1011)', () => {
    it('detects sequence 1011 using Moore Machine', () => {
      let fsm = createInitialFSMState('MOORE');
      // Feed: 1, 0, 1, 1
      fsm = stepFSM(fsm, 1);
      expect(fsm.currentState).toBe('S1');
      fsm = stepFSM(fsm, 0);
      expect(fsm.currentState).toBe('S2');
      fsm = stepFSM(fsm, 1);
      expect(fsm.currentState).toBe('S3');
      fsm = stepFSM(fsm, 1);
      expect(fsm.currentState).toBe('S4');
      expect(fsm.output).toBe(1);
    });

    it('detects sequence 1011 using Mealy Machine', () => {
      let fsm = createInitialFSMState('MEALY');
      fsm = stepFSM(fsm, 1);
      fsm = stepFSM(fsm, 0);
      fsm = stepFSM(fsm, 1);
      fsm = stepFSM(fsm, 1);
      expect(fsm.output).toBe(1);
    });
  });
});
