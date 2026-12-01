/**
 * Code Conversion Engine:
 * - Binary to Gray Code
 * - Gray to Binary Code
 * - BCD to Excess-3 Code
 * - Excess-3 to BCD Code
 */

export interface ConversionResult {
  inputBinary: string;
  outputBinary: string;
  inputDecimal?: number;
  outputDecimal?: number;
  steps: string[];
  formula: string;
  isValid: boolean;
  errorMessage?: string;
}

/**
 * Binary to Gray Code (4-bit default, expandable)
 * G3 = B3
 * G2 = B3 ⊕ B2
 * G1 = B2 ⊕ B1
 * G0 = B1 ⊕ B0
 */
export function binaryToGray(binStr: string): ConversionResult {
  const clean = binStr.replace(/[^01]/g, '').padStart(4, '0').slice(-4);
  const b = clean.split('').map((bit) => parseInt(bit, 10));

  const g = [
    b[0], // G3 = B3
    b[0] ^ b[1], // G2 = B3 ^ B2
    b[1] ^ b[2], // G1 = B2 ^ B1
    b[2] ^ b[3], // G0 = B1 ^ B0
  ];

  const outStr = g.join('');
  const steps = [
    `Input Binary B = B₃B₂B₁B₀ = ${clean}`,
    `G₃ = B₃ = ${b[0]}`,
    `G₂ = B₃ ⊕ B₂ = ${b[0]} ⊕ ${b[1]} = ${g[1]}`,
    `G₁ = B₂ ⊕ B₁ = ${b[1]} ⊕ ${b[2]} = ${g[2]}`,
    `G₀ = B₁ ⊕ B₀ = ${b[2]} ⊕ ${b[3]} = ${g[3]}`,
    `Gray Code Output G = ${outStr}`,
  ];

  return {
    inputBinary: clean,
    outputBinary: outStr,
    inputDecimal: parseInt(clean, 2),
    outputDecimal: parseInt(outStr, 2),
    steps,
    formula: 'G[i] = B[i] ⊕ B[i+1] (with MSB G[n-1] = B[n-1])',
    isValid: true,
  };
}

/**
 * Gray to Binary Code
 * B3 = G3
 * B2 = B3 ⊕ G2
 * B1 = B2 ⊕ G1
 * B0 = B1 ⊕ G0
 */
export function grayToBinary(grayStr: string): ConversionResult {
  const clean = grayStr.replace(/[^01]/g, '').padStart(4, '0').slice(-4);
  const g = clean.split('').map((bit) => parseInt(bit, 10));

  const b = [0, 0, 0, 0];
  b[0] = g[0];
  b[1] = b[0] ^ g[1];
  b[2] = b[1] ^ g[2];
  b[3] = b[2] ^ g[3];

  const outStr = b.join('');
  const steps = [
    `Input Gray Code G = G₃G₂G₁G₀ = ${clean}`,
    `B₃ = G₃ = ${g[0]}`,
    `B₂ = B₃ ⊕ G₂ = ${b[0]} ⊕ ${g[1]} = ${b[1]}`,
    `B₁ = B₂ ⊕ G₁ = ${b[1]} ⊕ ${g[2]} = ${b[2]}`,
    `B₀ = B₁ ⊕ G₀ = ${b[2]} ⊕ ${g[3]} = ${b[3]}`,
    `Binary Output B = ${outStr}`,
  ];

  return {
    inputBinary: clean,
    outputBinary: outStr,
    inputDecimal: parseInt(clean, 2),
    outputDecimal: parseInt(outStr, 2),
    steps,
    formula: 'B[i] = B[i+1] ⊕ G[i] (cascaded XOR)',
    isValid: true,
  };
}

/**
 * BCD to Excess-3 Code
 * XS3 = BCD + 0011 (3 in decimal)
 * Valid BCD: 0000 to 1001 (0 to 9)
 */
