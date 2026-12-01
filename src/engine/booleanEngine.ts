/**
 * Reusable Boolean & Logic Gate Engine
 * Mathematically correct digital logic operations and Truth Table generators.
 */

export type LogicGateType = 'AND' | 'OR' | 'NOT' | 'NAND' | 'NOR' | 'XOR' | 'XNOR';

export interface GateInfo {
  id: LogicGateType;
  name: string;
  symbol: string;
  expression: string;
  description: string;
  inputsCount: number;
}

export const GATES_INFO: Record<LogicGateType, GateInfo> = {
  AND: {
    id: 'AND',
    name: 'AND Gate',
    symbol: '∧ / ·',
    expression: 'Y = A · B',
    description: 'Outputs 1 (HIGH) only if all inputs are 1 (HIGH).',
    inputsCount: 2,
  },
  OR: {
    id: 'OR',
    name: 'OR Gate',
    symbol: '∨ / +',
    expression: 'Y = A + B',
    description: 'Outputs 1 (HIGH) if at least one input is 1 (HIGH).',
    inputsCount: 2,
  },
  NOT: {
    id: 'NOT',
    name: 'NOT Gate (Inverter)',
    symbol: '¬ / ¯',
    expression: 'Y = A\'',
    description: 'Inverts the single binary input: 0 becomes 1, and 1 becomes 0.',
    inputsCount: 1,
  },
  NAND: {
    id: 'NAND',
    name: 'NAND Gate',
    symbol: '↑',
    expression: 'Y = (A · B)\'',
    description: 'Universal gate: Complement of AND. Outputs 0 only when both inputs are 1.',
    inputsCount: 2,
  },
  NOR: {
    id: 'NOR',
    name: 'NOR Gate',
    symbol: '↓',
    expression: 'Y = (A + B)\'',
    description: 'Universal gate: Complement of OR. Outputs 1 only when all inputs are 0.',
    inputsCount: 2,
  },
  XOR: {
    id: 'XOR',
    name: 'XOR Gate (Exclusive OR)',
    symbol: '⊕',
    expression: 'Y = A ⊕ B = A\'B + AB\'',
    description: 'Outputs 1 when inputs are strictly different (odd parity).',
    inputsCount: 2,
  },
  XNOR: {
    id: 'XNOR',
    name: 'XNOR Gate (Equivalence)',
    symbol: '⊙',
    expression: 'Y = (A ⊕ B)\' = AB + A\'B\'',
    description: 'Outputs 1 when inputs are identical (even parity).',
    inputsCount: 2,
  },
};

/**
 * Calculates output of a logic gate with boolean values.
 */
export function calculateGate(type: LogicGateType, inputs: number[]): number {
  const [a = 0, b = 0] = inputs;
  switch (type) {
    case 'AND':
      return a === 1 && b === 1 ? 1 : 0;
    case 'OR':
      return a === 1 || b === 1 ? 1 : 0;
    case 'NOT':
      return a === 0 ? 1 : 0;
    case 'NAND':
      return !(a === 1 && b === 1) ? 1 : 0;
    case 'NOR':
      return !(a === 1 || b === 1) ? 1 : 0;
    case 'XOR':
      return a !== b ? 1 : 0;
    case 'XNOR':
      return a === b ? 1 : 0;
    default:
      return 0;
  }
}

/**
 * Generates truth table for a given logic gate.
 */
export function generateGateTruthTable(type: LogicGateType) {
  const info = GATES_INFO[type];
  if (info.inputsCount === 1) {
    return [
      { inputs: [0], output: calculateGate(type, [0]) },
      { inputs: [1], output: calculateGate(type, [1]) },
    ];
  }
  return [
    { inputs: [0, 0], output: calculateGate(type, [0, 0]) },
    { inputs: [0, 1], output: calculateGate(type, [0, 1]) },
    { inputs: [1, 0], output: calculateGate(type, [1, 0]) },
    { inputs: [1, 1], output: calculateGate(type, [1, 1]) },
  ];
}

/**
 * K-Map Solver Supporting 2, 3, and 4 variables for SOP & POS with Don't Cares
 */
