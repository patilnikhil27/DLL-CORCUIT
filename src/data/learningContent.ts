export interface QuizQuestion {
  id: number;
  unit: string;
  question: string;
  options: string[];
  correctAnswer: number; // 0-indexed
  explanation: string;
}

export interface SolvedExample {
  id: number;
  title: string;
  unit: string;
  problem: string;
  solution: string[];
}

export interface VivaQuestion {
  id: number;
  question: string;
  answer: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    unit: 'Number Systems & Logic Gates',
    question: 'Which of the following logic gates are universally capable of implementing any Boolean function?',
    options: ['AND and OR', 'NAND and NOR', 'XOR and XNOR', 'NOT and AND'],
    correctAnswer: 1,
    explanation: 'NAND and NOR gates are universal gates because combinations of them alone can realize NOT, AND, and OR operations.',
  },
  {
    id: 2,
    unit: 'K-Map Minimization',
    question: 'In a 4-variable Karnaugh Map, a quad (group of 4 adjacent 1s) eliminates how many variables?',
    options: ['1 variable', '2 variables', '3 variables', '4 variables'],
    correctAnswer: 1,
    explanation: 'A group of size 2ⁿ eliminates n variables. A quad (2² = 4 cells) eliminates 2 variables from the product term.',
  },
  {
    id: 3,
    unit: 'Combinational Arithmetic',
    question: 'What correction value is added in IC 7483 BCD addition when the binary sum exceeds 9?',
    options: ['0011 (3)', '0110 (6)', '1001 (9)', '1100 (12)'],
    correctAnswer: 1,
    explanation: 'Valid BCD states range from 0000 to 1001 (0 to 9). When binary addition yields 10 to 19, adding 0110 (6) skips the 6 invalid 4-bit combinations (10 to 15) and triggers the correct BCD carry-out.',
  },
  {
    id: 4,
    unit: 'Sequential Circuits',
    question: 'What is the characteristic equation of a JK flip-flop?',
    options: ['Q(t+1) = J·Q\' + K\'·Q', 'Q(t+1) = J + K\'Q', 'Q(t+1) = J ⊕ Q', 'Q(t+1) = J·K + Q'],
    correctAnswer: 0,
    explanation: 'The characteristic equation of a JK flip-flop derived from its K-map is Q(t+1) = J·Q\' + K\'·Q.',
  },
  {
    id: 5,
    unit: 'State Machines',
    question: 'In a Mealy machine, the outputs depend upon:',
    options: [
      'Only the present state',
      'Both the present state and present input',
      'Only the previous state',
      'The clock frequency alone',
    ],
    correctAnswer: 1,
    explanation: 'By definition, Moore machine outputs depend strictly on the present state, whereas Mealy machine outputs depend on both the present state and present inputs.',
  },
  {
    id: 6,
    unit: 'Code Converters',
    question: 'What is the primary engineering advantage of Gray code over standard binary in rotary shaft encoders?',
    options: [
      'It has fewer bits',
      'Only one bit transitions between consecutive numbers, preventing spurious states',
      'It is a weighted code',
      'It is easier to add directly in ALU circuits',
    ],
    correctAnswer: 1,
    explanation: 'Gray code is a unit-distance code. Since only a single bit changes between consecutive states, intermediate reading errors during sensor transitions are completely eliminated.',
  },
];

export const SOLVED_EXAMPLES: SolvedExample[] = [
  {
    id: 1,
    title: 'BCD Adder Design for 7 + 8',
    unit: 'Arithmetic Logic',
    problem: 'Add two BCD numbers: A = 7 (0111) and B = 8 (1000) using IC 7483 adder.',
    solution: [
      'Step 1: Perform 4-bit binary addition: 0111₂ + 1000₂ = 1111₂ (15 in decimal).',
      'Step 2: Check invalid condition: Sum > 9, K = Cout + S3·S2 + S3·S1 = 0 + (1·1) + (1·1) = 1.',
      'Step 3: Add correction factor 0110₂ (6₁₀): 1111₂ + 0110₂ = 1 0101₂.',
      'Step 4: Tens digit (Carry) = 0001₂ (1), Units digit = 0101₂ (5). Final Result: 15.',
    ],
  },
  {
    id: 2,
    title: 'Binary to Gray Code Conversion for 1011₂',
    unit: 'Code Converters',
    problem: 'Convert binary code B = 1011 into Gray code G.',
    solution: [
      'G3 = B3 = 1',
      'G2 = B3 ⊕ B2 = 1 ⊕ 0 = 1',
      'G1 = B2 ⊕ B1 = 0 ⊕ 1 = 1',
      'G0 = B1 ⊕ B0 = 1 ⊕ 1 = 0',
      'Resulting Gray Code: 1110.',
    ],
  },
  {
    id: 3,
    title: 'Sequence Detector "1011" State Table Formulation',
    unit: 'State Machines',
    problem: 'Derive Moore state table for overlapping sequence detector of string 1011.',
    solution: [
      'S0: Reset / No match (Z=0)',
      'S1: Matched "1" (Z=0)',
      'S2: Matched "10" (Z=0)',
      'S3: Matched "101" (Z=0)',
      'S4: Matched "1011" (Z=1). Upon next bit: 1 transitions to S1, 0 transitions to S2 (overlapping prefix).',
    ],
  },
];

export const VIVA_QUESTIONS: VivaQuestion[] = [
  {
    id: 1,
    question: 'Why is Gray code called a unit-distance code?',
    answer: 'Because adjacent numbers differ in exactly one bit position, eliminating ambiguity during transitions in mechanical position encoders.',
  },
  {
    id: 2,
    question: 'What is the race-around condition in a JK flip-flop, and how is it resolved?',
    answer: 'When J=1, K=1 and clock pulse width tp is greater than the propagation delay Δt of the flip-flop, output toggles multiple times in one clock pulse. It is solved using Master-Slave JK flip-flops or edge-triggering.',
  },
  {
    id: 3,
    question: 'What is the difference between Johnson Counter and Ring Counter?',
    answer: 'An N-bit Ring counter has N states and recirculates a single 1. An N-bit Johnson (twisted ring) counter feeds the inverted output of the last flip-flop back to the first, producing 2N distinct states.',
  },
  {
    id: 4,
    question: 'What is the fan-out of a logic gate?',
    answer: 'Fan-out is the maximum number of standard logic inputs of the same IC family that the gate output can reliably drive without voltage degradation.',
  },
];