export function bcdToExcess3(bcdStr: string): ConversionResult {
  const clean = bcdStr.replace(/[^01]/g, '').padStart(4, '0').slice(-4);
  const decimal = parseInt(clean, 2);

  if (decimal > 9) {
    return {
      inputBinary: clean,
      outputBinary: '----',
      inputDecimal: decimal,
      steps: [
        `Input ${clean} represents decimal ${decimal}.`,
        `Error: BCD values must strictly be between 0 (0000) and 9 (1001). Values 10-15 are invalid BCD states.`,
      ],
      formula: 'XS3 = BCD + 3 (0011₂)',
      isValid: false,
      errorMessage: 'Invalid BCD input (must be 0-9)',
    };
  }

  const xs3Val = decimal + 3;
  const xs3Bin = xs3Val.toString(2).padStart(4, '0');

  // Logic equations for BCD (B3, B2, B1, B0) to XS3 (E3, E2, E1, E0):
  // E0 = B0'
  // E1 = B1'B0' + B1B0 = (B1 ⊙ B0)
  // E2 = B2'B1 + B2'B0 + B2B1'B0' = B2 ⊕ (B1 + B0)
  // E3 = B3 + B2(B1 + B0) = B3 + B2B1 + B2B0
  const b = clean.split('').map((x) => parseInt(x, 10));
  const steps = [
    `Input BCD = ${clean}₂ (Decimal: ${decimal})`,
    `Rule: Add 0011₂ (3₁₀) to each BCD digit.`,
    `Calculation: ${clean}₂ + 0011₂ = ${xs3Bin}₂ (${xs3Val}₁₀)`,
    `Boolean Minimized Equations:`,
    `  E₀ = B₀' = ${b[3] === 0 ? 1 : 0}`,
    `  E₁ = (B₁ ⊙ B₀) = ${b[2] === b[3] ? 1 : 0}`,
    `  E₂ = B₂ ⊕ (B₁ + B₀) = ${b[1] ^ (b[2] | b[3])}`,
    `  E₃ = B₃ + B₂(B₁ + B₀) = ${b[0] | (b[1] & (b[2] | b[3]))}`,
    `Resulting Excess-3 code: ${xs3Bin}`,
  ];

  return {
    inputBinary: clean,
    outputBinary: xs3Bin,
    inputDecimal: decimal,
    outputDecimal: xs3Val,
    steps,
    formula: 'Excess-3 = BCD + 3 (0011₂)',
    isValid: true,
  };
}

/**
 * Excess-3 to BCD Code
 * BCD = XS3 - 0011 (3 in decimal)
 * Valid Excess-3: 0011 (3) to 1100 (12)
 */
export function excess3ToBCD(xs3Str: string): ConversionResult {
  const clean = xs3Str.replace(/[^01]/g, '').padStart(4, '0').slice(-4);
  const decimal = parseInt(clean, 2);

  if (decimal < 3 || decimal > 12) {
    return {
      inputBinary: clean,
      outputBinary: '----',
      inputDecimal: decimal,
      steps: [
        `Input ${clean} represents decimal ${decimal}.`,
        `Error: Valid Excess-3 codes range from 0011₂ (3) to 1100₂ (12).`,
        `States 0-2 and 13-15 are illegal/unmapped in Excess-3.`,
      ],
      formula: 'BCD = XS3 - 3 (0011₂)',
      isValid: false,
      errorMessage: 'Invalid Excess-3 input (valid range: 3 to 12)',
    };
  }

  const bcdVal = decimal - 3;
  const bcdBin = bcdVal.toString(2).padStart(4, '0');

  const steps = [
    `Input Excess-3 = ${clean}₂ (Decimal: ${decimal})`,
    `Rule: Subtract 0011₂ (3₁₀) from Excess-3 digit.`,
    `Calculation: ${clean}₂ - 0011₂ = ${bcdBin}₂ (${bcdVal}₁₀)`,
    `Resulting BCD code: ${bcdBin}`,
  ];

  return {
    inputBinary: clean,
    outputBinary: bcdBin,
    inputDecimal: decimal,
    outputDecimal: bcdVal,
    steps,
    formula: 'BCD = XS3 - 3 (0011₂)',
    isValid: true,
  };
}