export type KMapVariableCount = 2 | 3 | 4;

export interface KMapCell {
  minterm: number;
  binary: string;
  row: number;
  col: number;
  value: number | 'X'; // 0, 1, or 'X' for Don't Care
}

export interface KMapGroup {
  cells: number[]; // minterms included in group
  term: string; // e.g. "A'B"
  colorClass: string;
}

// Standard Gray code order for K-Map axes
export const GRAY_CODE_2 = ['0', '1'];
export const GRAY_CODE_4 = ['00', '01', '11', '10'];

export function getMintermIndex(varCount: KMapVariableCount, rowIdx: number, colIdx: number): number {
  if (varCount === 2) {
    // Row: A (0, 1), Col: B (0, 1)
    return rowIdx * 2 + colIdx;
  }
  if (varCount === 3) {
    // Row: A (0, 1), Col: BC (00, 01, 11, 10 -> 0, 1, 3, 2)
    const colVal = [0, 1, 3, 2][colIdx];
    return rowIdx * 4 + colVal;
  }
  // 4 variables
  // Row: AB (00, 01, 11, 10 -> 0, 1, 3, 2)
  // Col: CD (00, 01, 11, 10 -> 0, 1, 3, 2)
  const rowVal = [0, 1, 3, 2][rowIdx];
  const colVal = [0, 1, 3, 2][colIdx];
  return rowVal * 4 + colVal;
}

/**
 * Grouping and simplification algorithm for K-Map (2, 3, 4 variables)
 */
