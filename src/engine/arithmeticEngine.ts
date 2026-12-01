/**
 * Arithmetic Engine: Adders, Subtractors, and IC 7483 BCD Adder
 */

export interface AdderOutput {
  sum: number;
  carry: number;
  intermediateSteps: string[];
}

export interface SubtractorOutput {
  difference: number;
  borrow: number;
  intermediateSteps: string[];
}

export interface BCDAdditionResult {
  digit1: number;
  digit2: number;
  bin1: string; // 4-bit
  bin2: string; // 4-bit
  binarySum: number; // 0..18
  binarySumStr: string; // 5-bit
  needsCorrection: boolean;
  correctionTerm: string; // '0110' or '0000'
  finalBCDHigh: string; // 4-bit (tens digit)
  finalBCDLow: string; // 4-bit (units digit)
  decimalResult: number;
  carryOut: number;
  steps: string[];
}

export function calculateHalfAdder(a: number, b: number): AdderOutput {
  const sum = a ^ b;
  const carry = a & b;
  return {
    sum,
    carry,
    intermediateSteps: [
      `Sum (S) = A ⊕ B = ${a} ⊕ ${b} = ${sum}`,
      `Carry (C) = A · B = ${a} · ${b} = ${carry}`,
    ],
  };
}

export function calculateFullAdder(a: number, b: number, cin: number): AdderOutput {
  const sum1 = a ^ b;
  const carry1 = a & b;
  const finalSum = sum1 ^ cin;
  const carry2 = sum1 & cin;
  const finalCarry = carry1 | carry2;

  return {
    sum: finalSum,
    carry: finalCarry,
    intermediateSteps: [
      `Half Adder 1: S₁ = A ⊕ B = ${a} ⊕ ${b} = ${sum1}, C₁ = A · B = ${carry1}`,
      `Half Adder 2: S = S₁ ⊕ Cin = ${sum1} ⊕ ${cin} = ${finalSum}`,
      `C₂ = S₁ · Cin = ${sum1} · ${cin} = ${carry2}`,
      `Final Carry Out = C₁ + C₂ = ${carry1} + ${carry2} = ${finalCarry}`,
    ],
  };
}

export function calculateHalfSubtractor(a: number, b: number): SubtractorOutput {
  const diff = a ^ b;
  const notA = a === 0 ? 1 : 0;
  const borrow = notA & b;
  return {
    difference: diff,
    borrow,
    intermediateSteps: [
      `Difference (D) = A ⊕ B = ${a} ⊕ ${b} = ${diff}`,
      `Borrow (B) = A' · B = ${notA} · ${b} = ${borrow}`,
    ],
  };
}

export function calculateFullSubtractor(a: number, b: number, bin: number): SubtractorOutput {
  const diff1 = a ^ b;
  const notA = a === 0 ? 1 : 0;
  const borrow1 = notA & b;
  const finalDiff = diff1 ^ bin;
  const notDiff1 = diff1 === 0 ? 1 : 0;
  const borrow2 = notDiff1 & bin;
  const finalBorrow = borrow1 | borrow2;

  return {
    difference: finalDiff,
    borrow: finalBorrow,
    intermediateSteps: [
      `Stage 1: D₁ = A ⊕ B = ${a} ⊕ ${b} = ${diff1}, B₁ = A' · B = ${notA} · ${b} = ${borrow1}`,
      `Stage 2: D = D₁ ⊕ Bin = ${diff1} ⊕ ${bin} = ${finalDiff}`,
      `B₂ = (D₁)' · Bin = ${notDiff1} · ${bin} = ${borrow2}`,
      `Final Borrow = B₁ + B₂ = ${borrow1} + ${borrow2} = ${finalBorrow}`,
    ],
  };
}

/**
 * IC 7483 BCD Adder with 0110 correction logic
 * Detects sum > 9 or carry = 1, then adds 6 (0110_2)
 */
export function calculateBCDAdder(d1: number, d2: number, cin: number = 0): BCDAdditionResult {
  const digit1 = Math.max(0, Math.min(9, Math.floor(d1)));
  const digit2 = Math.max(0, Math.min(9, Math.floor(d2)));

  const bin1 = digit1.toString(2).padStart(4, '0');
  const bin2 = digit2.toString(2).padStart(4, '0');

  const binarySum = digit1 + digit2 + cin;
  const binarySumStr = binarySum.toString(2).padStart(5, '0');

  // IC 7483 correction condition:
  // K = Cout OR (S3 · S2) OR (S3 · S1)
  // Which corresponds to binarySum > 9 or binarySum >= 16
  const s3 = (binarySum >> 3) & 1;
  const s2 = (binarySum >> 2) & 1;
  const s1 = (binarySum >> 1) & 1;
  const kCout = binarySum >= 16 ? 1 : 0;

  const needsCorrection = kCout === 1 || (s3 === 1 && s2 === 1) || (s3 === 1 && s1 === 1);
  const carryOut = needsCorrection ? 1 : 0;
  const correctionTerm = needsCorrection ? '0110' : '0000';

  let adjustedSum = binarySum;
  if (needsCorrection) {
    adjustedSum = (binarySum + 6) & 0b1111; // 4-bit lower nibble
  }

  const finalBCDLow = (adjustedSum % 10).toString(2).padStart(4, '0');
  const finalBCDHigh = carryOut.toString(2).padStart(4, '0');
  const decimalResult = digit1 + digit2 + cin;

  const steps = [
    `Step 1: Input conversion to BCD (4-bit binary):`,
    `        Digit 1 = ${digit1} → ${bin1}₂`,
    `        Digit 2 = ${digit2} → ${bin2}₂`,
    `        Carry In = ${cin}`,
    `Step 2: Binary addition via IC 7483 (4-bit binary adder):`,
    `        ${bin1} + ${bin2} + ${cin} = ${binarySum} (Binary: ${binarySumStr}₂)`,
    `Step 3: Invalid BCD detection logic:`,
    `        Formula: Correction = K + S₃·S₂ + S₃·S₁`,
    `        K (Carry out > 15) = ${kCout}, S₃·S₂ = ${s3 & s2}, S₃·S₁ = ${s3 & s1}`,
    `        Result: ${needsCorrection ? 'Sum > 9. Invalid BCD state detected! Requires +0110 (6) correction.' : 'Sum ≤ 9. Valid BCD, no correction needed (+0000).'}`
  ];

  if (needsCorrection) {
    steps.push(
      `Step 4: BCD Correction applied:`,
      `        Binary sum: ${binarySumStr.slice(1)}₂ + Correction: 0110₂`,
      `        Adjusted lower nibble = ${finalBCDLow}₂ (${adjustedSum % 10}), Final Carry Out = ${carryOut}`,
      `        Final BCD Result: [${finalBCDHigh}] [${finalBCDLow}] = ${decimalResult}₁₀`
    );
  } else {
    steps.push(
      `Step 4: Final BCD result:`,
      `        Final BCD Result: [${finalBCDHigh}] [${finalBCDLow}] = ${decimalResult}₁₀`
    );
  }

  return {
    digit1,
    digit2,
    bin1,
    bin2,
    binarySum,
    binarySumStr,
    needsCorrection,
    correctionTerm,
    finalBCDHigh,
    finalBCDLow,
    decimalResult,
    carryOut,
    steps,
  };
}