export function solveKMap(
  varCount: KMapVariableCount,
  minterms: Set<number>,
  dontCares: Set<number>,
  form: 'SOP' | 'POS' = 'SOP'
): { expression: string; groups: KMapGroup[]; steps: string[] } {
  const steps: string[] = [];
  const maxMinterms = Math.pow(2, varCount);
  const targetVal = form === 'SOP' ? 1 : 0;
  const activeMinterms = Array.from(minterms).filter((m) => m < maxMinterms);
  const activeDCs = Array.from(dontCares).filter((m) => m < maxMinterms);

  steps.push(`Variables: ${varCount} (${['A, B', 'A, B, C', 'A, B, C, D'][varCount - 2]})`);
  steps.push(`Target form: ${form} (Grouping ${targetVal === 1 ? '1s' : '0s'} with Don't Cares 'X')`);
  steps.push(`Specified minterms (${targetVal}): [${activeMinterms.sort((a,b)=>a-b).join(', ')}]`);
  if (activeDCs.length > 0) {
    steps.push(`Don't cares (X): [${activeDCs.sort((a,b)=>a-b).join(', ')}]`);
  }

  if (activeMinterms.length === 0) {
    return {
      expression: form === 'SOP' ? '0' : '1',
      groups: [],
      steps: [...steps, `No active minterms. Minimized output = ${form === 'SOP' ? '0' : '1'}`],
    };
  }

  if (activeMinterms.length + activeDCs.length === maxMinterms) {
    return {
      expression: form === 'SOP' ? '1' : '0',
      groups: [{ cells: Array.from({ length: maxMinterms }, (_, i) => i), term: '1', colorClass: 'border-cyan-400 bg-cyan-500/20' }],
      steps: [...steps, `All ${maxMinterms} cells are covered. Minimized output = ${form === 'SOP' ? '1' : '0'}`],
    };
  }

  const varNames = ['A', 'B', 'C', 'D'].slice(0, varCount);
  const allowedSet = new Set([...activeMinterms, ...activeDCs]);

  // Find candidate rects/groups of powers of 2: 16, 8, 4, 2, 1
  const candidateSizes = [16, 8, 4, 2, 1].filter((s) => s <= maxMinterms);
  const candidateGroups: { cells: number[]; term: string }[] = [];

  const rows = varCount === 2 ? 2 : varCount === 3 ? 2 : 4;
  const cols = varCount === 2 ? 2 : 4;

  const colorPalette = [
    'border-cyan-400 bg-cyan-500/20 text-cyan-300',
    'border-emerald-400 bg-emerald-500/20 text-emerald-300',
    'border-purple-400 bg-purple-500/20 text-purple-300',
    'border-amber-400 bg-amber-500/20 text-amber-300',
    'border-rose-400 bg-rose-500/20 text-rose-300',
    'border-blue-400 bg-blue-500/20 text-blue-300',
  ];

  function getTermForGroup(cells: number[]): string {
    const binaryList = cells.map((c) => c.toString(2).padStart(varCount, '0'));
    const termParts: string[] = [];

    for (let i = 0; i < varCount; i++) {
      const bit0 = binaryList[0][i];
      const isConsistent = binaryList.every((b) => b[i] === bit0);
      if (isConsistent) {
        const v = varNames[i];
        if (form === 'SOP') {
          termParts.push(bit0 === '1' ? v : `${v}'`);
        } else {
          // POS
          termParts.push(bit0 === '0' ? v : `${v}'`);
        }
      }
    }

    if (termParts.length === 0) return '1';
    if (form === 'SOP') {
      return termParts.join('');
    } else {
      return `(${termParts.join(' + ')})`;
    }
  }

  // Iterate rectangular sizes (h x w) that are powers of 2
  for (const size of candidateSizes) {
    for (let h = 1; h <= rows; h *= 2) {
      if (size % h !== 0) continue;
      const w = size / h;
      if (w > cols || (w !== 1 && w !== 2 && w !== 4)) continue;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const cells: number[] = [];
          let allAllowed = true;

          for (let dr = 0; dr < h; dr++) {
            for (let dc = 0; dc < w; dc++) {
              const rowIdx = (r + dr) % rows;
              const colIdx = (c + dc) % cols;
              const minterm = getMintermIndex(varCount, rowIdx, colIdx);
              if (!allowedSet.has(minterm)) {
                allAllowed = false;
                break;
              }
              cells.push(minterm);
            }
            if (!allAllowed) break;
          }

          if (allAllowed && cells.some((m) => minterms.has(m))) {
            const sorted = Array.from(new Set(cells)).sort((a, b) => a - b);
            const key = sorted.join(',');
            if (!candidateGroups.some((g) => g.cells.join(',') === key)) {
              candidateGroups.push({
                cells: sorted,
                term: getTermForGroup(sorted),
              });
            }
          }
        }
      }
    }
  }

  // Greedy Prime Implicant Cover
  const remainingMinterms = new Set(activeMinterms);
  const selectedGroups: KMapGroup[] = [];
  let colorIdx = 0;

  // Filter out redundant groups
  // Sort candidate groups by: covers most remaining minterms, then larger size
  while (remainingMinterms.size > 0 && candidateGroups.length > 0) {
    candidateGroups.sort((a, b) => {
      const aCoverage = a.cells.filter((m) => remainingMinterms.has(m)).length;
      const bCoverage = b.cells.filter((m) => remainingMinterms.has(m)).length;
      if (bCoverage !== aCoverage) return bCoverage - aCoverage;
      return b.cells.length - a.cells.length;
    });

    const best = candidateGroups[0];
    if (!best || best.cells.filter((m) => remainingMinterms.has(m)).length === 0) break;

    selectedGroups.push({
      cells: best.cells,
      term: best.term,
      colorClass: colorPalette[colorIdx % colorPalette.length],
    });
    colorIdx++;

    best.cells.forEach((m) => remainingMinterms.delete(m));
    candidateGroups.splice(0, 1);
  }

  steps.push(`Identified ${selectedGroups.length} optimal implicant group(s):`);
  selectedGroups.forEach((g, idx) => {
    steps.push(`  Group ${idx + 1} [Size ${g.cells.length}]: Cells m(${g.cells.join(',')}) -> Term: ${g.term}`);
  });

  const finalExpr =
    form === 'SOP'
      ? selectedGroups.map((g) => g.term).join(' + ') || '0'
      : selectedGroups.map((g) => g.term).join(' · ') || '1';

  steps.push(`Final Minimized ${form} Expression: Y = ${finalExpr}`);

  return {
    expression: finalExpr,
    groups: selectedGroups,
    steps,
  };
}
