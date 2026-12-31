import { ExamPaperMeta, ExamSection, QuestionSolution } from '../types/exam';

const dldJan2026Questions: QuestionSolution[] = [
  {
    id: 'dld26-q1',
    number: 'Q1',
    title: 'Number Conversions, 1’s Complement Subtraction & Gate Reduction',
    topic: 'Number Systems & Boolean Algebra',
    totalMarks: 6,
    parts: [
      {
        label: '1(a)',
        marks: 2,
        question: 'Convert $(63.4)_8$ to decimal, hexadecimal, BCD, and 6311 weighted code.',
        answerMarkdown: [
          '**1. Octal $(63.4)_8$ to Decimal:**',
          '$$(63.4)_8 = 6 \\times 8^1 + 3 \\times 8^0 + 4 \\times 8^{-1} = 48 + 3 + 0.5 = (51.5)_{10}$$',
          '**2. Octal to Binary & Hexadecimal:**',
          '- Expand each octal digit into 3 binary bits: $(63.4)_8 = 110\\ 011\\ .\\ 100_2 = (110011.100)_2$.',
          '- Group into 4 bits around the radix point: $0011\\ 0011\\ .\\ 1000_2 = (33.8)_{16}$.',
          '**3. Decimal $(51.5)_{10}$ to BCD (8421):**',
          '- Encode each decimal digit independently: $5 \\to 0101,\\ 1 \\to 0001,\\ 5 \\to 0101$.',
          '- $\\text{BCD} = (0101\\ 0001\\ .\\ 0101)_{\\text{BCD}}$.',
          '**4. Decimal $(51.5)_{10}$ to 6311 Code (weights $6,3,1,1$):**',
          '- Digit $5 = 0(6)+1(3)+1(1)+1(1) \\to 0111$.',
          '- Digit $1 = 0(6)+0(3)+1(1)+0(1) \\to 0010$ (equivalently $0001$).',
          '- $\\text{6311 Code} = (0111\\ 0010\\ .\\ 0111)_{6311}$.',
        ].join('\n\n'),
      },
      {
        label: '1(b)',
        marks: 2,
        question: 'Subtract $A - B$ using 1’s complement where $A=(1010)_2$ and $B=(101010)_2$.',
        answerMarkdown: [
          '- Equalize bit widths to 6 bits: $A = 001010_2\\ (10_{10})$, $B = 101010_2\\ (42_{10})$.',
          '- Take the 1’s complement of $B$: $\\overline{B} = 010101_2$.',
          '- Add $A + \\overline{B}$:',
          '$$001010_2 + 010101_2 = 011111_2$$',
          '- Since there is **no end-around carry**, the result is negative. Take the 1’s complement of $011111_2$ and prefix a minus sign:',
          '$$A - B = -(100000)_2 = (-32)_{10}$$',
        ].join('\n\n'),
      },
      {
        label: '1(c)',
        marks: 2,
        question: 'Reduce $[(A\' + B\')\' + (A\'B\'C)\' + C\'D]\'$ using Boolean algebra.',
        answerMarkdown: [
          '$$',
          '\\begin{aligned}',
          'F &= \\left[(A\' + B\')\' + (A\'B\'C)\' + C\'D\\right]\' \\\\',
          '  &= \\left[AB + (A + B + C\') + C\'D\\right]\' && \\text{(DeMorgan’s Law)} \\\\',
          '  &= \\left[(A + AB) + B + (C\' + C\'D)\\right]\' \\\\',
          '  &= (A + B + C\')\' && \\text{(Absorption Law: } X + XY = X\\text{)} \\\\',
          '  &= A\'B\'C',
          '\\end{aligned}',
          '$$',
        ].join('\n'),
      },
    ],
  },
  {
    id: 'dld26-q2',
    number: 'Q2',
    title: 'Two-Gate Simplification, Consensus Theorem & Circuit Analysis',
    topic: 'Boolean Theorems & Logic Gates',
    totalMarks: 6,
    parts: [
      {
        label: '2(a)',
        marks: 2,
        question: 'Simplify $F = ABC + A\'BC + AB\'C + ABC\'$ using 1 OR gate and three 2-input AND gates.',
        answerMarkdown: [
          '$$',
          '\\begin{aligned}',
          'F &= (ABC + A\'BC) + (ABC + AB\'C) + (ABC + ABC\') \\quad (\\text{since } ABC = ABC+ABC+ABC) \\\\',
          '  &= BC(A + A\') + AC(B + B\') + AB(C + C\') \\\\',
          '  &= AB + BC + AC',
          '\\end{aligned}',
          '$$',
          '',
          'Realization uses **three 2-input AND gates** forming $AB, BC, AC$ and **one 3-input OR gate** summing them (majority function).',
        ].join('\n'),
      },
      {
        label: '2(b)',
        marks: 2,
        question: 'Prove the Consensus Theorem: $XY + YZ + X\'Z = XY + X\'Z$.',
        answerMarkdown: [
          '$$',
          '\\begin{aligned}',
          '\\text{LHS} &= XY + YZ(X + X\') + X\'Z \\\\',
          '             &= XY + XYZ + X\'YZ + X\'Z \\\\',
          '             &= XY(1 + Z) + X\'Z(Y + 1) \\\\',
          '             &= XY(1) + X\'Z(1) = XY + X\'Z = \\text{RHS}',
          '\\end{aligned}',
          '$$',
        ].join('\n'),
      },
      {
        label: '2(c)',
        marks: 2,
        question: 'Derive and simplify the output $F$ of the given multi-level AND/OR gate network with inputs $A,B,C,D$.',
        answerMarkdown: [
          '- Upper path: $A$ and $B$ enter an AND gate giving $AB$, which feeds an OR gate with $C$ to produce $(AB + C)$.',
          '- Middle AND gate multiplies $(AB + C)$ with $D$: $T_1 = (AB + C)D$.',
          '- Lower OR path combines $AB + C$ with $D$: $T_2 = AB + C + D$.',
          '- Final OR gate sums $T_1$ and $T_2$:',
          '$$F = (AB + C)D + (AB + C + D) = (AB + C)(D + 1) + D = AB + C + D$$',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'dld26-q3',
    number: 'Q3',
    title: 'Canonical Forms, Complement & Algebraic Minimization',
    topic: 'Canonical Forms & Complements',
    totalMarks: 6,
    parts: [
      {
        label: '3(a)',
        marks: 2,
        question: 'Express $f(a,b,c) = a(b + c\')$ in all four standard/canonical forms (SOP, POS, Minterms, Maxterms).',
        answerMarkdown: [
          '- **Standard SOP:** $f = ab + ac\'$.',
          '- **Canonical SOP ($\\sum m$):** Expand missing literals:',
          '  - $ab = ab(c+c\') = abc + abc\' = m_7 + m_6$',
          '  - $ac\' = a(b+b\')c\' = abc\' + ab\'c\' = m_6 + m_4$',
          '  - $f(a,b,c) = a b\' c\' + a b c\' + a b c = \\sum m(4, 6, 7)$',
          '- **Standard POS:** $f = a(b+c\')$.',
          '- **Canonical POS ($\\prod M$):** Remaining indices $\\{0,1,2,3,5\\}$:',
          '  - $f(a,b,c) = \\prod M(0, 1, 2, 3, 5) = (a+b+c)(a+b+c\')(a+b\'+c)(a+b\'+c\')(a\'+b+c\')$',
        ].join('\n\n'),
      },
      {
        label: '3(b)',
        marks: 2,
        question: 'Find the complement of $F = AB\'C + (A\' + B + D)(ABD\' + B\')$.',
        answerMarkdown: [
          'First simplify inside the parentheses: $(ABD\' + B\') = B\' + AD\'$.',
          '',
          'Thus:',
          '',
          '$$F = AB\'C + (A\' + B + D)(B\' + AD\')$$',
          '',
          'Take the complement via DeMorgan’s Theorem ($+$ swaps with $\\cdot$, literals complement):',
          '',
          '$$',
          '\\begin{aligned}',
          'F\' &= (A\' + B + C\') \\cdot \\left[ (A\' + B + D)\' + (B\' + AD\')\' \\right] \\\\',
          '   &= (A\' + B + C\') \\cdot \\left[ A B\' D\' + B(A\' + D) \\right]',
          '\\end{aligned}',
          '$$',
        ].join('\n'),
      },
      {
        label: '3(c)',
        marks: 2,
        question: 'Simplify $F(W,X,Y,Z) = WX + XY + X\'Z\' + WY\'Z\'$ to minimum SOP.',
        answerMarkdown: [
          '- Expand or inspect on a 4-variable K-map:',
          '  - $WX \\to m_{12}, m_{13}, m_{14}, m_{15}$',
          '  - $XY \\to m_6, m_7, m_{14}, m_{15}$',
          '  - $X\'Z\' \\to m_0, m_2, m_8, m_{10}$',
          '  - $WY\'Z\' \\to m_8, m_{12}$',
          '- Notice $m_8 = W X\' Y\' Z\'$ is already inside $X\'Z\'$, and $m_{12} = W X Y\' Z\'$ is already inside $WX$!',
          '- Therefore $WY\'Z\'$ is redundant:',
          '$$F = WX + XY + X\'Z\'$$',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'dld26-q4',
    number: 'Q4',
    title: 'K-Map Minimization, Minimum NOR Realization & Full Subtractor',
    topic: 'Karnaugh Maps & Gate Networks',
    totalMarks: 6,
    parts: [
      {
        label: '4(a)',
        marks: 2,
        question: 'Minimize $F(A,B,C,D) = \\sum m(0,1,2,5,8,9,10)$ using K-map.',
        answerMarkdown: [
          '- Corner quad $\\{m_0, m_2, m_8, m_{10}\\} \\implies B\'D\'$.',
          '- Vertical/wrap quad $\\{m_0, m_1, m_8, m_9\\} \\implies B\'C\'$.',
          '- Remaining minterm $m_5\\ (0101)$ pairs with $m_1\\ (0001)$: $\\{m_1, m_5\\} \\implies A\'C\'D$.',
          '$$F = B\'D\' + B\'C\' + A\'C\'D$$',
        ].join('\n\n'),
      },
      {
        label: '4(b)',
        marks: 2,
        question: 'Realize $F(A,B,C,D) = \\sum m(3,4,5,6,7,11,15)$ with minimum 2-input NOR gates.',
        answerMarkdown: [
          '- Plotting 1s on a 4-variable K-map gives quad $\\{4,5,6,7\\} \\to A\'B$ and quad $\\{3,7,11,15\\} \\to CD$, so $F = A\'B + CD$.',
          '- Convert each product term into 2-input NOR form ($X \\cdot Y = (X\' + Y\')\'$):',
          '$$F = A\'B + CD = \\left[ \\left( (A + B\')\' + (C\' + D\')\' \\right)\' \\right]\'$$',
          '- **2-input NOR realization (7 gates):** use three NOR gates as inverters for $B\', C\', D\'$; two NOR gates for $(A+B\')\' = A\'B$ and $(C\'+D\')\' = CD$; and two NOR gates in cascade as an OR gate to output $A\'B + CD$.',
        ].join('\n\n'),
      },
      {
        label: '4(c)',
        marks: 2,
        question: 'Design a Full Subtractor using minimum number of basic gates.',
        answerMarkdown: [
          'For inputs $X$ (minuend), $Y$ (subtrahend), $B_{\\text{in}}$ (borrow-in):',
          '',
          '- **Difference:** $D = X \\oplus Y \\oplus B_{\\text{in}}$',
          '- **Borrow-out:** $B_{\\text{out}} = X\'Y + (X \\oplus Y)\' B_{\\text{in}}$',
          '',
          '| $X$ | $Y$ | $B_{\\text{in}}$ | $D$ | $B_{\\text{out}}$ |',
          '|---|---|---|---|---|',
          '| 0 | 0 | 0 | 0 | 0 |',
          '| 0 | 0 | 1 | 1 | 1 |',
          '| 0 | 1 | 0 | 1 | 1 |',
          '| 0 | 1 | 1 | 0 | 1 |',
          '| 1 | 0 | 0 | 1 | 0 |',
          '| 1 | 0 | 1 | 0 | 0 |',
          '| 1 | 1 | 0 | 0 | 0 |',
          '| 1 | 1 | 1 | 1 | 1 |',
          '',
          '- Using **2 half-subtractors + 1 OR gate** (2 XOR, 2 NOT, 2 AND, 1 OR = 7 basic gates, or 9 NAND gates).',
        ].join('\n'),
      },
    ],
  },
  {
    id: 'dld26-q5',
    number: 'Q5',
    title: 'Quine-McCluskey, Prime Implicant Chart & Map-Entered Variables',
    topic: 'Tabular & MEV Minimization',
    totalMarks: 6,
    parts: [
      {
        label: '5(a)',
        marks: 2,
        question: 'Minimize $F(A,B,C) = \\sum m(0,1,2,6,7)$ using the Quine-McCluskey method.',
        answerMarkdown: [
          '| Group (1s) | Minterm | Binary | Combine Step 1 | Prime Implicant |',
          '|---|---|---|---|---|',
          '| 0 | $m_0$ | $000$ | $(0,1): 00-$ | $P_1 = A\'B\'$ (EPI) |',
          '| 1 | $m_1$ | $001$ | $(0,2): 0-0$ | $P_2 = A\'C\'$ |',
          '| 1 | $m_2$ | $010$ | $(2,6): -10$ | $P_3 = BC\'$ |',
          '| 2 | $m_6$ | $110$ | $(6,7): 11-$ | $P_4 = AB$ (EPI) |',
          '| 3 | $m_7$ | $111$ | — | — |',
          '',
          '- $m_1$ is covered solely by $A\'B\'$ (EPI); $m_7$ is covered solely by $AB$ (EPI).',
          '- Remaining minterm $m_2$ requires either $A\'C\'$ or $BC\'$.',
          '',
          '$$F = A\'B\' + AB + A\'C\' \\quad (\\text{or } A\'B\' + AB + BC\')$$',
        ].join('\n'),
      },
      {
        label: '5(b)',
        marks: 2,
        question: 'Solve the given Prime Implicant Table for minterms $\\{0,1,2,5,6,7,8,9,10,14\\}$.',
        answerMarkdown: [
          'Rows given: $b\'c\'(0,1,8,9)$, $b\'d\'(0,2,8,10)$, $cd\'(2,6,10,14)$, $a\'c\'d(1,5)$, $a\'bd(5,7)$, $a\'bc(6,7)$.',
          '1. **Essential PIs:**',
          '   - Column $8$ and $9$ are covered only by $b\'c\'$? Check: $8$ is in $b\'c\'$ and $b\'d\'$; $9$ is **only** in $b\'c\'$ $\\implies$ **$b\'c\'$ is Essential** (covers $0,1,8,9$).',
          '   - Column $14$ is covered **only** by $cd\'$ $\\implies$ **$cd\'$ is Essential** (covers $2,6,10,14$).',
          '2. **Remaining uncovered columns:** $\\{5, 7\\}$.',
          '3. Among remaining rows, $a\'bd(5,7)$ covers **both** $5$ and $7$ in one term (dominates $a\'c\'d(1,5)$ and $a\'bc(6,7)$ after removing covered columns).',
          '$$F = b\'c\' + cd\' + a\'bd$$',
        ].join('\n\n'),
      },
      {
        label: '5(c)',
        marks: 2,
        question: 'Use MEV technique to minimize $F(A,B,C,D,E) = \\sum m(0,4,5,7,9) + \\sum d(6,11) + E(m_1 + m_{15})$.',
        answerMarkdown: [
          '1. **Pass 1 ($E=0$):** Map 1s at $\\{0,4,5,7,9\\}$ and don’t-cares at $\\{6,11\\}$:',
          '   - Quad $\\{4,5,6,7\\} \\to A\'B$',
          '   - Pair $\\{0,4\\} \\to A\'C\'D\'$',
          '   - Pair $\\{9,11\\} \\to AB\'D$ (using $d_{11}$)',
          '2. **Pass 2 ($E$ entries):** Set cells with $1$ from Pass 1 as don’t-cares $\\{0,4,5,7,9,6,11\\}$, keeping $E$ at $m_1, m_{15}$:',
          '   - Group $m_1$ with $\\{d_0, d_4, d_5\\} \\implies E \\cdot A\'C\'$ (since $0000,0001,0100,0101$).',
          '   - Group $m_{15}$ with $d_{11}$ $\\implies E \\cdot ACD$ (or with $d_7$ $\\implies E \\cdot BCD$).',
          '$$F = A\'B + A\'C\'D\' + AB\'D + E(A\'C\' + ACD)$$',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'dld26-q6',
    number: 'Q6',
    title: 'MUX, Decoder & ROM Combinational Design',
    topic: 'MSI Combinational Blocks',
    totalMarks: 6,
    parts: [
      {
        label: '6(a)',
        marks: 2,
        question: 'Implement $F(w,x,y,z) = \\sum m(1,2,3,6,7,14) + d(8,9,15)$ using a 4:1 MUX.',
        answerMarkdown: [
          'Let select lines be $S_1 = w,\\ S_0 = x$, and inputs $I_0, I_1, I_2, I_3$ functions of $(y,z)$:',
          '- $I_0\\ (wx=00, m_{0..3})$: 1 at $1,2,3 \\implies y + z$',
          '- $I_1\\ (wx=01, m_{4..7})$: 1 at $6,7 \\implies y$',
          '- $I_2\\ (wx=10, m_{8..11})$: $d$ at $8,9$, 0 at $10,11 \\implies 0$',
          '- $I_3\\ (wx=11, m_{12..15})$: 1 at $14$, $d$ at $15 \\implies y$',
          'Connect $I_0 = y+z,\\ I_1 = y,\\ I_2 = 0,\\ I_3 = y$ to the 4:1 MUX.',
        ].join('\n\n'),
      },
      {
        label: '6(b)',
        marks: 2,
        question: 'Realize $F_1 = A\'B + BC$ and $F_2 = \\sum m(0,2,3,7)$ using a 3-to-8 decoder and external gates.',
        answerMarkdown: [
          '- Expand $F_1(A,B,C)$ to minterms:',
          '  - $A\'B(C+C\') + (A+A\')BC = A\'BC\' + A\'BC + ABC = \\sum m(2, 3, 7)$',
          '- Already given $F_2 = \\sum m(0, 2, 3, 7)$.',
          '- Using an active-high **3:8 decoder**:',
          '  - $F_1 = \\text{OR}(Y_2, Y_3, Y_7)$ (notice $Y_2+Y_3+Y_7$ can be shared with $F_2$!)',
          '  - $F_2 = \\text{OR}(Y_0, F_1) = \\text{OR}(Y_0, Y_2, Y_3, Y_7)$.',
        ].join('\n\n'),
      },
      {
        label: '6(c)',
        marks: 2,
        question: 'Implement $f_1=\\sum m(0,1,5,7),\\ f_2=ab\'+c,\\ f_3=(a+b)(b+c\')$ using a ROM.',
        answerMarkdown: [
          '- Express $f_2$ and $f_3$ in minterms of $(a,b,c)$:',
          '  - $f_1 = \\sum m(0,1,5,7)$',
          '  - $f_2 = ab\' + c = \\sum m(1,3,4,5,7)$',
          '  - $f_3 = (a+b)(b+c\') = b + ac\' = \\sum m(2,3,4,6,7)$',
          '- **ROM Size:** $2^3 \\times 3 = 8 \\times 3$-bit ROM (3 address lines $a,b,c$; 3 data outputs $f_1,f_2,f_3$).',
          '',
          '| Address ($a\\ b\\ c$) | $f_1$ | $f_2$ | $f_3$ |',
          '|---|---|---|---|',
          '| 000 ($m_0$) | 1 | 0 | 0 |',
          '| 001 ($m_1$) | 1 | 1 | 0 |',
          '| 010 ($m_2$) | 0 | 0 | 1 |',
          '| 011 ($m_3$) | 0 | 1 | 1 |',
          '| 100 ($m_4$) | 0 | 1 | 1 |',
          '| 101 ($m_5$) | 1 | 1 | 0 |',
          '| 110 ($m_6$) | 0 | 0 | 1 |',
          '| 111 ($m_7$) | 1 | 1 | 1 |',
        ].join('\n'),
      },
    ],
  },
  {
    id: 'dld26-q7',
    number: 'Q7',
    title: 'PLA Design, Gated JK Flip-Flop & 3-Bit LFSR',
    topic: 'PLDs & Latches/Flip-Flops',
    totalMarks: 6,
    parts: [
      {
        label: '7(a)',
        marks: 2,
        question: 'Implement $X=AB\'D+A\'C\'+BC+C\'D\',\\ Y=A\'C\'+AC+C\'D\',\\ Z=CD+A\'C\'+AB\'$ using a PLA.',
        answerMarkdown: [
          'List unique product terms shared across outputs $X,Y,Z$:',
          '',
          '| Product Term | $A$ | $B$ | $C$ | $D$ | $X$ | $Y$ | $Z$ |',
          '|---|---|---|---|---|---|---|---|',
          '| $P_1 = A\'C\'$ | 0 | – | 0 | – | 1 | 1 | 1 |',
          '| $P_2 = C\'D\'$ | – | – | 0 | 0 | 1 | 1 | – |',
          '| $P_3 = AB\'D$ | 1 | 0 | – | 1 | 1 | – | – |',
          '| $P_4 = BC$ | – | 1 | 1 | – | 1 | – | – |',
          '| $P_5 = AC$ | 1 | – | 1 | – | – | 1 | – |',
          '| $P_6 = CD$ | – | – | 1 | 1 | – | – | 1 |',
          '| $P_7 = AB\'$ | 1 | 0 | – | – | – | – | 1 |',
          '',
          'Note: Only 7 AND terms are required for the programmable AND + programmable OR planes (all 3 functions share $A\'C\'$, $X,Y$ share $C\'D\'$).',
        ].join('\n'),
      },
      {
        label: '7(b)',
        marks: 2,
        question: 'Draw the logic diagram of a gated JK flip-flop using NAND gates and explain its operation.',
        answerMarkdown: [
          '- Input steering 3-input NAND gates: Gate 1 receives $(J, \\text{CLK}, Q\')$; Gate 2 receives $(K, \\text{CLK}, Q)$.',
          '- Output cross-coupled NAND latch: Gate 3 receives $(\\text{Out}_1, Q\') \\to Q$; Gate 4 receives $(\\text{Out}_2, Q) \\to Q\'$.',
          '- **Operation when $\\text{CLK}=1$:**',
          '  - $J=0, K=0$: Both steering gates output $1 \\implies$ Hold ($Q^+ = Q$).',
          '  - $J=0, K=1$: Reset ($Q^+ = 0$).',
          '  - $J=1, K=0$: Set ($Q^+ = 1$).',
          '  - $J=1, K=1$: Toggle ($Q^+ = Q\'$) during $\\text{CLK}=1$ (shows race-around unless edge-triggered or master-slave).',
        ].join('\n\n'),
      },
      {
        label: '7(c)',
        marks: 2,
        question: 'For the 3-bit shift register ($D_2 = Y_1 \\oplus Y_0,\\ D_1 = Y_2,\\ D_0 = Y_1$) initialized to $Y_2Y_1Y_0 = 111$, find the next 3 states.',
        answerMarkdown: [
          'Next-state equations: $Y_2^+ = Y_1 \\oplus Y_0,\\quad Y_1^+ = Y_2,\\quad Y_0^+ = Y_1$.',
          '',
          '| Clock | $Y_2\\ Y_1\\ Y_0$ | $D_2 = Y_1 \\oplus Y_0$ | $D_1 = Y_2$ | $D_0 = Y_1$ | Next State $Y_2^+Y_1^+Y_0^+$ |',
          '|---|---|---|---|---|---|',
          '| Init | `1 1 1` | $1 \\oplus 1 = 0$ | $1$ | $1$ | **`0 1 1`** |',
          '| Pulse 1 | `0 1 1` | $1 \\oplus 1 = 0$ | $0$ | $1$ | **`0 0 1`** |',
          '| Pulse 2 | `0 0 1` | $0 \\oplus 1 = 1$ | $0$ | $0$ | **`1 0 0`** |',
          '',
          '**Next 3 states:** **`011` $\\to$ `001` $\\to$ `100`**.',
        ].join('\n'),
      },
    ],
  },
  {
    id: 'dld26-q8',
    number: 'Q8',
    title: 'Synchronous Counter, Asynchronous Ripple Counter & PISO Register',
    topic: 'Counters & Shift Registers',
    totalMarks: 6,
    parts: [
      {
        label: '8(a)',
        marks: 2,
        question: 'Design a 2-bit synchronous up counter using D flip-flops.',
        answerMarkdown: [
          'States $Q_1 Q_0$: $00 \\to 01 \\to 10 \\to 11 \\to 00$. Since $D = Q^+$:',
          '',
          '| $Q_1$ | $Q_0$ | $Q_1^+$ | $Q_0^+$ | $D_1$ | $D_0$ |',
          '|---|---|---|---|---|---|',
          '| 0 | 0 | 0 | 1 | 0 | 1 |',
          '| 0 | 1 | 1 | 0 | 1 | 0 |',
          '| 1 | 0 | 1 | 1 | 1 | 1 |',
          '| 1 | 1 | 0 | 0 | 0 | 0 |',
          '',
          '- **Boolean Equations:** $D_0 = Q_0\'$, $D_1 = Q_1 \\oplus Q_0$. Connect a common `CLK` to both D flip-flops.',
        ].join('\n'),
      },
      {
        label: '8(b)',
        marks: 2,
        question: 'Design a 3-bit asynchronous down counter using T flip-flops and draw its timing diagram.',
        answerMarkdown: [
          '- Tie all $T_0 = T_1 = T_2 = 1$ (toggle mode).',
          '- Using **positive-edge triggered** T FFs: feed external `CLK` to $\\text{CLK}_0$, feed $Q_0$ to $\\text{CLK}_1$, and $Q_1$ to $\\text{CLK}_2$.',
          '- (Equivalently, with negative-edge FFs, feed $Q_0\'$ to $\\text{CLK}_1$ and $Q_1\'$ to $\\text{CLK}_2$.)',
          '- **Count sequence:** $111 \\to 110 \\to 101 \\to 100 \\to 011 \\to 010 \\to 001 \\to 000 \\to 111$ ($f_{Q_2} = f_{\\text{CLK}}/8$).',
        ].join('\n\n'),
      },
      {
        label: '8(c)',
        marks: 2,
        question: 'Design a 3-bit Parallel-In Serial-Out (PISO) shift register.',
        answerMarkdown: [
          '- Uses 3 D flip-flops ($Q_2, Q_1, Q_0$) sharing a common clock `CLK` and a control input $\\text{Shift}/\\overline{\\text{Load}}$.',
          '- Each D input is driven by a 2:1 MUX (or AND-OR gate):',
          '  - $D_2 = (\\overline{\\text{Shift}/\\text{Load}})\\cdot P_2 + (\\text{Shift}/\\text{Load})\\cdot 0$',
          '  - $D_1 = (\\overline{\\text{Shift}/\\text{Load}})\\cdot P_1 + (\\text{Shift}/\\text{Load})\\cdot Q_2$',
          '  - $D_0 = (\\overline{\\text{Shift}/\\text{Load}})\\cdot P_0 + (\\text{Shift}/\\text{Load})\\cdot Q_1$',
          '- Load parallel data $(P_2P_1P_0)$ on clock 1 when control $= 0$, then set control $= 1$ to shift out serially from $Q_0$.',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'dld26-q9',
    number: 'Q9',
    title: '80386 Architecture, Instruction Set & Flag Tracing',
    topic: '80386 Microprocessor Basics',
    totalMarks: 6,
    parts: [
      {
        label: '9(a)',
        marks: 2,
        question: 'Explain any four General Purpose Registers of the 80386.',
        answerMarkdown: [
          '1. **EAX (Accumulator, 32-bit):** Primary register for arithmetic, logic, multiplication/division, and I/O operations (`AX`, `AH`/`AL`).',
          '2. **EBX (Base Register, 32-bit):** Holds base memory offsets for indexed/based addressing (`BX`, `BH`/`BL`).',
          '3. **ECX (Count Register, 32-bit):** Implicit loop counter for `LOOP`, string instructions (`REP`), and variable shifts/rotates (`CL`).',
          '4. **EDX (Data Register, 32-bit):** Holds upper 32 bits in 64-bit multiply/divide results and 16-bit I/O port addresses.',
        ].join('\n\n'),
      },
      {
        label: '9(b)',
        marks: 2,
        question: 'State the operation of `MOV`, `MUL`, `ADD`, and `SHR` with examples.',
        answerMarkdown: [
          '- `MOV dst, src`: Copies data from `src` to `dst` without modifying flags (e.g., `MOV AL, 25H`).',
          '- `MUL src`: Unsigned multiplication with accumulator (`AL*src -> AX`, `AX*src -> DX:AX`).',
          '- `ADD dst, src`: Computes `dst = dst + src` and updates `CF, ZF, SF, OF, PF, AF`.',
          '- `SHR dst, count`: Logical right shift by `count` bits, inserting `0` at MSB and shifting LSB into `CF`.',
        ].join('\n\n'),
      },
      {
        label: '9(c)',
        marks: 2,
        question: 'Trace `MOV AL, 0F8H; MOV BL, 08H; ADD AL, BL; HLT` and find `AL` and flags.',
        answerMarkdown: [
          '- `AL = 0F8H` $= (1111\\ 1000)_2$ ($248_{10}$), `BL = 08H` $= (0000\\ 1000)_2$ ($8_{10}$).',
          '- Binary addition: $1111\\ 1000_2 + 0000\\ 1000_2 = 1\\ 0000\\ 0000_2$.',
          '- **Result:** **`AL = 00H`**, **`CF = 1`** (carry out of bit 7), **`ZF = 1`** (8-bit result is zero), **`AF = 1`** (carry from bit 3 to bit 4), **`PF = 1`** (even parity), **`SF = 0`**, **`OF = 0`** ($-8 + 8 = 0$).',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'dld26-q10',
    number: 'Q10',
    title: '8086/80386 Assembly Programs & Code Execution Trace',
    topic: 'Assembly Language Programming',
    totalMarks: 6,
    parts: [
      {
        label: '10(a)',
        marks: 2,
        question: 'Write an assembly program to find the smallest of two numbers `data1`, `data2` and store it in `resSmall`.',
        answerMarkdown: [
          '```asm',
          '.MODEL SMALL',
          '.DATA',
          '    data1 DB 35H',
          '    data2 DB 1AH',
          '    resSmall DB ?',
          '.CODE',
          'MAIN PROC',
          '    MOV AX, @DATA',
          '    MOV DS, AX',
          '    MOV AL, data1',
          '    CMP AL, data2',
          '    JBE STORE_AL      ; unsigned compare: jump if AL <= data2',
          '    MOV AL, data2',
          'STORE_AL:',
          '    MOV resSmall, AL',
          '    HLT',
          'MAIN ENDP',
          'END MAIN',
          '```',
        ].join('\n\n'),
      },
      {
        label: '10(b)',
        marks: 2,
        question: 'Trace `MOV AL, 14H; MOV BL, 07H; SHL AL, 1; DIV BL; ADD AL, BL; HLT` and find final `AL` and `AH`.',
        answerMarkdown: [
          '1. `MOV AL, 14H`: `AL = 14H = 20_10`, `AH = 00H` (assuming cleared prior; note 8-bit `DIV BL` divides `AX` by `BL`, so `AX = 0014H` if initialized).',
          '2. `MOV BL, 07H`: `BL = 07H = 7_10`.',
          '3. `SHL AL, 1`: Multiplies `AL` by 2 $\\implies$ `AL = 28H = 40_10`.',
          '4. `DIV BL`: Unsigned division `AX / BL = 40 / 7`: Quotient `AL = 05H`, Remainder `AH = 05H`.',
          '5. `ADD AL, BL`: `AL = 05H + 07H = 0CH` ($12_{10}$).',
          '**Final Registers:** **`AL = 0CH`**, **`AH = 05H`**.',
        ].join('\n\n'),
      },
      {
        label: '10(c)',
        marks: 2,
        question: 'Write an assembly program to compute the sum of the first $N$ natural numbers and store in `sumN`.',
        answerMarkdown: [
          '```asm',
          '.MODEL SMALL',
          '.DATA',
          '    N    DW 10',
          '    sumN DW ?',
          '.CODE',
          'MAIN PROC',
          '    MOV AX, @DATA',
          '    MOV DS, AX',
          '    MOV CX, N',
          '    XOR AX, AX        ; accumulator = 0',
          '    MOV BX, 1',
          'SUM_LOOP:',
          '    ADD AX, BX',
          '    INC BX',
          '    LOOP SUM_LOOP',
          '    MOV sumN, AX',
          '    HLT',
          'MAIN ENDP',
          'END MAIN',
          '```',
        ].join('\n\n'),
      },
    ],
  },
];

const dldJan2025Questions: QuestionSolution[] = [
  {
    id: 'dld25-q1',
    number: 'Q1',
    title: 'Radix-4 Conversion, BCD to Binary, 1’s Complement & Gate Trace',
    topic: 'Number Systems & Gate Networks',
    totalMarks: 6,
    parts: [
      {
        label: '1(a)',
        marks: 2,
        question: 'Convert $(169.625)_{10}$ to base-4, and convert $(000110010111)_{\\text{BCD}}$ to binary.',
        answerMarkdown: [
          '**Part (i): $(169.625)_{10}$ to base-4:**',
          '- Integer $169 \\div 4 = 42\\text{ R }1$; $42 \\div 4 = 10\\text{ R }2$; $10 \\div 4 = 2\\text{ R }2$; $2 \\div 4 = 0\\text{ R }2 \\implies (2221)_4$.',
          '- Fraction $0.625 \\times 4 = 2.50\\ (2)$; $0.50 \\times 4 = 2.00\\ (2) \\implies (.22)_4$.',
          '- Result: **$(2221.22)_4$**.',
          '**Part (ii): $(0001\\ 1001\\ 0111)_{\\text{BCD}}$ to Binary:**',
          '- Decode BCD nibbles to decimal: $0001=1,\\ 1001=9,\\ 0111=7 \\implies (197)_{10}$.',
          '- Convert $197_{10} = 128+64+4+1 = (11000101)_2$.',
        ].join('\n\n'),
      },
      {
        label: '1(b)',
        marks: 2,
        question: 'For $X=(10111011)_2$ and $Y=(11110011)_2$, evaluate $X - Y$ using 1’s complement.',
        answerMarkdown: [
          '- 1’s complement of $Y = 11110011_2$ is $\\overline{Y} = 00001100_2$.',
          '- Add $X + \\overline{Y} = 10111011_2 + 00001100_2 = 11000111_2$.',
          '- No end-around carry $\\implies$ result is negative. Take 1’s complement:',
          '$$X - Y = -(00111000)_2 = -(56)_{10}$$',
          '*(Check: $187 - 243 = -56$.)*',
        ].join('\n\n'),
      },
      {
        label: '1(c)',
        marks: 2,
        question: 'Determine and simplify the Boolean expression for the logic diagram in Q1(c).',
        answerMarkdown: [
          '- Top inverter produces $A\'$; AND gate combines $A\'$ and $B$ to give $A\'B$.',
          '- Final OR gate combines $A\'B$ and $B$:',
          '$$F = A\'B + B = B(A\' + 1) = B$$',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'dld25-q2',
    number: 'Q2',
    title: 'Boolean Proofs & 4-Variable K-Map Simplification',
    topic: 'Boolean Algebra & K-Maps',
    totalMarks: 6,
    parts: [
      {
        label: '2(a)',
        marks: 2,
        question: 'Prove $A\'CD\'E + A\'B\'D\' + ABCE + ABD = A\'B\'D\' + ABD + BCD\'E$.',
        answerMarkdown: [
          '- Expand $A\'CD\'E$ over $(B + B\')$ and $ABCE$ over $(D + D\')$, then absorb terms already covered by $A\'B\'D\'$ and $ABD$:',
          '',
          '$$',
          '\\begin{aligned}',
          '\\text{LHS} &= A\'B\'D\' + A\'CD\'E(B+B\') + ABD + ABCE(D+D\') \\\\',
          '             &= (A\'B\'D\' + A\'B\'CD\'E) + A\'BCD\'E + (ABD + ABCDE) + ABCD\'E \\\\',
          '             &= A\'B\'D\' + A\'BCD\'E + ABD + ABCD\'E \\\\',
          '             &= A\'B\'D\' + ABD + BCD\'E(A\' + A) \\\\',
          '             &= A\'B\'D\' + ABD + BCD\'E = \\text{RHS}',
          '\\end{aligned}',
          '$$',
        ].join('\n'),
      },
      {
        label: '2(b)',
        marks: 2,
        question: 'Simplify $(X + Y)(X + Y\') + (XY\')\' + X\'$.',
        answerMarkdown: [
          '$$',
          '\\begin{aligned}',
          'F &= X + YY\' + X\' + Y + X\' \\\\',
          '  &= X + X\' + Y = 1 + Y = 1',
          '\\end{aligned}',
          '$$',
        ].join('\n'),
      },
      {
        label: '2(c)',
        marks: 2,
        question: 'Minimize $F(A,B,C,D) = \\sum m(4,6,9,11,12,14) + d(1,3,10)$ using K-map.',
        answerMarkdown: [
          '- 1s at $\\{4,6,12,14\\}$ form a 4-cell quad ($0100,0110,1100,1110 \\implies B D\'$).',
          '- 1s at $\\{9,11\\}$ with don’t-cares $\\{1,3\\}$ form a 4-cell quad ($0001,0011,1001,1011 \\implies B\'D$).',
          '$$F = BD\' + B\'D = B \\oplus D$$',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'dld25-q3',
    number: 'Q3',
    title: 'Full Adder Maxterms, Prime Implicant Table & MEV',
    topic: 'Canonical Forms & QM / MEV',
    totalMarks: 6,
    parts: [
      {
        label: '3(a)',
        marks: 2,
        question: 'Express Sum $S$ and Carry-out $C_{\\text{out}}$ of a Full Adder as Product of Maxterms.',
        answerMarkdown: [
          'For inputs $(A,B,C_{\\text{in}})$:',
          '- $S = \\sum m(1,2,4,7) \\implies S(A,B,C_{\\text{in}}) = \\prod M(0, 3, 5, 6)$',
          '- $C_{\\text{out}} = \\sum m(3,5,6,7) \\implies C_{\\text{out}}(A,B,C_{\\text{in}}) = \\prod M(0, 1, 2, 4)$',
        ].join('\n\n'),
      },
      {
        label: '3(b)',
        marks: 2,
        question: 'Find the minimum SOP of $f(A,B,C,D,E)$ from the given 11-row Prime Implicant Table.',
        answerMarkdown: [
          'Minterms in table: $\\{0,2,3,5,7,9,11,13,14,16,18,24,26,28,30\\}$.',
          '1. **Identify Essential PIs (single-$\\times$ columns):**',
          '   - Column $14$ is covered solely by **$BCDE\'$** $(14,30)$.',
          '   - Column $28$ is covered solely by **$ABE\'$** $(24,26,28,30)$.',
          '2. **Cover remaining minterms $\\{0,2,3,5,7,9,11,13,16,18\\}$:**',
          '   - Select **$B\'C\'E\'$** to cover $\\{0,2,16,18\\}$ together.',
          '   - Select **$A\'DE$** $(3,7,11)$, **$A\'CE$** $(5,7,13)$, and **$A\'BE$** $(9,11,13)$ to cover $\\{3,5,7,9,11,13\\}$.',
          '3. **Minimal Cover:** $f = B\'C\'E\' + ABE\' + BCDE\' + A\'DE + A\'CE + A\'BE$.',
        ].join('\n\n'),
      },
      {
        label: '3(c)',
        marks: 2,
        question: 'Simplify $G(A,B,C,D,E,F) = C\'E\'F + DEF + AD\'E\'F\' + BDE\'F + AD\'EF\'$ using MEV (map variables $A,B,C,D$).',
        answerMarkdown: [
          '- Terms independent of $(A,B)$ or involving $(E,F)$:',
          '  - $C\'E\'F$: cells where $C=0$ get $E\'F$.',
          '  - $DEF$: cells where $D=1$ get $EF$.',
          '  - $AD\'E\'F\' + AD\'EF\' = AD\'F\'(E\'+E) = AD\'F\'$: cells where $A=1, D=0$ get $F\'$.',
          '  - $BDE\'F$: cells where $B=1, D=1$ get $E\'F$.',
          '- Notice on $BD=1$ ($B=1, D=1$): $DEF + BDE\'F = DF(E + B E\')$! In MEV, $EF + E\'F = F$ wherever $B=1, D=1$, so:',
          '$$G = C\'E\'F + DEF + BDF + AD\'F\'$$',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'dld25-q4',
    number: 'Q4',
    title: 'K-Map Minimization, 2-Level NAND & 2-Level NOR Circuits',
    topic: 'Multi-Level NAND/NOR Realization',
    totalMarks: 6,
    parts: [
      {
        label: '4(a)',
        marks: 2,
        question: 'Minimize $F(A,B,C,D) = BD\' + B\'CD + A\'BC + A\'BC\'D + B\'D\'$ using K-map.',
        answerMarkdown: [
          '- Combine $BD\' + B\'D\' = D\'$ (octet covering all even minterms $\\{0,2,4,6,8,10,12,14\\}$).',
          '- Remaining odd minterms are $m_3, m_{11}$ (from $B\'CD$), $m_7$ (from $A\'BC$), and $m_5$ (from $A\'BC\'D$):',
          '  - Quad $\\{4,5,6,7\\} \\implies A\'B$',
          '  - Quad $\\{2,3,10,11\\} \\implies B\'C$',
          '$$F = D\' + A\'B + B\'C$$',
        ].join('\n\n'),
      },
      {
        label: '4(b)',
        marks: 2,
        question: 'Implement the minimized function from 4(a) as a 2-level NAND-NAND network.',
        answerMarkdown: [
          '$$F = D\' + A\'B + B\'C = \\left[ D \\cdot (A\'B)\' \\cdot (B\'C)\' \\right]\'$$',
          '- **Level 1:** Two 2-input NAND gates generating $(A\'B)\'$ and $(B\'C)\'$.',
          '- **Level 2:** One 3-input NAND gate with inputs $D, (A\'B)\', (B\'C)\'$ outputs $F$.',
        ].join('\n\n'),
      },
      {
        label: '4(c)',
        marks: 2,
        question: 'Implement $F = \\prod M(0,1,7,9,10,13)\\cdot \\prod D(2,6,14,15)$ using 2-level NOR gates.',
        answerMarkdown: [
          '- Plot zeros at $\\{0,1,7,9,10,13\\}$ and don’t-cares at $\\{2,6,14,15\\}$:',
          '  - Quad $\\{0,1,?,?\\}$ — pair $\\{0,1\\} \\to A+B+C$ (or with $2$? $0,1,2$ no quad). So $\\{0,1\\} \\implies (A+B+C)$.',
          '  - Quad $\\{6,7,14,15\\} \\implies (B\'+C\')$.',
          '  - Pair $\\{9,13\\} \\implies (A\'+C+D\')$.',
          '  - Quad $\\{2,6,10,14\\} \\implies (C\'+D)$.',
          '- Minimal POS: $F = (A+B+C)(B\'+C\')(A\'+C+D\')(C\'+D)$.',
          '- **2-Level NOR:** Feed each sum term into a Level-1 NOR gate, then feed all 4 outputs into a 4-input Level-2 NOR gate.',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'dld25-q5',
    number: 'Q5',
    title: 'Consecutive Bit Detector, 3-to-8 Decoder & VHDL Dataflow Model',
    topic: 'Combinational Design & VHDL',
    totalMarks: 6,
    parts: [
      {
        label: '5(a)',
        marks: 2,
        question: 'Design a 3-input circuit ($A,B,C$) outputting $Z=1$ if at least two consecutive inputs are $0$ or $1$.',
        answerMarkdown: [
          '- Only alternating patterns `010` ($m_2$) and `101` ($m_5$) have **no** consecutive equal bits.',
          '- Thus $Z(A,B,C) = \\sum m(0, 1, 3, 4, 6, 7) = \\prod M(2, 5)$.',
          '- Simplified SOP: $Z = A\'B\' + AB + BC + B\'C\'$? Actually minimal SOP is **$Z = A\'B\' + BC + AC\'$** or **$A\'C\' + AB + B\'C$** (3 product terms!). Let’s verify $A\'B\' + BC + AC\'$: covers $\\{0,1\\} \\cup \\{3,7\\} \\cup \\{4,6\\} = \\{0,1,3,4,6,7\\}$. Exact!',
          '',
          '| $A$ | $B$ | $C$ | $Z$ |',
          '|---|---|---|---|',
          '| 0 | 0 | 0 | 1 |',
          '| 0 | 0 | 1 | 1 |',
          '| 0 | 1 | 0 | 0 |',
          '| 0 | 1 | 1 | 1 |',
          '| 1 | 0 | 0 | 1 |',
          '| 1 | 0 | 1 | 0 |',
          '| 1 | 1 | 0 | 1 |',
          '| 1 | 1 | 1 | 1 |',
        ].join('\n'),
      },
      {
        label: '5(b)',
        marks: 2,
        question: 'Implement $Z$ from 5(a) using a 3-to-8 decoder and minimum external gates.',
        answerMarkdown: [
          '- Since $Z = \\overline{m_2 + m_5}$, use an active-high 3:8 decoder and **one 2-input NOR gate** connected to outputs $Y_2$ and $Y_5$:',
          '$$Z = (Y_2 + Y_5)\'$$',
          '*(This uses only 1 gate instead of a 6-input OR gate.)*',
        ].join('\n\n'),
      },
      {
        label: '5(c)',
        marks: 2,
        question: 'Write VHDL code for the circuit in 5(a).',
        answerMarkdown: [
          '```vhdl',
          'library IEEE;',
          'use IEEE.STD_LOGIC_1164.ALL;',
          '',
          'entity consec_detector is',
          '  Port (A, B, C : in STD_LOGIC;',
          '        Z       : out STD_LOGIC);',
          'end consec_detector;',
          '',
          'architecture Dataflow of consec_detector is',
          'begin',
          '  Z <= ((not A) and (not B)) or (B and C) or (A and (not C));',
          'end Dataflow;',
          '```',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'dld25-q6',
    number: 'Q6',
    title: 'MUX Hierarchy, 8:1 MUX Function Implementation & VHDL 2:1 MUX',
    topic: 'Multiplexers & VHDL',
    totalMarks: 6,
    parts: [
      {
        label: '6(a)',
        marks: 2,
        question: 'Construct an 8:1 MUX using two 4:1 MUXes and one 2:1 MUX.',
        answerMarkdown: [
          '- Connect select lines $S_1, S_0$ in parallel to both 4:1 MUXes.',
          '- First 4:1 MUX takes data inputs $I_0\\dots I_3$; second 4:1 MUX takes $I_4\\dots I_7$.',
          '- Feed the two 4:1 outputs into the 2:1 MUX controlled by MSB select $S_2$.',
        ].join('\n\n'),
      },
      {
        label: '6(b)',
        marks: 2,
        question: 'Implement $f(A,B,C,D) = A\'C\' + AB\'D + AC\'D + A\'BD$ using a single 8:1 MUX.',
        answerMarkdown: [
          'Choose select lines $(S_2,S_1,S_0) = (A,B,C)$ and drive inputs with $0, 1, D, D\'$:',
          '- $m_{0,1}\\ (000): A\'C\'=1 \\implies I_0 = 1$',
          '- $m_{2,3}\\ (001): A\'BD=0 \\implies I_1 = 0$',
          '- $m_{4,5}\\ (010): A\'C\'=1 \\implies I_2 = 1$',
          '- $m_{6,7}\\ (011): A\'BD=D \\implies I_3 = D$',
          '- $m_{8,9}\\ (100): AB\'D+AC\'D = D \\implies I_4 = D$',
          '- $m_{10,11}\\ (101): AB\'D = D \\implies I_5 = D$',
          '- $m_{12,13}\\ (110): AC\'D = D \\implies I_6 = D$',
          '- $m_{14,15}\\ (111): 0 \\implies I_7 = 0$',
        ].join('\n\n'),
      },
      {
        label: '6(c)',
        marks: 2,
        question: 'Write behavioral VHDL code for a 2:1 MUX.',
        answerMarkdown: [
          '```vhdl',
          'library IEEE;',
          'use IEEE.STD_LOGIC_1164.ALL;',
          '',
          'entity mux2to1 is',
          '  Port (I0, I1, S : in STD_LOGIC;',
          '        Y         : out STD_LOGIC);',
          'end mux2to1;',
          '',
          'architecture Behavioral of mux2to1 is',
          'begin',
          '  process(I0, I1, S)',
          '  begin',
          '    if S = \'0\' then',
          '      Y <= I0;',
          '    else',
          '      Y <= I1;',
          '    end if;',
          '  end process;',
          'end Behavioral;',
          '```',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'dld25-q7',
    number: 'Q7',
    title: 'ROM, PLA & PAL Combinational Implementations',
    topic: 'Programmable Logic Devices',
    totalMarks: 6,
    parts: [
      {
        label: '7(a)',
        marks: 2,
        question: 'Implement $f_1(a,b,c)=\\sum m(0,1,5,7)$ and $f_2(a,b,c)=ab\'+c$ using a ROM.',
        answerMarkdown: [
          '- $f_2 = \\sum m(1,3,4,5,7)$. Size required: $8 \\times 2$-bit ROM.',
          '',
          '| Address ($abc$) | $000$ | $001$ | $010$ | $011$ | $100$ | $101$ | $110$ | $111$ |',
          '|---|---|---|---|---|---|---|---|---|',
          '| $f_1$ | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 |',
          '| $f_2$ | 0 | 1 | 0 | 1 | 1 | 1 | 0 | 1 |',
        ].join('\n'),
      },
      {
        label: '7(b)',
        marks: 2,
        question: 'Implement $X=AB\'D+A\'C\'+BC+C\'D\',\\ Y=A\'C\'+AC+C\'D\',\\ Z=CD+A\'C\'+AB\'$ using a PLA.',
        answerMarkdown: [
          '- Same 7 shared product terms as Jan-2026 Q7(a): $A\'C\'$ (shared by $X,Y,Z$), $C\'D\'$ (shared by $X,Y$), $AB\'D, BC$ (for $X$), $AC$ (for $Y$), and $CD, AB\'$ (for $Z$).',
        ].join('\n\n'),
      },
      {
        label: '7(c)',
        marks: 2,
        question: 'Design a Full Subtractor using a PAL.',
        answerMarkdown: [
          '- Equations ($X, Y, B_{\\text{in}}$):',
          '  - $D = X\'Y\'B_{\\text{in}} + X\'YB_{\\text{in}}\' + XY\'B_{\\text{in}}\' + XYB_{\\text{in}}$ (4 AND terms in OR gate 1)',
          '  - $B_{\\text{out}} = X\'Y + X\'B_{\\text{in}} + YB_{\\text{in}}$ (3 AND terms in OR gate 2)',
          '- Program fuses in a 3-input, 2-output PAL (with fixed OR plane supporting $\\ge 4$ product terms per output).',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'dld25-q8',
    number: 'Q8',
    title: 'Gated SR Latch, T Flip-Flop & Timing Diagram Analysis',
    topic: 'Latches & Flip-Flops',
    totalMarks: 6,
    parts: [
      {
        label: '8(a)',
        marks: 2,
        question: 'Design a NAND gated SR latch and write its truth table.',
        answerMarkdown: [
          '- Input NAND gates compute $S\'_{\\text{int}} = (S\\cdot E)\'$ and $R\'_{\\text{int}} = (R\\cdot E)\'$, feeding a cross-coupled active-low NAND latch.',
          '',
          '| $E$ | $S$ | $R$ | $Q(t+1)$ | State |',
          '|---|---|---|---|---|',
          '| 0 | X | X | $Q(t)$ | Hold |',
          '| 1 | 0 | 0 | $Q(t)$ | Hold |',
          '| 1 | 0 | 1 | $0$ | Reset |',
          '| 1 | 1 | 0 | $1$ | Set |',
          '| 1 | 1 | 1 | Invalid | Forbidden ($Q=Q\'=1$) |',
        ].join('\n'),
      },
      {
        label: '8(b)',
        marks: 2,
        question: 'Write the characteristic table and equation for a T flip-flop.',
        answerMarkdown: [
          '| $T$ | $Q(t)$ | $Q(t+1)$ | Action |',
          '|---|---|---|---|',
          '| 0 | 0 | 0 | No change |',
          '| 0 | 1 | 1 | No change |',
          '| 1 | 0 | 1 | Toggle |',
          '| 1 | 1 | 0 | Toggle |',
          '',
          '- **Characteristic Equation:** $Q(t+1) = T \\oplus Q(t) = T Q\'(t) + T\' Q(t)$.',
        ].join('\n'),
      },
      {
        label: '8(c)',
        marks: 2,
        question: 'Draw the output waveform $Q$ for the falling-edge triggered SR flip-flop starting with $Q=0$.',
        answerMarkdown: [
          'Sample $(S,R)$ strictly at each **falling edge** of `CLK`:',
          '- **Edge 1:** $S=1, R=0 \\implies Q$ transitions `0 -> 1`.',
          '- **Edge 2:** $S=0, R=1 \\implies Q$ transitions `1 -> 0`.',
          '- **Edge 3:** $S=0, R=0 \\implies Q$ stays `0`.',
          '- **Edge 4:** $S=1, R=0 \\implies Q$ transitions `0 -> 1`.',
          '- **Edge 5:** $S=0, R=1 \\implies Q$ transitions `1 -> 0` (following sampled inputs at each falling clock transition).',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'dld25-q9',
    number: 'Q9',
    title: 'SISO Shift Register, Coupled JK Sequence & MOD-5 Sync Counter',
    topic: 'Shift Registers & Synchronous Counters',
    totalMarks: 6,
    parts: [
      {
        label: '9(a)',
        marks: 2,
        question: '4-bit SISO register initially `0000` receives `1101` (LSB first). What is the register state after 3 clock pulses?',
        answerMarkdown: [
          'Shifting right from MSB into $Q_3\\to Q_2\\to Q_1\\to Q_0$ with LSB (`1`) entered first (`1, 0, 1, 1`):',
          '- Init: `0 0 0 0`',
          '- Pulse 1 (in `1`): `1 0 0 0`',
          '- Pulse 2 (in `0`): `0 1 0 0`',
          '- Pulse 3 (in `1`): **`1 0 1 0`**',
          '*(Note: If MSB `1` is shifted in first, sequence is `1000 -> 1100 -> 0110`, yielding **`0110`** after 3 pulses.)*',
        ].join('\n\n'),
      },
      {
        label: '9(b)',
        marks: 2,
        question: 'For the coupled JK circuit ($J_1=Q_2\', K_1=Q_2, J_2=Q_1, K_2=Q_1\'$) starting at $Q_1=Q_2=0$, find the sequence at $Q_1$ over 6 clocks.',
        answerMarkdown: [
          'Notice $K_1=J_1\'$ and $K_2=J_2\'$, so each JK behaves as a D flip-flop: $Q_1^+ = Q_2\'$, $Q_2^+ = Q_1$.',
          '',
          '| Clock | Present $(Q_1, Q_2)$ | $J_1,K_1$ | $J_2,K_2$ | Next $(Q_1^+, Q_2^+)$ | $Q_1$ Output |',
          '|---|---|---|---|---|---|',
          '| 1 | $(0,0)$ | $(1,0)$ | $(0,1)$ | $(1,0)$ | **1** |',
          '| 2 | $(1,0)$ | $(1,0)$ | $(1,0)$ | $(1,1)$ | **1** |',
          '| 3 | $(1,1)$ | $(0,1)$ | $(1,0)$ | $(0,1)$ | **0** |',
          '| 4 | $(0,1)$ | $(0,1)$ | $(0,1)$ | $(0,0)$ | **0** |',
          '| 5 | $(0,0)$ | $(1,0)$ | $(0,1)$ | $(1,0)$ | **1** |',
          '| 6 | $(1,0)$ | $(1,0)$ | $(1,0)$ | $(1,1)$ | **1** |',
          '',
          'Sequence observed at $Q_1$: **`1, 1, 0, 0, 1, 1`** (2-bit Johnson/twisted ring counter).',
        ].join('\n'),
      },
      {
        label: '9(c)',
        marks: 2,
        question: 'Design a MOD-5 synchronous up counter (`000` to `100`) using D flip-flops.',
        answerMarkdown: [
          '| $Q_2Q_1Q_0$ | $Q_2^+Q_1^+Q_0^+$ | $D_2$ | $D_1$ | $D_0$ |',
          '|---|---|---|---|---|',
          '| 000 | 001 | 0 | 0 | 1 |',
          '| 001 | 010 | 0 | 1 | 0 |',
          '| 010 | 011 | 0 | 1 | 1 |',
          '| 011 | 100 | 1 | 0 | 0 |',
          '| 100 | 000 | 0 | 0 | 0 |',
          '| 101 | XXX | X | X | X |',
          '| 110 | XXX | X | X | X |',
          '| 111 | XXX | X | X | X |',
          '',
          '- **Simplified Equations (using don’t-cares 5,6,7):**',
          '  - $D_2 = Q_1 Q_0$',
          '  - $D_1 = Q_1 \\oplus Q_0$',
          '  - $D_0 = Q_2\' Q_0\'$',
        ].join('\n'),
      },
    ],
  },
  {
    id: 'dld25-q10',
    number: 'Q10',
    title: '3-Bit Ripple Counter Analysis, 2-Bit Async Counter & VHDL T-FF',
    topic: 'Asynchronous Counters & VHDL',
    totalMarks: 6,
    parts: [
      {
        label: '10(a)',
        marks: 2,
        question: 'Analyze the 3-bit positive-edge T-FF circuit where $Q_0$ clocks $Q_1$ and $Q_1$ clocks $Q_2$ (all $T=1$), initialized to `000`.',
        answerMarkdown: [
          'Because positive-edge clock inputs of stages 1 and 2 are driven directly by $Q_0$ and $Q_1$ respectively, a stage toggles when the previous stage transitions $0 \\to 1$ — producing a **3-bit asynchronous DOWN counter**.',
          '- **Sequence starting from `000` ($Q_2 Q_1 Q_0$):**',
          '`000 -> 111 -> 110 -> 101 -> 100 -> 011 -> 010 -> 001 -> 000` (Dec: `0 -> 7 -> 6 -> 5 -> 4 -> 3 -> 2 -> 1`).',
        ].join('\n\n'),
      },
      {
        label: '10(b)',
        marks: 2,
        question: 'Design a 2-bit asynchronous up counter and draw its timing diagram.',
        answerMarkdown: [
          '- Use 2 **negative-edge** T (or JK with $J=K=1$) flip-flops.',
          '- Feed `CLK` to $\\text{FF}_0$ ($Q_0$); connect $Q_0$ to the negative-edge clock of $\\text{FF}_1$ ($Q_1$).',
          '- Count sequence: `00 -> 01 -> 10 -> 11 -> 00` ($f_{Q_0}=f_{\\text{CLK}}/2,\\ f_{Q_1}=f_{\\text{CLK}}/4$).',
        ].join('\n\n'),
      },
      {
        label: '10(c)',
        marks: 2,
        question: 'Write VHDL code for a positive-edge T flip-flop with active-low asynchronous reset.',
        answerMarkdown: [
          '```vhdl',
          'library IEEE;',
          'use IEEE.STD_LOGIC_1164.ALL;',
          '',
          'entity t_ff_async is',
          '  Port (T, CLK, RST_N : in  STD_LOGIC;',
          '        Q             : out STD_LOGIC);',
          'end t_ff_async;',
          '',
          'architecture Behavioral of t_ff_async is',
          '  signal q_reg : STD_LOGIC := \'0\';',
          'begin',
          '  process(CLK, RST_N)',
          '  begin',
          '    if RST_N = \'0\' then',
          '      q_reg <= \'0\';',
          '    elsif rising_edge(CLK) then',
          '      if T = \'1\' then',
          '        q_reg <= not q_reg;',
          '      end if;',
          '    end if;',
          '  end process;',
          '  Q <= q_reg;',
          'end Behavioral;',
          '```',
        ].join('\n\n'),
      },
    ],
  },
];

const dldJan2023Questions: QuestionSolution[] = [
  {
    id: 'dld23-q1',
    number: 'Q1',
    title: '9’s Complement in 2421, Base Equation & Register Decoding',
    topic: 'Number Systems & Codes',
    totalMarks: 6,
    parts: [
      {
        label: '1(a)',
        marks: 2,
        question: 'Find the 9’s complement of the decimal number $2231$ and express it in 2421 code.',
        answerMarkdown: [
          '- 9’s complement of $2231$: $9999 - 2231 = 7768_{10}$.',
          '- Express each digit in 2421 self-complementing code: $7\\to 1101,\\ 7\\to 1101,\\ 6\\to 1100,\\ 8\\to 1110$.',
          '- **Result:** **`(1101 1101 1100 1110)_{2421}`**.',
        ].join('\n\n'),
      },
      {
        label: '1(b)',
        marks: 2,
        question: 'Determine the base $b$ for the operation $135_b + 62_b = 230_b$ to be correct.',
        answerMarkdown: [
          '- Expand in base $b$: $(b^2 + 3b + 5) + (6b + 2) = 2b^2 + 3b$.',
          '- Simplify: $b^2 - 6b - 7 = 0 \\implies (b - 7)(b + 1) = 0 \\implies \\mathbf{b = 7}$ *(base 7)*.',
        ].join('\n\n'),
      },
      {
        label: '1(c)',
        marks: 2,
        question: 'The state of a 16-bit register is `0101011001000100`. Find its content in (i) BCD and (ii) Excess-3 code.',
        answerMarkdown: [
          'Group into four 4-bit nibbles: `0101` ($5$), `0110` ($6$), `0100` ($4$), `0100` ($4$).',
          '- **(i) 4 digits in BCD:** **`5644`**.',
          '- **(ii) 4 digits in Excess-3** (subtract $3$ from each nibble): **`2311`**.',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'dld23-q2',
    number: 'Q2',
    title: 'De Morgan Truth Table, Prime Implicants & XOR+AND Form',
    topic: 'Boolean Algebra & K-Maps',
    totalMarks: 6,
    parts: [
      {
        label: '2(a)',
        marks: 2,
        question: 'Demonstrate the validity of De Morgan’s theorem $(x+y+z)\' = x\'y\'z\'$ using a truth table.',
        answerMarkdown: [
          '| $x$ | $y$ | $z$ | $x+y+z$ | $(x+y+z)\'$ | $x\'y\'z\'$ |',
          '|---|---|---|---|---|---|',
          '| 0 | 0 | 0 | 0 | **1** | **1** |',
          '| 0 | 0 | 1 | 1 | **0** | **0** |',
          '| 0 | 1 | 0 | 1 | **0** | **0** |',
          '| 0 | 1 | 1 | 1 | **0** | **0** |',
          '| 1 | 0 | 0 | 1 | **0** | **0** |',
          '| 1 | 0 | 1 | 1 | **0** | **0** |',
          '| 1 | 1 | 0 | 1 | **0** | **0** |',
          '| 1 | 1 | 1 | 1 | **0** | **0** |',
          '',
          'Columns $(x+y+z)\'$ and $x\'y\'z\'$ are identical for all 8 combinations.',
        ].join('\n'),
      },
      {
        label: '2(b)',
        marks: 2,
        question: 'Find all prime implicants of $F(w,x,y,z) = \\sum(0,2,4,5,6,7,8,10,13,15)$ and determine which are essential.',
        answerMarkdown: [
          '- **All Prime Implicants:** $x\'z\'$ $(0,2,8,10)$, $xz$ $(5,7,13,15)$, $w\'z\'$ $(0,2,4,6)$, and $w\'x$ $(4,5,6,7)$.',
          '- **Essential PIs:** **$x\'z\'$** (only cover for $m_8, m_{10}$) and **$xz$** (only cover for $m_{13}, m_{15}$).',
          '- Minimal SOP: $F = x\'z\' + xz + w\'z\'$ *(or $+ w\'x$)*.',
        ].join('\n\n'),
      },
      {
        label: '2(c)',
        marks: 2,
        question: 'Implement $F = A\'B\'CD + A\'BCD\' + AB\'C\'D + ABC\'D\'$ using exclusive-OR and AND gates.',
        answerMarkdown: [
          '$$',
          '\\begin{aligned}',
          'F &= A\'C(B\'D + BD\') + AC\'(B\'D + BD\') \\\\',
          '  &= (A\'C + AC\')(B \\oplus D) = \\mathbf{(A \\oplus C)(B \\oplus D)}',
          '\\end{aligned}',
          '$$',
          '',
          '- Implemented with **two 2-input XOR gates** ($A\\oplus C$ and $B\\oplus D$) feeding **one 2-input AND gate**.',
        ].join('\n'),
      },
    ],
  },
  {
    id: 'dld23-q3',
    number: 'Q3',
    title: 'Combinational Circuit Analysis ($F_1, F_2$) & Verilog Dataflow',
    topic: 'Combinational Analysis & HDL',
    totalMarks: 6,
    parts: [
      {
        label: '3(a)',
        marks: 2,
        question: 'Derive Boolean expressions for $T_1, T_2, T_3$ and outputs $F_1, F_2$ from the given 3-input circuit.',
        answerMarkdown: [
          '- $T_1 = A + B + C$, $\\quad T_2 = ABC$, $\\quad F_2 = AB + AC + BC$.',
          '- $T_3 = T_1 \\cdot F_2\' = (A+B+C)(AB+AC+BC)\'$.',
          '- $F_1 = T_2 + T_3 = ABC + (A+B+C)(A\'B\'+A\'C\'+B\'C\') = \\mathbf{A \\oplus B \\oplus C}$.',
        ].join('\n\n'),
      },
      {
        label: '3(b)',
        marks: 2,
        question: 'List the 8-row truth table showing $T_1, T_2, T_3, F_1$, and $F_2$.',
        answerMarkdown: [
          '| $A$ | $B$ | $C$ | $T_1$ | $T_2$ | $F_2$ | $T_3$ | $F_1$ |',
          '|---|---|---|---|---|---|---|---|',
          '| 0 | 0 | 0 | 0 | 0 | 0 | 0 | **0** |',
          '| 0 | 0 | 1 | 1 | 0 | 0 | 1 | **1** |',
          '| 0 | 1 | 0 | 1 | 0 | 0 | 1 | **1** |',
          '| 0 | 1 | 1 | 1 | 0 | 1 | 0 | **0** |',
          '| 1 | 0 | 0 | 1 | 0 | 0 | 1 | **1** |',
          '| 1 | 0 | 1 | 1 | 0 | 1 | 0 | **0** |',
          '| 1 | 1 | 0 | 1 | 0 | 1 | 0 | **0** |',
          '| 1 | 1 | 1 | 1 | 1 | 1 | 0 | **1** |',
        ].join('\n'),
      },
      {
        label: '3(c)',
        marks: 2,
        question: 'Write a Verilog dataflow description of the circuit.',
        answerMarkdown: [
          '```verilog',
          'module circuit_q3 (input A, B, C, output F1, F2);',
          '  wire T1, T2, T3;',
          '  assign T1 = A | B | C;',
          '  assign T2 = A & B & C;',
          '  assign F2 = (A & B) | (A & C) | (B & C);',
          '  assign T3 = T1 & (~F2);',
          '  assign F1 = T2 | T3;',
          'endmodule',
          '```',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'dld23-q4',
    number: 'Q4',
    title: 'BCD to Excess-3 Converter & PAL Implementation',
    topic: 'Code Converters & PAL',
    totalMarks: 6,
    parts: [
      {
        label: '4(a)',
        marks: 2,
        question: 'List the 16-row truth table converting 4-bit BCD $(A,B,C,D)$ to Excess-3 $(W,X,Y,Z)$.',
        answerMarkdown: [
          '| BCD $(A\\,B\\,C\\,D)$ | Excess-3 $(W\\,X\\,Y\\,Z)$ | BCD $(A\\,B\\,C\\,D)$ | Excess-3 $(W\\,X\\,Y\\,Z)$ |',
          '|---|---|---|---|',
          '| `0000` (0) | `0011` (3) | `1000` (8) | `1011` (11) |',
          '| `0001` (1) | `0100` (4) | `1001` (9) | `1100` (12) |',
          '| `0010` (2) | `0101` (5) | `1010` (10) | `XXXX` |',
          '| `0011` (3) | `0110` (6) | `1011` (11) | `XXXX` |',
          '| `0100` (4) | `0111` (7) | `1100` (12) | `XXXX` |',
          '| `0101` (5) | `1000` (8) | `1101` (13) | `XXXX` |',
          '| `0110` (6) | `1001` (9) | `1110` (14) | `XXXX` |',
          '| `0111` (7) | `1010` (10) | `1111` (15) | `XXXX` |',
        ].join('\n'),
      },
      {
        label: '4(b)',
        marks: 2,
        question: 'Derive minimized Boolean expressions for each Excess-3 output.',
        answerMarkdown: [
          'Using K-maps with don’t-cares $d(10\\dots 15)$:',
          '- $W = A + BC + BD = A + B(C + D)$',
          '- $X = B\'C + B\'D + BC\'D\'$',
          '- $Y = CD + C\'D\' = (C \\oplus D)\'$',
          '- $Z = D\'$',
        ].join('\n\n'),
      },
      {
        label: '4(c)',
        marks: 2,
        question: 'Write the PAL programming table and describe the PAL circuit for BCD to Excess-3.',
        answerMarkdown: [
          '| Output | Product Term | $A$ | $B$ | $C$ | $D$ |',
          '|---|---|---|---|---|---|',
          '| $W$ | $A$ | 1 | — | — | — |',
          '| $W$ | $BC$ | — | 1 | 1 | — |',
          '| $W$ | $BD$ | — | 1 | — | 1 |',
          '| $X$ | $B\'C$ | — | 0 | 1 | — |',
          '| $X$ | $B\'D$ | — | 0 | — | 1 |',
          '| $X$ | $BC\'D\'$ | — | 1 | 0 | 0 |',
          '| $Y$ | $CD$ | — | — | 1 | 1 |',
          '| $Y$ | $C\'D\'$ | — | — | 0 | 0 |',
          '| $Z$ | $D\'$ | — | — | — | 0 |',
          '',
          'Wire 4 fixed 3-input OR gates at outputs $W, X, Y, Z$ (with $1$-term $Z$ using unused inputs tied to `0`).',
        ].join('\n'),
      },
    ],
  },
  {
    id: 'dld23-q5',
    number: 'Q5',
    title: '2-Bit Parallel Adder & Gate-Level Verilog',
    topic: 'Arithmetic Circuits',
    totalMarks: 6,
    parts: [
      {
        label: '5(a)',
        marks: 2,
        question: 'List the 16-row truth table for a 2-bit Parallel Adder ($A_1A_0 + B_1B_0 \\to C_{\\text{out}} S_1 S_0$).',
        answerMarkdown: [
          '| $A_1A_0$ | $B_1B_0$ | $C_{\\text{out}} S_1 S_0$ | $A_1A_0$ | $B_1B_0$ | $C_{\\text{out}} S_1 S_0$ |',
          '|---|---|---|---|---|---|',
          '| `00` | `00` | `000` | `10` | `00` | `010` |',
          '| `00` | `01` | `001` | `10` | `01` | `011` |',
          '| `00` | `10` | `010` | `10` | `10` | `100` |',
          '| `00` | `11` | `011` | `10` | `11` | `101` |',
          '| `01` | `00` | `001` | `11` | `00` | `011` |',
          '| `01` | `01` | `010` | `11` | `01` | `100` |',
          '| `01` | `10` | `011` | `11` | `10` | `101` |',
          '| `01` | `11` | `100` | `11` | `11` | `110` |',
        ].join('\n'),
      },
      {
        label: '5(b)',
        marks: 2,
        question: 'Draw the logic diagram of the 2-bit Parallel Adder.',
        answerMarkdown: [
          '- **LSB stage (Half Adder):** $S_0 = A_0 \\oplus B_0$, carry $C_1 = A_0 B_0$.',
          '- **MSB stage (Full Adder):** $S_1 = A_1 \\oplus B_1 \\oplus C_1$, carry $C_{\\text{out}} = A_1 B_1 + C_1(A_1 \\oplus B_1)$.',
          '```text',
          'A0, B0 ──► [Half Adder] ──► S0',
          '                │ C1',
          'A1, B1 ──► [Full Adder] ──► S1, Cout',
          '```',
        ].join('\n\n'),
      },
      {
        label: '5(c)',
        marks: 2,
        question: 'Write the Verilog gate-level description of the 2-bit Parallel Adder.',
        answerMarkdown: [
          '```verilog',
          'module adder_2bit (input [1:0] A, B, output [1:0] S, output Cout);',
          '  wire c1, p1, g1, t1;',
          '  xor (S[0], A[0], B[0]);',
          '  and (c1, A[0], B[0]);',
          '  xor (p1, A[1], B[1]);',
          '  xor (S[1], p1, c1);',
          '  and (g1, A[1], B[1]);',
          '  and (t1, p1, c1);',
          '  or  (Cout, g1, t1);',
          'endmodule',
          '```',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'dld23-q6',
    number: 'Q6',
    title: 'Value Detector ($\\le 2$), NAND 2:4 Decoder & 5:32 Decoder',
    topic: 'Decoders & Combinational Design',
    totalMarks: 6,
    parts: [
      {
        label: '6(a)',
        marks: 2,
        question: 'Design a 3-input combinational circuit whose output is $1$ when the binary input value is $\\le 2$, and $0$ otherwise.',
        answerMarkdown: [
          '- Output is $1$ for minterms $0, 1, 2$: $F(x,y,z) = \\sum m(0,1,2) = x\'y\'z\' + x\'y\'z + x\'yz\'$.',
          '- Minimized expression: **$F = x\'y\' + x\'z\' = x\'(y\' + z\')$** *(1 OR + 1 AND gate on $x\',y\',z\'$)*.',
        ].join('\n\n'),
      },
      {
        label: '6(b)',
        marks: 2,
        question: 'Draw the logic diagram of a 2-to-4-line decoder using NAND gates only with an enable input.',
        answerMarkdown: [
          '- Use two 2-input NAND gates wired as inverters to generate $A\'$ and $B\'$ (and $E\'$ if enable is active-low $E_n$, feed $E = E_n\'$).',
          '- Four 3-input NAND gates drive active-low outputs:',
          '  - $D_0\' = (E \\cdot A\' \\cdot B\')\'$, $\\ D_1\' = (E \\cdot A\' \\cdot B)\'$, $\\ D_2\' = (E \\cdot A \\cdot B\')\'$, $\\ D_3\' = (E \\cdot A \\cdot B)\'$.',
        ].join('\n\n'),
      },
      {
        label: '6(c)',
        marks: 2,
        question: 'Construct a 5-to-32-line decoder using four 3-to-8 decoders with enable and one 2-to-4 decoder.',
        answerMarkdown: [
          '- Connect lower address bits $(A_2, A_1, A_0)$ in parallel to all four 3-to-8 decoders.',
          '- Feed upper bits $(A_4, A_3)$ to the 2-to-4 decoder; route its 4 outputs $Y_0\\dots Y_3$ to the Enable ($E$) pins of the four 3-to-8 decoders to select blocks $D_{0..7}, D_{8..15}, D_{16..23}, D_{24..31}$.',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'dld23-q7',
    number: 'Q7',
    title: 'Full Adder Using Two 4:1 Multiplexers',
    topic: 'Multiplexers & HDL',
    totalMarks: 6,
    parts: [
      {
        label: '7(a)',
        marks: 2,
        question: 'List the truth table of a Full Adder.',
        answerMarkdown: [
          '| $A$ | $B$ | $C_{\\text{in}}$ | $S$ | $C_{\\text{out}}$ |',
          '|---|---|---|---|---|',
          '| 0 | 0 | 0 | 0 | 0 |',
          '| 0 | 0 | 1 | 1 | 0 |',
          '| 0 | 1 | 0 | 1 | 0 |',
          '| 0 | 1 | 1 | 0 | 1 |',
          '| 1 | 0 | 0 | 1 | 0 |',
          '| 1 | 0 | 1 | 0 | 1 |',
          '| 1 | 1 | 0 | 0 | 1 |',
          '| 1 | 1 | 1 | 1 | 1 |',
        ].join('\n'),
      },
      {
        label: '7(b)',
        marks: 2,
        question: 'Implement the Full Adder using two $4 \\times 1$ multiplexers.',
        answerMarkdown: [
          'Connect select lines $S_1 = A,\\ S_0 = B$ to both $4 \\times 1$ MUXes:',
          '- **MUX 1 (Sum $S$):** $I_0 = C_{\\text{in}},\\ I_1 = C_{\\text{in}}\',\\ I_2 = C_{\\text{in}}\',\\ I_3 = C_{\\text{in}}$.',
          '- **MUX 2 (Carry $C_{\\text{out}}$):** $I_0 = 0,\\ I_1 = C_{\\text{in}},\\ I_2 = C_{\\text{in}},\\ I_3 = 1$.',
        ].join('\n\n'),
      },
      {
        label: '7(c)',
        marks: 2,
        question: 'Write the HDL description of the Full Adder using $4 \\times 1$ multiplexers.',
        answerMarkdown: [
          '```verilog',
          'module mux4x1 (input [3:0] I, input [1:0] S, output Y);',
          '  assign Y = I[S];',
          'endmodule',
          'module fa_mux (input A, B, Cin, output S, Cout);',
          '  mux4x1 M1 ({Cin, ~Cin, ~Cin, Cin}, {A, B}, S);',
          '  mux4x1 M2 ({1\'b1, Cin, Cin, 1\'b0}, {A, B}, Cout);',
          'endmodule',
          '```',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'dld23-q8',
    number: 'Q8',
    title: 'Sequential Tables, Coupled JK FFs & +ve Edge Async Counter',
    topic: 'Flip-Flops & Ripple Counters',
    totalMarks: 6,
    parts: [
      {
        label: '8(a)',
        marks: 2,
        question: 'Explain the differences among a truth table, state table, characteristic table, and excitation table.',
        answerMarkdown: [
          '- **Truth Table:** Lists combinational output values for all input combinations.',
          '- **Characteristic Table:** Defines a flip-flop’s next state $Q(t+1)$ from its control inputs and present state $Q(t)$.',
          '- **Excitation Table:** Gives required flip-flop inputs for each transition $Q(t) \\to Q(t+1)$ (used in counter design).',
          '- **State Table:** Tabulates present state, inputs, next state, and outputs for a complete sequential circuit.',
        ].join('\n\n'),
      },
      {
        label: '8(b)',
        marks: 2,
        question: 'The outputs $(Q_1, Q_2)$ of the two JK flip-flops shown are initialized to $(0, 0)$. Find the sequence generated at $Q_1$.',
        answerMarkdown: [
          '- From the feedback wiring: $J_1 = Q_2\',\\ K_1 = Q_2 \\implies Q_1^+ = Q_2\'$; and $J_2 = Q_1,\\ K_2 = Q_1\' \\implies Q_2^+ = Q_1$.',
          '- State cycle on positive clock edges: $(0,0) \\to (1,0) \\to (1,1) \\to (0,1) \\to (0,0)$.',
          '- Sequence generated at $Q_1$: **`1, 1, 0, 0, 1, 1, ...`** *(repeating period 4)*.',
        ].join('\n\n'),
      },
      {
        label: '8(c)',
        marks: 2,
        question: 'Design a 3-bit Asynchronous down counter with positive-edge triggered T Flip-Flops.',
        answerMarkdown: [
          '- Tie all toggle inputs high: $T_0 = T_1 = T_2 = 1$.',
          '- Apply external clock to `CLK` of LSB FF ($Q_0$).',
          '- Since FFs are **positive-edge triggered**, connect **$Q_0$** directly to `CLK` of $\\text{FF}_1$ ($Q_1$) and **$Q_1$** directly to `CLK` of $\\text{FF}_2$ ($Q_2$) — toggling higher bits on $0 \\to 1$ transitions yields `111 -> 110 -> ... -> 000`.',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'dld23-q9',
    number: 'Q9',
    title: '3-Bit Synchronous Down Counter Using D Flip-Flops',
    topic: 'Synchronous Counter Design',
    totalMarks: 6,
    parts: [
      {
        label: '9(a)',
        marks: 2,
        question: 'Draw the state diagram and list the state table for a 3-bit synchronous down counter with D flip-flops.',
        answerMarkdown: [
          '- **State cycle:** `111 -> 110 -> 101 -> 100 -> 011 -> 010 -> 001 -> 000 -> 111`.',
          '',
          '| Present $Q_2Q_1Q_0$ | Next $Q_2^+Q_1^+Q_0^+$ | $D_2\\ D_1\\ D_0$ |',
          '|---|---|---|',
          '| `111` | `110` | `1 1 0` |',
          '| `110` | `101` | `1 0 1` |',
          '| `101` | `100` | `1 0 0` |',
          '| `100` | `011` | `0 1 1` |',
          '| `011` | `010` | `0 1 0` |',
          '| `010` | `001` | `0 0 1` |',
          '| `001` | `000` | `0 0 0` |',
          '| `000` | `111` | `1 1 1` |',
        ].join('\n'),
      },
      {
        label: '9(b)',
        marks: 2,
        question: 'Derive the D flip-flop input equations for the 3-bit synchronous down counter.',
        answerMarkdown: [
          'Since $D_i = Q_i^+$, K-map simplification of the state table gives:',
          '- $D_0 = Q_0\'$',
          '- $D_1 = Q_1 Q_0 + Q_1\' Q_0\' = (Q_1 \\oplus Q_0)\'$',
          '- $D_2 = Q_2(Q_1 + Q_0) + Q_2\' Q_1\' Q_0\' = Q_2 \\oplus (Q_1\' Q_0\')$',
        ].join('\n\n'),
      },
      {
        label: '9(c)',
        marks: 2,
        question: 'Draw the logic diagram of the 3-bit synchronous down counter with D flip-flops.',
        answerMarkdown: [
          '- Connect a common `CLK` to all three D flip-flops ($Q_2, Q_1, Q_0$).',
          '- Feed $Q_0\'$ to $D_0$; feed $(Q_1 \\oplus Q_0)\'$ (XNOR) to $D_1$; feed $Q_2 \\oplus (Q_1\' Q_0\')$ (AND of $Q_1\',Q_0\'$ XORed with $Q_2$) to $D_2$.',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'dld23-q10',
    number: 'Q10',
    title: 'PISO Shift Register, $4\\text{K}\\times 16$ Memory & PLA Dot Matrix',
    topic: 'Shift Registers, Memory & PLA',
    totalMarks: 6,
    parts: [
      {
        label: '10(a)',
        marks: 2,
        question: 'Explain the operation of a PISO (Parallel-In Serial-Out) shift register.',
        answerMarkdown: [
          '- **Load Mode (`Shift/Load\' = 0`):** All $n$ input bits $D_0\\dots D_{n-1}$ are loaded simultaneously into the flip-flops on a single clock edge via MUX/AND-OR gating.',
          '- **Shift Mode (`Shift/Load\' = 1`):** Each clock pulse shifts stored bits one stage toward the serial output pin, shifting out $n$ bits in $n-1$ subsequent clocks.',
        ].join('\n\n'),
      },
      {
        label: '10(b)',
        marks: 2,
        question: 'How many address lines and data I/O lines are needed for a $4\\text{K} \\times 16$ memory? Find its byte capacity.',
        answerMarkdown: [
          '- **Address lines:** $4\\text{K} = 4 \\times 1024 = 2^{12}$ words $\\implies$ **`12` address lines**.',
          '- **Data I/O lines:** **`16` data lines** (word width $= 16\\text{ bits} = 2\\text{ bytes}$).',
          '- **Total capacity:** $4096 \\times 2\\text{ bytes} = \\mathbf{8192\\text{ bytes}}$ ($8\\text{ KB}$).',
        ].join('\n\n'),
      },
      {
        label: '10(c)',
        marks: 2,
        question: 'Determine the Boolean function $F$ implemented by the given PLA diagram with inputs $P, Q, R$.',
        answerMarkdown: [
          'Reading programmed dots across vertical lines $P, P\', Q, Q\', R, R\'$:',
          '- Top AND gate (dots on $P\', Q\', R$): $T_1 = P\' Q\' R$',
          '- Middle AND gate (dots on $P\', Q, R$): $T_2 = P\' Q R$',
          '- Bottom AND gate (dots on $P, Q\', R$): $T_3 = P Q\' R$',
          '- Output OR gate sums all three product terms:',
          '$$F = P\'Q\'R + P\'QR + PQ\'R = P\'R(Q\'+Q) + PQ\'R = R(P\' + PQ\') = \\mathbf{P\'R + Q\'R}$$',
        ].join('\n\n'),
      },
    ],
  },
];

const dldPyq24to18Sections: ExamSection[] = [
  {
    id: 'pyq-jan24',
    label: 'Jan 2024 (EET1211)',
    subtitle: 'Pages 1–4 · Complete End-Semester Solutions (Q1–Q10)',
    questions: [
      {
        id: 'pyq24-q1',
        number: 'Q1',
        title: 'Base Conversions, 1’s Complement & Weighted Codes',
        topic: 'Number Systems & Codes',
        totalMarks: 6,
        parts: [
          {
            label: '1(a)',
            marks: 2,
            question: 'Convert $(757.25)_{10}$ to hexadecimal and then to binary.',
            answerMarkdown:
              '- Divide $757$ by $16$: $757 = 2\\cdot 16^2 + 15\\cdot 16 + 5 \\implies (2\\text{F}5)_{16}$; $0.25 \\times 16 = 4.0 \\implies \\mathbf{(2\\text{F}5.4)_{16}}$.\n- Expand each hex digit to 4 bits: `0010 1111 0101 . 0100` $= \\mathbf{(1011110101.01)_2}$.',
          },
          {
            label: '1(b)',
            marks: 2,
            question: 'Perform $(-18)_{10} + 25_{10}$ in binary using 6-bit 1’s complement.',
            answerMarkdown:
              '- $+18 = 010010_2 \\implies -18 = 101101_2$ (1’s complement); $+25 = 011001_2$.\n- Add: $101101_2 + 011001_2 = 1\\ 000110_2$; add end-around carry $1 \\implies \\mathbf{(000111)_2 = (+7)_{10}}$.',
          },
          {
            label: '1(c)',
            marks: 2,
            question: 'Represent $(753)_{10}$ in 6311 weighted code and Gray code.',
            answerMarkdown:
              '- **6311 code:** $7 = 6+1 \\to 1010,\\ 5 = 3+1+1 \\to 0111,\\ 3 = 3 \\to 0100 \\implies \\mathbf{(1010\\ 0111\\ 0100)_{6311}}$.\n- **Gray code:** Binary $753_{10} = 1011110001_2$; $G_i = B_i \\oplus B_{i+1} \\implies \\mathbf{(1110001001)_{\\text{Gray}}}$.',
          },
        ],
      },
      {
        id: 'pyq24-q2',
        number: 'Q2',
        title: 'Cascaded XOR Gates, Algebraic Minimization & 2-Input NAND',
        topic: 'Boolean Algebra & Gates',
        totalMarks: 6,
        parts: [
          {
            label: '2(a)',
            marks: 2,
            question: 'Write the expression for output $Y$ of the cascaded XOR gate chain ($1 \\oplus X \\oplus X \\oplus \\dots$ with $n$ XOR gates).',
            answerMarkdown:
              '- Gate 1 outputs $1 \\oplus X = X\'$; Gate 2 outputs $X\' \\oplus X = 1$; Gate 3 outputs $1 \\oplus X = X\'$, alternating every stage.\n- For $n$ XOR gates ($Y = 1 \\oplus X \\oplus \\dots \\oplus X$): **$Y = 1$** if $n$ is **even**, and **$Y = X\'$** if $n$ is **odd**.',
          },
          {
            label: '2(b)',
            marks: 2,
            question: 'Simplify $F = (yz\' + x\'w)(xy\' + zw\')$ to a minimum number of literals.',
            answerMarkdown:
              '$$F = x(y y\')z\' + y(z\' z)w\' + (x\' x)y\'w + x\'(w w\')z = 0 + 0 + 0 + 0 = \\mathbf{0}$$',
          },
          {
            label: '2(c)',
            marks: 2,
            question: 'Implement $F = AB + CD$ using only 2-input NAND gates.',
            answerMarkdown:
              '- Apply De Morgan’s law: $F = AB + CD = \\big[(AB)\' \\cdot (CD)\'\\big]\'$.\n- Realized with **three 2-input NAND gates**: Gate 1 computes $(AB)\'$, Gate 2 computes $(CD)\'$, and Gate 3 NANDs both outputs to produce $AB + CD$.',
          },
        ],
      },
      {
        id: 'pyq24-q3',
        number: 'Q3',
        title: 'K-Map Minimization, XOR+AND Form & Minimal POS',
        topic: 'K-Maps & Logic Realization',
        totalMarks: 6,
        parts: [
          {
            label: '3(a)',
            marks: 2,
            question: 'Simplify $F(A,B,C,D) = \\sum m(0,3,7,8,9,11,12,13) + d(1,4,14,15)$ using K-map.',
            answerMarkdown:
              '- Quad $\\{3,7,11,15\\} \\to CD$ (essential PI covering $m_3, m_7$).\n- Quad $\\{0,1,8,9\\} \\to B\'C\'$ (covers $m_0$).\n- Quad $\\{8,9,12,13\\} \\to AC\'$ (covers $m_8,m_9,m_{12},m_{13}$).\n- **Minimal SOP:** **$F = CD + B\'C\' + AC\'$**.',
          },
          {
            label: '3(b)',
            marks: 2,
            question: 'Implement $F = A\'B\'CD + A\'BCD\' + AB\'C\'D + ABC\'D\'$ using exclusive-OR and AND gates.',
            answerMarkdown:
              '$$F = A\'C(B\'D + BD\') + AC\'(B\'D + BD\') = (A\'C + AC\')(B \\oplus D) = \\mathbf{(A \\oplus C)(B \\oplus D)}$$\n\nRequires **two 2-input XOR gates** feeding **one 2-input AND gate**.',
          },
          {
            label: '3(c)',
            marks: 2,
            question: 'Find the minimum POS expression for $F(A,B,C,D) = \\sum m(1,3,4,5,6,7,9,12,13)$ using K-map.',
            answerMarkdown:
              '- Group the zeros $\\{0,2,8,10,11,14,15\\}$:\n  - Quad $\\{0,2,8,10\\} \\to (B + D)$\n  - Quad $\\{10,11,14,15\\} \\to (A\' + C\')$\n- **Minimal POS:** **$F = (B + D)(A\' + C\')$**.',
          },
        ],
      },
      {
        id: 'pyq24-q4',
        number: 'Q4',
        title: 'PLA Circuit, Quine-McCluskey & Map-Entered Variables',
        topic: 'PLDs, QM & MEV',
        totalMarks: 6,
        parts: [
          {
            label: '4(a)',
            marks: 2,
            question: 'Draw a PLA circuit implementing $F_1 = (AB+AC+BC)\'$ and $F_2 = AB + AC + ABC\'$.',
            answerMarkdown:
              '- Expand to SOP: $F_1 = A\'B\' + A\'C\' + B\'C\'$, and $F_2 = AB + AC$ (absorbing $ABC\'$).\n- Program **5 AND product lines** ($A\'B\', A\'C\', B\'C\', AB, AC$) across inputs $A, B, C$; OR-plane sums lines $1..3$ for $F_1$ and lines $4..5$ for $F_2$.',
          },
          {
            label: '4(b)',
            marks: 2,
            question: 'Find all prime implicants of $F(A,B,C,D) = \\sum m(1,3,5,6,8,9,12,14,15) + d(4,10,13)$ using Quine-McCluskey.',
            answerMarkdown:
              '- Grouping minterms & don’t-cares by bit count and combining pairs/quads yields **6 Prime Implicants**:\n  - Quads: $C\'D\\ (1,5,9,13)$, $BD\'\\ (4,6,12,14)$, $AC\'\\ (8,9,12,13)$, $AD\'\\ (8,10,12,14)$\n  - Pairs: $A\'B\'D\\ (1,3)$, $ABC\\ (14,15)$\n- Minimal cover: $F = A\'B\'D + C\'D + BD\' + ABC + AC\'$.',
          },
          {
            label: '4(c)',
            marks: 2,
            question: 'Use MEV to solve $F(A,B,C,D,E) = \\sum m(0,4,5,7,9) + d(6,11) + E(m_1 + m_{15})$.',
            answerMarkdown:
              '- Cover `1` cells $\\{0,4,5,7,9\\}$ with $d(6,11)$: $A\'B\\ (4,5,6,7) + A\'C\'D\'\\ (0,4) + AB\'D\\ (9,11)$.\n- Cover `E` cells $\\{1,15\\}$ treating `1`s and `d`s as don’t-cares: $E(A\'C\' + ACD)$.\n- **Result:** **$F = A\'B + A\'C\'D\' + AB\'D + E(A\'C\' + ACD)$**.',
          },
        ],
      },
      {
        id: 'pyq24-q5',
        number: 'Q5',
        title: '4-Bit Excess-3 to BCD Code Converter',
        topic: 'Code Converters',
        totalMarks: 6,
        parts: [
          {
            label: '5(a)',
            marks: 2,
            question: 'Write the truth table for the 4-bit Excess-3 $(W,X,Y,Z)$ to BCD $(A,B,C,D)$ converter.',
            answerMarkdown: [
              '| XS-3 $(WXYZ)$ | BCD $(ABCD)$ | XS-3 $(WXYZ)$ | BCD $(ABCD)$ |',
              '|---|---|---|---|',
              '| `0011` (3) | `0000` (0) | `1000` (8) | `0101` (5) |',
              '| `0100` (4) | `0001` (1) | `1001` (9) | `0110` (6) |',
              '| `0101` (5) | `0010` (2) | `1010` (10) | `0111` (7) |',
              '| `0110` (6) | `0011` (3) | `1011` (11) | `1000` (8) |',
              '| `0111` (7) | `0100` (4) | `1100` (12) | `1001` (9) |',
              '',
              '*(Inputs `0000–0010` and `1101–1111` are don’t-care conditions $X$.)*',
            ].join('\n'),
          },
          {
            label: '5(b)',
            marks: 2,
            question: 'Derive the minimized Boolean expression for each output of the Excess-3 to BCD converter.',
            answerMarkdown: [
              '- $A = WX + WYZ = W(X + YZ)$',
              '- $B = X\'Y\' + X\'Z\' + XYZ = X\'(Y\' + Z\') + XYZ$',
              '- $C = Y\'Z + YZ\' = Y \\oplus Z$',
              '- $D = Z\'$',
            ].join('\n'),
          },
          {
            label: '5(c)',
            marks: 2,
            question: 'Draw the logic diagram for the 4-bit Excess-3 to BCD converter.',
            answerMarkdown:
              '- Implement $D = Z\'$ (1 NOT), $C = Y \\oplus Z$ (1 XOR), $B = X\'(Y\'+Z\') + XYZ$ (AND-OR/XOR network), and $A = W(X + YZ)$ (AND/OR gates) from inputs $W, X, Y, Z$.',
          },
        ],
      },
      {
        id: 'pyq24-q6',
        number: 'Q6',
        title: '4-Bit Binary to Gray Code Converter',
        topic: 'Code Converters',
        totalMarks: 6,
        parts: [
          {
            label: '6(a)',
            marks: 2,
            question: 'Write the truth table converting 4-bit Binary $(B_3B_2B_1B_0)$ to Gray code $(G_3G_2G_1G_0)$.',
            answerMarkdown: [
              '| Bin $B_3B_2B_1B_0$ | Gray $G_3G_2G_1G_0$ | Bin $B_3B_2B_1B_0$ | Gray $G_3G_2G_1G_0$ |',
              '|---|---|---|---|',
              '| `0000` | `0000` | `1000` | `1100` |',
              '| `0001` | `0001` | `1001` | `1101` |',
              '| `0010` | `0011` | `1010` | `1111` |',
              '| `0011` | `0010` | `1011` | `1110` |',
              '| `0100` | `0110` | `1100` | `1010` |',
              '| `0101` | `0111` | `1101` | `1011` |',
              '| `0110` | `0101` | `1110` | `1001` |',
              '| `0111` | `0100` | `1111` | `1000` |',
            ].join('\n'),
          },
          {
            label: '6(b)',
            marks: 2,
            question: 'Derive the minimized Boolean expression for each Gray code output.',
            answerMarkdown: '- $G_3 = B_3$, $\\ G_2 = B_3 \\oplus B_2$, $\\ G_1 = B_2 \\oplus B_1$, $\\ G_0 = B_1 \\oplus B_0$.',
          },
          {
            label: '6(c)',
            marks: 2,
            question: 'Draw the logic diagram for the 4-bit Binary to Gray code converter.',
            answerMarkdown:
              '- Wire $B_3$ directly to $G_3$, and connect three 2-input XOR gates: $(B_3, B_2) \\to G_2$, $(B_2, B_1) \\to G_1$, and $(B_1, B_0) \\to G_0$.',
          },
        ],
      },
      {
        id: 'pyq24-q7',
        number: 'Q7',
        title: 'Full Adder Design, HDL & PAL Implementation',
        topic: 'Arithmetic & PLDs',
        totalMarks: 6,
        parts: [
          {
            label: '7(a)',
            marks: 2,
            question: 'Design a Full Adder circuit.',
            answerMarkdown:
              '- **Truth table:** $S = \\sum m(1,2,4,7)$, $C_{\\text{out}} = \\sum m(3,5,6,7)$.\n- **Equations:** $S = A \\oplus B \\oplus C_{\\text{in}}$, $C_{\\text{out}} = AB + C_{\\text{in}}(A \\oplus B)$ (two Half Adders + one OR gate).',
          },
          {
            label: '7(b)',
            marks: 2,
            question: 'Write the HDL description of a Full Adder circuit.',
            answerMarkdown: [
              '```verilog',
              'module full_adder (input A, B, Cin, output S, Cout);',
              '  assign S    = A ^ B ^ Cin;',
              '  assign Cout = (A & B) | (Cin & (A ^ B));',
              'endmodule',
              '```',
            ].join('\n'),
          },
          {
            label: '7(c)',
            marks: 2,
            question: 'Implement a Full Adder using Programmable Array Logic (PAL).',
            answerMarkdown:
              '- Program 4 AND lines for $S = A\'B\'C_{\\text{in}} + A\'BC_{\\text{in}}\' + AB\'C_{\\text{in}}\' + ABC_{\\text{in}}$ into OR gate 1, and 3 AND lines for $C_{\\text{out}} = AB + AC_{\\text{in}} + BC_{\\text{in}}$ into OR gate 2.',
          },
        ],
      },
      {
        id: 'pyq24-q8',
        number: 'Q8',
        title: '4-Input Priority Encoder ($D_0 > D_1 > D_2 > D_3$)',
        topic: 'Encoders & HDL',
        totalMarks: 6,
        parts: [
          {
            label: '8(a)',
            marks: 2,
            question: 'Derive the minimized expressions for outputs $X, Y, V$ with priority $D_0 > D_1 > D_2 > D_3$.',
            answerMarkdown: [
              '| $D_3D_2D_1D_0$ | $X$ | $Y$ | $V$ |',
              '|---|---|---|---|',
              '| `0000` | $\\times$ | $\\times$ | `0` |',
              '| `xxx1` ($D_0=1$) | `0` | `0` | `1` |',
              '| `xx10` ($D_1=1$) | `0` | `1` | `1` |',
              '| `x100` ($D_2=1$) | `1` | `0` | `1` |',
              '| `1000` ($D_3=1$) | `1` | `1` | `1` |',
              '',
              '- **Minimized:** $V = D_0 + D_1 + D_2 + D_3$, $X = D_0\'D_1\'$, $Y = D_0\'(D_1 + D_2\')$.',
            ].join('\n'),
          },
          {
            label: '8(b)',
            marks: 2,
            question: 'Draw the logic circuit diagram for the priority encoder.',
            answerMarkdown:
              '- 4-input OR gate produces $V = D_0+D_1+D_2+D_3$; AND gate $(D_0\', D_1\')$ gives $X$; OR gate $(D_1, D_2\')$ followed by AND with $D_0\'$ gives $Y$.',
          },
          {
            label: '8(c)',
            marks: 2,
            question: 'Write the Verilog HDL code for the priority encoder.',
            answerMarkdown: [
              '```verilog',
              'module prio_enc_4to2 (input [3:0] D, output reg X, Y, output V);',
              '  assign V = |D;',
              '  always @(*) begin',
              '    if (D[0])      {X, Y} = 2\'b00;',
              '    else if (D[1]) {X, Y} = 2\'b01;',
              '    else if (D[2]) {X, Y} = 2\'b10;',
              '    else if (D[3]) {X, Y} = 2\'b11;',
              '    else           {X, Y} = 2\'bxx;',
              '  end',
              'endmodule',
              '```',
            ].join('\n'),
          },
        ],
      },
      {
        id: 'pyq24-q9',
        number: 'Q9',
        title: '2×1 MUX, Decoder Full Subtractor & D Flip-Flop Tables',
        topic: 'Combinational & Flip-Flops',
        totalMarks: 6,
        parts: [
          {
            label: '9(a)',
            marks: 2,
            question: 'Explain a $2 \\times 1$ Multiplexer with truth table and logic diagram.',
            answerMarkdown:
              '- Selects one of two data lines ($I_0, I_1$) via select $S$: $S=0 \\implies Y=I_0$, $S=1 \\implies Y=I_1$.\n- **Equation:** $Y = S\'I_0 + SI_1$ (1 NOT, 2 AND, 1 OR gate).',
          },
          {
            label: '9(b)',
            marks: 2,
            question: 'Implement a Full Subtractor using a 3:8 decoder and external OR gates.',
            answerMarkdown:
              '- Connect $(X, Y, B_{\\text{in}})$ to decoder inputs $(A_2, A_1, A_0)$.\n- **Difference:** $D = \\sum m(1,2,4,7)$ via 4-input OR on $m_1,m_2,m_4,m_7$.\n- **Borrow:** $B_{\\text{out}} = \\sum m(1,2,3,7)$ via 4-input OR on $m_1,m_2,m_3,m_7$.',
          },
          {
            label: '9(c)',
            marks: 2,
            question: 'Give the characteristic table and excitation table of a D Flip-Flop.',
            answerMarkdown:
              '- **Characteristic table:** $D=0 \\implies Q(t+1)=0$; $D=1 \\implies Q(t+1)=1$ (equation: $Q(t+1) = D$).\n- **Excitation table:** $0\\to 0 \\Rightarrow D=0$; $0\\to 1 \\Rightarrow D=1$; $1\\to 0 \\Rightarrow D=0$; $1\\to 1 \\Rightarrow D=1$ ($D = Q(t+1)$).',
          },
        ],
      },
      {
        id: 'pyq24-q10',
        number: 'Q10',
        title: '3-Bit Synchronous Down Counter (T Flip-Flops)',
        topic: 'Synchronous Counters',
        totalMarks: 6,
        parts: [
          {
            label: '10(a)',
            marks: 2,
            question: 'Draw the state diagram and state table for a 3-bit synchronous down counter.',
            answerMarkdown:
              '- **Cyclic state diagram:** $111 \\to 110 \\to 101 \\to 100 \\to 011 \\to 010 \\to 001 \\to 000 \\to 111$.\n- **State table:** Each present state $(Q_2Q_1Q_0)$ transitions to $(Q_2Q_1Q_0 - 1) \\bmod 8$ with T-FF excitations $T_i = Q_i \\oplus Q_i^+$.',
          },
          {
            label: '10(b)',
            marks: 2,
            question: 'Derive the simplified T Flip-Flop input equations for the 3-bit down counter.',
            answerMarkdown:
              '- **LSB:** $T_0 = 1$ (toggles every clock).\n- **Middle bit:** $T_1 = Q_0\'$ ($Q_1$ toggles whenever $Q_0=0$).\n- **MSB:** $T_2 = Q_1\'Q_0\'$ ($Q_2$ toggles only when $Q_1Q_0 = 00$).',
          },
          {
            label: '10(c)',
            marks: 2,
            question: 'Draw the logic diagram of the 3-bit synchronous down counter.',
            answerMarkdown:
              '- Wire a common `CLK` to all three T-FFs ($Q_2, Q_1, Q_0$); tie $T_0 = 1$, connect $Q_0\'$ to $T_1$, and feed $Q_1\'$ and $Q_0\'$ through a 2-input AND gate into $T_2$.',
          },
        ],
      },
    ],
  },
  {
    id: 'pyq-jan23',
    label: 'Jan 2023 (EET1211)',
    subtitle: 'Pages 5–8 · 60 Marks End-Semester Paper',
    questions: [
      {
        id: 'pyq23-ref',
        number: 'Q1–Q10',
        title: 'Complete Solutions Available in Dedicated Jan 2023 Paper Tab',
        topic: 'End-Sem Jan 2023',
        totalMarks: 60,
        parts: [
          {
            label: 'Q1–Q10',
            marks: 60,
            question: 'Where are all 30 sub-part solutions (1(a)–10(c)) for the Jan 2023 paper?',
            answerMarkdown:
              '- Pages 5–8 of this PDF contain the exact same **EET1211 Jan 2023** paper.\n- Open the **DLD Jan 2023** tab in the sidebar for all 30 individual 2-mark solutions (`1(a)` through `10(c)`), including Q8(b) 8:1 MUX, Q9(b) JK circuit, and Q10(c) PLA dot-matrix.',
          },
        ],
      },
    ],
  },
  {
    id: 'pyq-dec19',
    label: 'Dec 2019 (CSE1011)',
    subtitle: 'Pages 9–11 · 60 Marks End-Semester Paper',
    questions: [
      {
        id: 'pyq19d-q1',
        number: 'Q1',
        title: 'Base Conversions, BCD/XS-3 & Quadratic Base Equation',
        topic: 'Number Systems & Codes',
        totalMarks: 6,
        parts: [
          {
            label: '1(a)',
            marks: 2,
            question: 'Convert $(123)_{10}$ and $(725.25)_{10}$ into octal and hexadecimal.',
            answerMarkdown:
              '- $(123)_{10} = (173)_8 = (7\\text{B})_{16}$.\n- $(725.25)_{10}$: $725 = (1325)_8 = (2\\text{D}5)_{16}$; $0.25\\times 8 = 2 \\Rightarrow (.2)_8$, $0.25\\times 16 = 4 \\Rightarrow (.4)_{16}$ $\\implies \\mathbf{(1325.2)_8 = (2\\text{D}5.4)_{16}}$.',
          },
          {
            label: '1(b)',
            marks: 2,
            question: 'Represent decimal `2231` in BCD and Excess-3 codes.',
            answerMarkdown:
              '- **BCD (8421):** `0010 0010 0011 0001`.\n- **Excess-3 (+3 per digit: 5,5,6,4):** `0101 0101 0110 0100`.',
          },
          {
            label: '1(c)',
            marks: 2,
            question: 'Determine base $b$ if $X^2 - 13X + 22 = 0$ has roots $X = 7$ and $X = 2$.',
            answerMarkdown:
              '- Sum of roots: $7 + 2 = 9 = (13)_b = b + 3 \\implies \\mathbf{b = 6}$.\n- Verification (product): $7 \\times 2 = 14_{10} = 2(6) + 2 = (22)_6$.',
          },
        ],
      },
      {
        id: 'pyq19d-q2',
        number: 'Q2',
        title: '2’s Complement Subtraction, De Morgan’s Theorem & Duality',
        topic: 'Arithmetic & Boolean Algebra',
        totalMarks: 6,
        parts: [
          {
            label: '2(a)',
            marks: 2,
            question: 'Given $X = 1010100_2$ and $Y = 1000011_2$, compute $X-Y$ and $Y-X$ using 2’s complement.',
            answerMarkdown:
              '- **$X - Y$:** $1010100 + (0111100 + 1) = 1010100 + 0111101 = \\cancel{1}\\,0010001_2$ (carry discarded $\\implies \\mathbf{+0010001_2 = +17_{10}}$).\n- **$Y - X$:** $1000011 + 0101100 = 1101111_2$ (no carry $\\implies -(0010001_2) = \\mathbf{-17_{10}}$).',
          },
          {
            label: '2(b)',
            marks: 2,
            question: 'State De Morgan’s theorem and find the complement of $F_1 = x\'yz\' + x\'y\'z$.',
            answerMarkdown:
              '- **De Morgan’s laws:** $(A+B)\' = A\'B\'$ and $(AB)\' = A\'+B\'$.\n- $F_1\' = (x+y\'+z)(x+y+z\') = x + yz + y\'z\'$.',
          },
          {
            label: '2(c)',
            marks: 2,
            question: 'Find the dual of $F = xy\' + (y + z)(x + z\')$.',
            answerMarkdown:
              '- Swap AND $\\leftrightarrow$ OR (and $0 \\leftrightarrow 1$): **$F^D = (x + y\')(yz + xz\')$**.',
          },
        ],
      },
      {
        id: 'pyq19d-q3',
        number: 'Q3',
        title: 'Canonical SOP/POS, NOR-Only Realization & K-Map Reduction',
        topic: 'Gate Minimization',
        totalMarks: 6,
        parts: [
          {
            label: '3(a)',
            marks: 2,
            question: 'Express $F(w,x,y,z) = (w + xy\')(x + y\'z)$ in canonical SOP and canonical POS.',
            answerMarkdown:
              '- Expand: $F = wx + wy\'z + xy\'$.\n- **Canonical SOP:** $\\sum m(4, 5, 9, 12, 13, 14, 15)$.\n- **Canonical POS:** $\\prod M(0, 1, 2, 3, 6, 7, 8, 10, 11)$.',
          },
          {
            label: '3(b)',
            marks: 2,
            question: 'Implement $F(x_1, x_2, x_3) = \\sum(1, 2, 3, 4, 7)$ using NOR gates only.',
            answerMarkdown:
              '- Maxterms: $\\prod M(0, 5, 6) = (x_1+x_2+x_3)(x_1\'+x_2+x_3\')(x_1\'+x_2\'+x_3)$.\n- **2-level NOR:** $F = \\big[(x_1+x_2+x_3)\' + (x_1\'+x_2+x_3\')\' + (x_1\'+x_2\'+x_3)\'\\big]\'$.',
          },
          {
            label: '3(c)',
            marks: 2,
            question: 'Simplify $F(w,x,y,z) = \\sum(2, 3, 6, 10, 12, 13, 14, 15)$ using a K-map.',
            answerMarkdown:
              '- Quads: $\\{12,13,14,15\\} \\to wx$, $\\{2,6,10,14\\} \\to yz\'$; pair $\\{2,3\\} \\to w\'x\'y$.\n- **Result:** **$F = wx + yz\' + w\'x\'y$**.',
          },
        ],
      },
      {
        id: 'pyq19d-q4',
        number: 'Q4',
        title: 'Odd Parity Generator, NAND Complement & XNOR Dual',
        topic: 'Combinational Logic & Gates',
        totalMarks: 6,
        parts: [
          {
            label: '4(a)',
            marks: 2,
            question: 'Design a 3-bit odd parity generator circuit.',
            answerMarkdown:
              '- Parity bit $P = 1$ when $(x,y,z)$ has an even number of `1`s so total `1`s in $(x,y,z,P)$ is odd.\n- **Equation:** $P = (x \\oplus y \\oplus z)\' = x \\odot y \\odot z$ (two 2-input XOR gates + 1 NOT gate).',
          },
          {
            label: '4(b)',
            marks: 2,
            question: 'Find the complement of $F(A,B,C,D) = \\sum(0,1,2,3,4,8,9,12)$ and draw its NAND diagram.',
            answerMarkdown:
              '- $F\' = \\sum m(5,6,7,10,11,13,14,15)$.\n- K-map pairs/quads: $\\{5,7,13,15\\}\\to BD$, $\\{6,7,14,15\\}\\to BC$, $\\{10,11,14,15\\}\\to AC \\implies \\mathbf{F\' = BD + BC + AC}$.\n- **NAND:** $F\' = [(BD)\'(BC)\'(AC)\']\'$.',
          },
          {
            label: '4(c)',
            marks: 2,
            question: 'Find the dual of the XNOR gate ($F = xy + x\'y\'$).',
            answerMarkdown:
              '- $F^D = (x + y)(x\' + y\') = xy\' + x\'y = x \\oplus y = (x \\odot y)\'$ (the **XOR** gate).',
          },
        ],
      },
      {
        id: 'pyq19d-q5',
        number: 'Q5',
        title: '3-Bit +2 / −3 Arithmetic Circuit & Verilog HDL',
        topic: 'Combinational Design & HDL',
        totalMarks: 6,
        parts: [
          {
            label: '5(a)',
            marks: 2,
            question: 'Write the truth table for inputs $X,Y,Z$ producing $A,B,C$ ($+2$ for `0–3`, $-3$ for `4–7`).',
            answerMarkdown: [
              '| $XYZ$ | Output $ABC$ | $XYZ$ | Output $ABC$ |',
              '|---|---|---|---|',
              '| `000` (0) | `010` (2) | `100` (4) | `001` (1) |',
              '| `001` (1) | `011` (3) | `101` (5) | `010` (2) |',
              '| `010` (2) | `100` (4) | `110` (6) | `011` (3) |',
              '| `011` (3) | `101` (5) | `111` (7) | `100` (4) |',
            ].join('\n'),
          },
          {
            label: '5(b)',
            marks: 2,
            question: 'Derive the minimized equations and draw the logic diagram for $A, B, C$.',
            answerMarkdown:
              '- $A = \\sum m(2,3,7) = X\'Y + YZ = Y(X\'+Z)$.\n- $B = \\sum m(0,1,5,6) = X\'Y\' + Y\'Z + XYZ\'$.\n- $C = \\sum m(1,3,4,6) = X \\oplus Z$.',
          },
          {
            label: '5(c)',
            marks: 2,
            question: 'Write the Verilog HDL code for the $+2/-3$ circuit.',
            answerMarkdown: [
              '```verilog',
              'module add2_sub3 (input X, Y, Z, output A, B, C);',
              '  assign A = Y & (~X | Z);',
              '  assign B = (~X & ~Y) | (~Y & Z) | (X & Y & ~Z);',
              '  assign C = X ^ Z;',
              'endmodule',
              '```',
            ].join('\n'),
          },
        ],
      },
      {
        id: 'pyq19d-q6',
        number: 'Q6',
        title: '16:1 MUX Design, 3:8 Decoder Realization & Verilog 2:1 MUX',
        topic: 'Multiplexers & Decoders',
        totalMarks: 6,
        parts: [
          {
            label: '6(a)',
            marks: 2,
            question: 'Construct a $16 \\times 1$ Multiplexer using two $8 \\times 1$ MUXes and one $2 \\times 1$ MUX.',
            answerMarkdown:
              '- Feed inputs $I_0\\dots I_7$ into the upper $8\\times 1$ MUX and $I_8\\dots I_{15}$ into the lower $8\\times 1$ MUX, both controlled by $(S_2, S_1, S_0)$.\n- Connect their two outputs to the data inputs of a $2\\times 1$ MUX controlled by $S_3$ (MSB).',
          },
          {
            label: '6(b)',
            marks: 2,
            question: 'Implement $F_1 = \\sum(0,5,7)$ and $F_2 = \\sum(2,3,4)$ using a 3:8 decoder and external OR gates.',
            answerMarkdown:
              '- Connect $(x,y,z)$ to the 3:8 decoder inputs.\n- **$F_1$:** 3-input OR gate on outputs $m_0, m_5, m_7$.\n- **$F_2$:** 3-input OR gate on outputs $m_2, m_3, m_4$.',
          },
          {
            label: '6(c)',
            marks: 2,
            question: 'Write Verilog HDL code for a 2:1 Multiplexer with Enable.',
            answerMarkdown: [
              '```verilog',
              'module mux2to1_en (input I0, I1, S, En, output Y);',
              '  assign Y = En ? (S ? I1 : I0) : 1\'b0;',
              'endmodule',
              '```',
            ].join('\n'),
          },
        ],
      },
      {
        id: 'pyq19d-q7',
        number: 'Q7',
        title: 'Edge-Triggered D-FF, Custom Flip-Flop & JK via D-FF + MUX',
        topic: 'Latches & Flip-Flops',
        totalMarks: 6,
        parts: [
          {
            label: '7(a)',
            marks: 2,
            question: 'Explain the construction of a positive-edge-triggered D Flip-Flop.',
            answerMarkdown:
              '- Built from three cross-coupled SR-NAND latches (two input latches capture $D$ while $\\text{CLK}=0$ and lock it when $\\text{CLK}: 0\\to 1$, driving the output SR latch).\n- Only transitions at the rising clock edge propagate to $Q$, preventing transparency.',
          },
          {
            label: '7(b)',
            marks: 2,
            question: 'Derive the characteristic equation of a flip-flop with $AB=00\\to 0,\\ 01\\to Q,\\ 10\\to Q\',\\ 11\\to 1$.',
            answerMarkdown:
              '- From the table: $Q(t+1) = A\'BQ + AB\'Q\' + AB = AB(Q+Q\') + A\'BQ + AB\'Q\' = \\mathbf{AQ\' + BQ}$.',
          },
          {
            label: '7(c)',
            marks: 2,
            question: 'Implement a JK Flip-Flop using a D Flip-Flop, a 2:1 MUX, and an inverter.',
            answerMarkdown:
              '- Characteristic equation: $Q(t+1) = JQ\' + K\'Q$.\n- Tie $Q$ to the 2:1 MUX select line ($S = Q$), connect $I_0 = J$ and $I_1 = K\'$ (via the inverter), and wire the MUX output to $D$.',
          },
        ],
      },
      {
        id: 'pyq19d-q8',
        number: 'Q8',
        title: '3-Bit PISO Shift Register, D-FF HDL & Sequential Analysis',
        topic: 'Registers & Sequential Analysis',
        totalMarks: 6,
        parts: [
          {
            label: '8(a)',
            marks: 2,
            question: 'Explain a 3-bit PISO shift register and count clock pulses for an 8-bit input `10111101`.',
            answerMarkdown:
              '- **PISO:** Loads all bits in parallel when $\\overline{\\text{Shift}}/\\text{Load}=0$, then shifts serially per clock when $\\overline{\\text{Shift}}/\\text{Load}=1$.\n- **8-bit input `(10111101)`:** **1 clock** to load all 8 bits + **7 shift clocks** to output the remaining 7 bits = **8 clock pulses**.',
          },
          {
            label: '8(b)',
            marks: 2,
            question: 'Write the Verilog HDL code for a D Flip-Flop.',
            answerMarkdown: [
              '```verilog',
              'module d_ff (input D, clk, output reg Q);',
              '  always @(posedge clk)',
              '    Q <= D;',
              'endmodule',
              '```',
            ].join('\n'),
          },
          {
            label: '8(c)',
            marks: 2,
            question: 'Find the state equations for a sequential circuit with $J_A=x,\\ K_A=B\',\\ J_B=x,\\ K_B=A$.',
            answerMarkdown:
              '- Using $Q(t+1) = JQ\' + K\'Q$:\n  - **$A(t+1)$:** $xA\' + (B\')\'A = \\mathbf{xA\' + AB}$.\n  - **$B(t+1)$:** $xB\' + A\'B = \\mathbf{xB\' + A\'B}$.',
          },
        ],
      },
      {
        id: 'pyq19d-q9',
        number: 'Q9',
        title: 'Sequential Classification, Mod-11 Async Counter & BCD Sync Down Counter',
        topic: 'Counters',
        totalMarks: 6,
        parts: [
          {
            label: '9(a)',
            marks: 2,
            question: 'Define sequential circuits and distinguish synchronous vs. asynchronous sequential circuits.',
            answerMarkdown:
              '- **Sequential circuit:** Output depends on both present inputs and stored past state (memory).\n- **Synchronous:** All flip-flops share a global clock; **Asynchronous:** No common clock—ripple/input transitions trigger subsequent stages.',
          },
          {
            label: '9(b)',
            marks: 2,
            question: 'Design a Mod-11 asynchronous up counter using T Flip-Flops.',
            answerMarkdown:
              '- Use 4 negative-edge T-FFs ($T_0=T_1=T_2=T_3=1$, ripple clock $Q_i \\to \\text{CLK}_{i+1}$).\n- Detect binary `11` ($1011_2$: $Q_3=1, Q_1=1, Q_0=1$) with a 3-input NAND gate $\\overline{\\text{CLR}} = (Q_3 Q_1 Q_0)\'$ to asynchronously reset all FFs back to `0000`.',
          },
          {
            label: '9(c)',
            marks: 2,
            question: 'Draw the state diagram and state table for a BCD synchronous down counter.',
            answerMarkdown:
              '- **State diagram:** $1001(9) \\to 1000(8) \\to 0111(7) \\to \\dots \\to 0000(0) \\to 1001(9)$ (states `1010–1111` unused/don’t-care).\n- **State table:** Maps each BCD state $Q_3Q_2Q_1Q_0 \\in [1,9]$ to $(N-1)$, and `0000` $\\to$ `1001`.',
          },
        ],
      },
      {
        id: 'pyq19d-q10',
        number: 'Q10',
        title: 'RAM vs. ROM, DRAM Capacity & Hamming Error Correction',
        topic: 'Memory & Error Correction',
        totalMarks: 6,
        parts: [
          {
            label: '10(a)',
            marks: 2,
            question: 'Compare RAM and ROM.',
            answerMarkdown:
              '- **RAM:** Volatile read/write working memory (SRAM uses flip-flops; DRAM uses capacitors requiring refresh).\n- **ROM:** Non-volatile permanent/semi-permanent memory (MASK, PROM, EPROM, EEPROM) used for firmware/lookup tables.',
          },
          {
            label: '10(b)',
            marks: 2,
            question: 'Determine the storage capacity of a DRAM with 10 row address lines and 12 column address lines.',
            answerMarkdown:
              '- Total cells $= 2^{10} \\times 2^{12} = 2^{22} = 4{,}194{,}304\\text{ bits} = \\mathbf{4\\text{ Mbits}}$ (or $512\\text{ KB}$ if byte-wide).',
          },
          {
            label: '10(c)',
            marks: 2,
            question: 'Verify and decode the 12-bit even-parity Hamming code `000010101010` ($p_1,p_2,d_3,p_4,d_5..d_7,p_8,d_9..d_{12}$).',
            answerMarkdown:
              '- Syndrome checks (even parity): $c_1(1,3,5,7,9,11)=0\\oplus0\\oplus1\\oplus1\\oplus1\\oplus1=0$; $c_2(2,3,6,7,10,11)=0$; $c_4(4..7)=0$; $c_8(8..12)=0$.\n- **Syndrome = `0000` (no error).** Extracted 8-bit data $(d_3,d_5,d_6,d_7,d_9,d_{10},d_{11},d_{12})$ = **`01011010`**.',
          },
        ],
      },
    ],
  },
  {
    id: 'pyq-apr19',
    label: 'Apr 2019 (EET1021)',
    subtitle: 'Pages 12–15 · 60 Marks End-Semester Paper',
    questions: [
      {
        id: 'pyq19a-q1',
        number: 'Q1',
        title: 'Base Conversions, 1’s Complement Subtraction & Binary-to-BCD',
        topic: 'Number Systems & Codes',
        totalMarks: 6,
        parts: [
          {
            label: '1(a)',
            marks: 2,
            question: 'Convert $(1110.11)_2$ to decimal and octal.',
            answerMarkdown:
              '- **Decimal:** $8+4+2 + 0.5 + 0.25 = \\mathbf{(14.75)_{10}}$.\n- **Octal:** Group in 3s (`001 110 . 110`) $= \\mathbf{(16.6)_8}$.',
          },
          {
            label: '1(b)',
            marks: 2,
            question: 'Perform $(100)_2 - (1100)_2$ using 1’s complement.',
            answerMarkdown:
              '- Pad to 4 bits: `0100 - 1100` $= 0100 + (1100)\'_{1\\text{\'s}} = 0100 + 0011 = 0111_2$.\n- No end-around carry $\\implies$ result is negative (1’s comp of `0111`): **$-(1000)_2 = -8_{10}$**.',
          },
          {
            label: '1(c)',
            marks: 2,
            question: 'Convert $(111100.101)_2$ into BCD.',
            answerMarkdown:
              '- Convert to decimal first: $32+16+8+4 + 0.5 + 0.125 = (60.625)_{10}$.\n- Encode each decimal digit in 4-bit BCD: **`0110 0000 . 0110 0010 0101`**.',
          },
        ],
      },
      {
        id: 'pyq19a-q2',
        number: 'Q2',
        title: 'Canonical POS, Algebraic Reduction & K-Map Simplification',
        topic: 'Boolean Algebra & K-Maps',
        totalMarks: 6,
        parts: [
          {
            label: '2(a)',
            marks: 2,
            question: 'Express $F(x,y,z) = \\sum m(1,2,3,5,7)$ in canonical POS form.',
            answerMarkdown:
              '- Complement minterms (`0, 4, 6`) give maxterms: $F = \\prod M(0, 4, 6)$.\n- **Canonical POS:** $(x+y+z)(x\'+y+z)(x\'+y\'+z)$.',
          },
          {
            label: '2(b)',
            marks: 2,
            question: 'Simplify $F = xy\'z + x\'y + x\'z + yz$ algebraically.',
            answerMarkdown:
              '- Group $z$: $z(xy\' + x\' + y) + x\'y = z(x\' + y\' + y) + x\'y = z(1) + x\'y = \\mathbf{z + x\'y}$.',
          },
          {
            label: '2(c)',
            marks: 2,
            question: 'Simplify $F(x,y,z) = \\sum m(1,2,3,4,6,7) + d(0,5)$ using a K-map.',
            answerMarkdown:
              '- Every cell `0..7` in the 3-variable K-map is either `1` or don’t-care `d` (`m0, m5` = `d`; `m1,2,3,4,6,7` = `1`).\n- Grouping all 8 cells into an octet yields **$F = 1$**.',
          },
        ],
      },
      {
        id: 'pyq19a-q3',
        number: 'Q3',
        title: 'Combinational Circuit Analysis, K-Map Minimization & Redraw',
        topic: 'Circuit Analysis',
        totalMarks: 6,
        parts: [
          {
            label: '3(a)',
            marks: 2,
            question: 'Determine the number of inputs/outputs and Boolean expression for the given logic circuit ($A,B,C,D \\to Z$).',
            answerMarkdown:
              '- **4 inputs** $(A, B, C, D)$ and **1 output** $Z$.\n- Top path: $(AD\' \\oplus B)$; bottom path: $[C + (A \\oplus D)]\'$.\n- **Output:** $Z = (AD\' \\oplus B) + [C + (A \\oplus D)]\'$.',
          },
          {
            label: '3(b)',
            marks: 2,
            question: 'Simplify $Z(A,B,C,D)$ from 3(a) using a K-map.',
            answerMarkdown:
              '- Minterms where $Z=1$: $\\sum m(0, 4, 5, 6, 7, 8, 9, 10, 13, 15)$.\n- **Minimized SOP:** $Z = A\'B + BD + AB\'D\' + A\'C\'D\' + AC\'D$.',
          },
          {
            label: '3(c)',
            marks: 2,
            question: 'Draw the minimized gate logic circuit for $Z$.',
            answerMarkdown:
              '- Feed 5 AND gates ($A\'B,\\ BD,\\ AB\'D\',\\ A\'C\'D\',\\ AC\'D$) into a 5-input OR gate producing $Z$.',
          },
        ],
      },
      {
        id: 'pyq19a-q4',
        number: 'Q4',
        title: '3-Bit +2 / −3 Combinational Circuit Design',
        topic: 'Combinational Design',
        totalMarks: 6,
        parts: [
          {
            label: '4(a)',
            marks: 2,
            question: 'Write the truth table for inputs $X,Y,Z$ producing $+2$ for `0–3` and $-3$ for `4–7`.',
            answerMarkdown: [
              '| $XYZ$ | Output $ABC$ | $XYZ$ | Output $ABC$ |',
              '|---|---|---|---|',
              '| `000` (0) | `010` (2) | `100` (4) | `001` (1) |',
              '| `001` (1) | `011` (3) | `101` (5) | `010` (2) |',
              '| `010` (2) | `100` (4) | `110` (6) | `011` (3) |',
              '| `011` (3) | `101` (5) | `111` (7) | `100` (4) |',
            ].join('\n'),
          },
          {
            label: '4(b)',
            marks: 2,
            question: 'Derive minimized Boolean expressions for outputs $A, B, C$.',
            answerMarkdown:
              '- $A = \\sum m(2,3,7) = X\'Y + YZ = Y(X\'+Z)$.\n- $B = \\sum m(0,1,5,6) = X\'Y\' + Y\'Z + XYZ\'$.\n- $C = \\sum m(1,3,4,6) = X \\oplus Z$.',
          },
          {
            label: '4(c)',
            marks: 2,
            question: 'Draw the logic circuit for $A, B, C$.',
            answerMarkdown:
              '- $A$: OR($X\', Z$) $\\to$ AND with $Y$; $B$: 3 AND terms ($X\'Y\', Y\'Z, XYZ\'$) $\\to$ 3-input OR; $C$: 2-input XOR($X, Z$).',
          },
        ],
      },
      {
        id: 'pyq19a-q5',
        number: 'Q5',
        title: '4-Bit Binary to Gray Code Converter',
        topic: 'Code Converters',
        totalMarks: 6,
        parts: [
          {
            label: '5(a)',
            marks: 2,
            question: 'Identify the number of inputs/outputs and write the Binary-to-Gray truth table.',
            answerMarkdown:
              '- **4 inputs** $(B_3B_2B_1B_0)$ and **4 outputs** $(G_3G_2G_1G_0)$.\n- `0000->0000`, `0001->0001`, `0010->0011`, `0011->0010`, `0100->0110`, ..., `1111->1000` ($G_3=B_3$, $G_i = B_{i+1}\\oplus B_i$).',
          },
          {
            label: '5(b)',
            marks: 2,
            question: 'Derive the simplified expressions for $G_3, G_2, G_1, G_0$.',
            answerMarkdown:
              '- $G_3 = B_3$, $\\ G_2 = B_3 \\oplus B_2$, $\\ G_1 = B_2 \\oplus B_1$, $\\ G_0 = B_1 \\oplus B_0$.',
          },
          {
            label: '5(c)',
            marks: 2,
            question: 'Draw the 4-bit Binary-to-Gray logic diagram.',
            answerMarkdown:
              '- Connect $B_3$ directly to $G_3$, and use three 2-input XOR gates on adjacent pairs $(B_3,B_2) \\to G_2$, $(B_2,B_1) \\to G_1$, and $(B_1,B_0) \\to G_0$.',
          },
        ],
      },
      {
        id: 'pyq19a-q6',
        number: 'Q6',
        title: '4-Input Priority Encoder ($D_3 > D_2 > D_1 > D_0$)',
        topic: 'Encoders',
        totalMarks: 6,
        parts: [
          {
            label: '6(a)',
            marks: 2,
            question: 'Write the truth table of a 4-input priority encoder with priority $D_3 > D_2 > D_1 > D_0$.',
            answerMarkdown: [
              '| $D_3D_2D_1D_0$ | $X$ | $Y$ | $V$ |',
              '|---|---|---|---|',
              '| `0000` | $\\times$ | $\\times$ | `0` |',
              '| `0001` | `0` | `0` | `1` |',
              '| `001x` | `0` | `1` | `1` |',
              '| `01xx` | `1` | `0` | `1` |',
              '| `1xxx` | `1` | `1` | `1` |',
            ].join('\n'),
          },
          {
            label: '6(b)',
            marks: 2,
            question: 'Derive the simplified expressions for $X, Y, V$ using K-maps.',
            answerMarkdown:
              '- $X = \\sum m(4..15) = \\mathbf{D_2 + D_3}$.\n- $Y = \\sum m(2,3,8..15) = \\mathbf{D_3 + D_1 D_2\'}$.\n- $V = \\mathbf{D_0 + D_1 + D_2 + D_3}$.',
          },
          {
            label: '6(c)',
            marks: 2,
            question: 'Draw the composite logic diagram for the priority encoder.',
            answerMarkdown:
              '- OR gate $(D_2, D_3) \\to X$; NOT($D_2$) + AND with $D_1$, then OR with $D_3 \\to Y$; 4-input OR $(D_0..D_3) \\to V$.',
          },
        ],
      },
      {
        id: 'pyq19a-q7',
        number: 'Q7',
        title: '2:4 Decoder, 5:32 Decoder Expansion & IC 74155 Full Adder',
        topic: 'Decoders & MSI Design',
        totalMarks: 6,
        parts: [
          {
            label: '7(a)',
            marks: 2,
            question: 'Explain a 2:4 decoder with its logic diagram.',
            answerMarkdown:
              '- Decodes 2-bit input $(A_1, A_0)$ into 4 mutually exclusive minterm lines: $D_0=A_1\'A_0\'$, $D_1=A_1\'A_0$, $D_2=A_1A_0\'$, $D_3=A_1A_0$ (2 NOT gates + 4 AND gates).',
          },
          {
            label: '7(b)',
            marks: 2,
            question: 'Construct a 5:32 decoder using 3:8 decoders with enable and a 2:4 decoder.',
            answerMarkdown:
              '- Feed lower bits $(A_2, A_1, A_0)$ in parallel to four 3:8 decoders.\n- Feed upper bits $(A_4, A_3)$ into a 2:4 decoder whose 4 outputs drive the Enable (`EN`) pins of the four 3:8 decoders.',
          },
          {
            label: '7(c)',
            marks: 2,
            question: 'Implement a Full Adder using IC 74155 and external NAND gates.',
            answerMarkdown:
              '- Configure dual 2:4 active-low IC 74155 as a 3:8 active-low decoder on $(A, B, C_{\\text{in}})$ (outputs $\\overline{m}_0\\dots\\overline{m}_7$).\n- Wire 4-input NAND gates: $S = (\\overline{m}_1\\,\\overline{m}_2\\,\\overline{m}_4\\,\\overline{m}_7)\'$, $C_{\\text{out}} = (\\overline{m}_3\\,\\overline{m}_5\\,\\overline{m}_6\\,\\overline{m}_7)\'$.',
          },
        ],
      },
      {
        id: 'pyq19a-q8',
        number: 'Q8',
        title: '4:1 MUX Design & 4:1 / 8:1 MUX Function Implementation',
        topic: 'Multiplexers',
        totalMarks: 6,
        parts: [
          {
            label: '8(a)',
            marks: 2,
            question: 'Design a 4:1 Multiplexer using basic logic gates.',
            answerMarkdown:
              '- Equation: $Y = S_1\'S_0\'I_0 + S_1\'S_0I_1 + S_1S_0\'I_2 + S_1S_0I_3$.\n- Built with 2 NOT gates, four 3-input AND gates, and one 4-input OR gate.',
          },
          {
            label: '8(b)',
            marks: 2,
            question: 'Implement $F(A,B,C) = \\sum m(1,2,3,7)$ using a 4:1 MUX ($S_1=A, S_0=B$).',
            answerMarkdown:
              '- Pair minterms by $(A,B)$: `00`$(0,1)\\to I_0=C$; `01`$(2,3)\\to I_1=1$; `10`$(4,5)\\to I_2=0$; `11`$(6,7)\\to I_3=C$.\n- **Connections:** $I_0=C,\\ I_1=1,\\ I_2=0,\\ I_3=C$.',
          },
          {
            label: '8(c)',
            marks: 2,
            question: 'Analyze the 8:1 MUX circuit ($S_2..S_0 = A,B,C$; $I_0=I_1=I_3=1,\\ I_2=0,\\ I_4=I_6=I_7=D,\\ I_5=D\'$) and simplify $F(A,B,C,D)$.',
            answerMarkdown:
              '- Minterms: $\\sum m(0,1,2,3,6,7,9,10,13,15)$.\n- **Minimized SOP:** $F = A\'B\' + A\'C + B\'CD\' + AD(B + C\')$.',
          },
        ],
      },
      {
        id: 'pyq19a-q9',
        number: 'Q9',
        title: 'JK Flip-Flop, Asynchronous Down Sequence & Shift Register Clocks',
        topic: 'Flip-Flops & Registers',
        totalMarks: 6,
        parts: [
          {
            label: '9(a)',
            marks: 2,
            question: 'Explain the working principle and NAND circuit diagram of a JK Flip-Flop.',
            answerMarkdown:
              '- Eliminates SR invalid state ($J=K=1$ toggles $Q \\to Q\'$) by feeding $Q$ and $Q\'$ back to the input 3-input NAND gates.\n- Modes: `00` Hold, `01` Reset (`0`), `10` Set (`1`), `11` Toggle.',
          },
          {
            label: '9(b)',
            marks: 2,
            question: 'Design a 2-bit asynchronous down counter (`3, 2, 1, 0`) using negative-edge JK Flip-Flops.',
            answerMarkdown:
              '- Tie $J_0=K_0=J_1=K_1=1$ (toggle mode) and feed external clock to $\\text{CLK}_0$ (falling edge).\n- Connect **$Q_0\'$** to $\\text{CLK}_1$: whenever $Q_0$ rises ($0\\to 1$), $Q_0\'$ falls ($1\\to 0$) and toggles $Q_1$, producing **`11 -> 10 -> 01 -> 00 -> 11`**.',
          },
          {
            label: '9(c)',
            marks: 2,
            question: 'How many clock pulses are required to enter `1101` into 4-bit SIPO and PIPO registers?',
            answerMarkdown:
              '- **SIPO:** **4 clock pulses** (one bit shifted in per pulse; all 4 bits are then simultaneously available in parallel).\n- **PIPO:** **1 clock pulse** (all 4 bits load simultaneously on one edge).',
          },
        ],
      },
      {
        id: 'pyq19a-q10',
        number: 'Q10',
        title: '3-Bit Synchronous Up Counter (T Flip-Flops)',
        topic: 'Synchronous Counters',
        totalMarks: 6,
        parts: [
          {
            label: '10(a)',
            marks: 2,
            question: 'Write the state table for a 3-bit synchronous up counter using T Flip-Flops.',
            answerMarkdown:
              '- Counts `000 -> 001 -> 010 -> 011 -> 100 -> 101 -> 110 -> 111 -> 000`.\n- Excitation $T_i = Q_i \\oplus Q_i^+$: $T_0=1$ on every row, $T_1=1$ when $Q_0=1$, $T_2=1$ when $Q_1Q_0=11$.',
          },
          {
            label: '10(b)',
            marks: 2,
            question: 'Derive the minimized T Flip-Flop input equations.',
            answerMarkdown:
              '- $T_0 = 1$, $\\ T_1 = Q_0$, $\\ T_2 = Q_1 Q_0$.',
          },
          {
            label: '10(c)',
            marks: 2,
            question: 'Draw the logic diagram for the 3-bit synchronous up counter.',
            answerMarkdown:
              '- Connect a common `CLK` to all three T-FFs; tie $T_0=1$, wire $Q_0 \\to T_1$, and feed $(Q_1, Q_0)$ through a 2-input AND gate into $T_2$.',
          },
        ],
      },
    ],
  },
  {
    id: 'pyq-nov18',
    label: 'Nov 2018 (CSE1011)',
    subtitle: 'Pages 16–17 · 60 Marks End-Semester Paper',
    questions: [
      {
        id: 'pyq18n-q1',
        number: 'Q1',
        title: 'Base Conversions, Excess-3 Validation & BCD Addition',
        topic: 'Number Systems & BCD',
        totalMarks: 6,
        parts: [
          {
            label: '1(a)',
            marks: 2,
            question: 'Convert $(10110110)_2$ and $(111010)_2$ into octal and hexadecimal.',
            answerMarkdown:
              '- $(10110110)_2 = (266)_8 = (\\text{B}6)_{16}$.\n- $(111010)_2 = (72)_8 = (3\\text{A})_{16}$.',
          },
          {
            label: '1(b)',
            marks: 2,
            question: 'Examine `1011 1001 0111` as 8421 BCD and as Excess-3 decimal digits.',
            answerMarkdown:
              '- **In 8421 BCD:** **Invalid** (`1011 = 11 > 9` is illegal in BCD; lower two digits are `9` and `7`).\n- **In Excess-3:** Subtract `0011` (`3`) from each nibble (`11-3=8, 9-3=6, 7-3=4`) $\\implies \\mathbf{864_{10}}$.',
          },
          {
            label: '1(c)',
            marks: 2,
            question: 'Perform BCD addition of `18 + 24`.',
            answerMarkdown:
              '- `0001 1000` (`18`) + `0010 0100` (`24`) $= 0011\\ 1100$.\n- Lower nibble `1100 > 9` (invalid BCD) $\\to$ add `0110` (`6`): `0011 1100 + 0000 0110 = 0100 0010` $\\implies \\mathbf{42_{\\text{BCD}}}$.',
          },
        ],
      },
      {
        id: 'pyq18n-q2',
        number: 'Q2',
        title: 'Gray Code, 1’s Complement Arithmetic & NAND-Only OR Gate',
        topic: 'Codes & Logic Gates',
        totalMarks: 6,
        parts: [
          {
            label: '2(a)',
            marks: 2,
            question: 'Convert binary `(i) 0111` and `(ii) 0011` to Gray code.',
            answerMarkdown:
              '- `(i) 0111` $\\to G_3=0,\\ G_2=0\\oplus 1=1,\\ G_1=1\\oplus 1=0,\\ G_0=1\\oplus 1=0 \\implies \\mathbf{0100}$.\n- `(ii) 0011` $\\to G_3=0,\\ G_2=0\\oplus 0=0,\\ G_1=0\\oplus 1=1,\\ G_0=1\\oplus 1=0 \\implies \\mathbf{0010}$.',
          },
          {
            label: '2(b)',
            marks: 2,
            question: 'Compute `(+35) + (−22)` in 7-bit 1’s complement.',
            answerMarkdown:
              '- `+35 = 0100011`, `-22 = (0010110)\' = 1101001`.\n- Sum: `0100011 + 1101001 = 1 0001100` $\\to$ add end-around carry `1` $\\implies \\mathbf{0001101_2 (+13_{10})}$.',
          },
          {
            label: '2(c)',
            marks: 2,
            question: 'Implement a 2-input OR gate using NAND gates only.',
            answerMarkdown:
              '- By De Morgan’s theorem, $A + B = (A\' \\cdot B\')\'$.\n- Invert $A$ and $B$ with two 1-input (tied-input) NAND gates, then feed $A\'$ and $B\'$ into a third NAND gate (**3 NAND gates total**).',
          },
        ],
      },
      {
        id: 'pyq18n-q3',
        number: 'Q3',
        title: 'Algebraic Reduction, NOR-Only Realization & Don’t-Care K-Map',
        topic: 'Gate Minimization',
        totalMarks: 6,
        parts: [
          {
            label: '3(a)',
            marks: 2,
            question: 'Simplify $F = x_1x_2\' + x_2\'x_3\' + x_1x_3 + x_2\'x_3$ algebraically.',
            answerMarkdown:
              '- Group $x_2\'x_3\' + x_2\'x_3 = x_2\'(x_3\' + x_3) = x_2\'$.\n- Absorb $x_1x_2\'$ into $x_2\'$: **$F = x_2\' + x_1x_3$**.',
          },
          {
            label: '3(b)',
            marks: 2,
            question: 'Implement $F(x_1, x_2, x_3) = \\sum(1, 2, 3, 4, 7)$ using NOR gates only.',
            answerMarkdown:
              '- POS form: $\\prod M(0, 5, 6) = (x_1+x_2+x_3)(x_1\'+x_2+x_3\')(x_1\'+x_2\'+x_3)$.\n- **2-level NOR:** $F = \\big[(x_1+x_2+x_3)\' + (x_1\'+x_2+x_3\')\' + (x_1\'+x_2\'+x_3)\'\\big]\'$.',
          },
          {
            label: '3(c)',
            marks: 2,
            question: 'Simplify $F(A,B,C) = \\sum m(0,5,7) + d(1,4)$ using a K-map.',
            answerMarkdown:
              '- Quad $\\{0,1,4,5\\} \\to B\'$; pair $\\{5,7\\} \\to AC$.\n- **Minimized SOP:** **$F = B\' + AC$**.',
          },
        ],
      },
      {
        id: 'pyq18n-q4',
        number: 'Q4',
        title: 'Combinational Design (Even-Ones or All-Ones) in POS & NOR',
        topic: 'Combinational Design',
        totalMarks: 6,
        parts: [
          {
            label: '4(a)',
            marks: 2,
            question: 'Write the truth table for 3 inputs $(A,B,C)$ outputting `1` for an even number of `1`s or all `1`s.',
            answerMarkdown:
              '- Output $F = 1$ for `000(0)`, `011(3)`, `101(5)`, `110(6)` (even number of `1`s) and `111(7)` (all `1`s).\n- Output $F = 0$ only for `001(1)`, `010(2)`, `100(4)`.',
          },
          {
            label: '4(b)',
            marks: 2,
            question: 'Obtain the minimized POS expression for $F(A,B,C)$.',
            answerMarkdown:
              '- $F = \\prod M(1, 2, 4) = (A+B+C\')(A+B\'+C)(A\'+B+C)$ (isolated maxterms cannot be combined further).',
          },
          {
            label: '4(c)',
            marks: 2,
            question: 'Implement the POS expression from 4(b) using NOR gates only.',
            answerMarkdown:
              '- Complement twice: $F = \\big[(A+B+C\')\' + (A+B\'+C)\' + (A\'+B+C)\'\\big]\'$ (three 3-input NOR gates feeding one 3-input NOR gate, plus inverters for $A\',B\',C\'$).',
          },
        ],
      },
      {
        id: 'pyq18n-q5',
        number: 'Q5',
        title: 'Decoder vs. Encoder, 3:8 Expansion & Priority Encoder',
        topic: 'Decoders & Encoders',
        totalMarks: 6,
        parts: [
          {
            label: '5(a)',
            marks: 2,
            question: 'Differentiate between a Decoder and an Encoder.',
            answerMarkdown:
              '- **Decoder ($n \\to 2^n$):** Takes an $n$-bit binary code and activates 1 of up to $2^n$ output lines.\n- **Encoder ($2^n \\to n$):** Takes $2^n$ active-input lines (one active at a time) and outputs its $n$-bit binary index.',
          },
          {
            label: '5(b)',
            marks: 2,
            question: 'Construct a 3:8 decoder using two 2:4 decoders with enable.',
            answerMarkdown:
              '- Feed $(A_1, A_0)$ to both 2:4 decoders in parallel.\n- Connect $A_2\'$ to `EN` of the lower decoder ($D_0\\dots D_3$) and $A_2$ to `EN` of the upper decoder ($D_4\\dots D_7$).',
          },
          {
            label: '5(c)',
            marks: 2,
            question: 'Explain the working of a Priority Encoder.',
            answerMarkdown:
              '- Resolves simultaneous active inputs by assigning a fixed priority order (e.g., $D_3 > D_2 > D_1 > D_0$), outputting the binary code of the highest-priority `1` along with a Valid bit $V = \\sum D_i$.',
          },
        ],
      },
      {
        id: 'pyq18n-q6',
        number: 'Q6',
        title: '4:1 MUX, 8:1 MUX Implementation & 3-Input XOR via 2:1 MUXes',
        topic: 'Multiplexers',
        totalMarks: 6,
        parts: [
          {
            label: '6(a)',
            marks: 2,
            question: 'Define a Multiplexer and draw the logic symbol and circuit of a 4:1 MUX.',
            answerMarkdown:
              '- A **Multiplexer (MUX)** is a $2^n \\to 1$ data selector routing one of $2^n$ inputs to a single output $Y$ via $n$ select lines.\n- **4:1 MUX:** $Y = S_1\'S_0\'I_0 + S_1\'S_0I_1 + S_1S_0\'I_2 + S_1S_0I_3$ (2 NOTs, four 3-input ANDs, one 4-input OR).',
          },
          {
            label: '6(b)',
            marks: 2,
            question: 'Implement $F(A,B,C) = \\sum m(0,1,3,4,7)$ using an 8:1 MUX.',
            answerMarkdown:
              '- Tie select lines $(S_2, S_1, S_0) = (A, B, C)$.\n- Connect $I_0 = I_1 = I_3 = I_4 = I_7 = 1$ (logic HIGH) and $I_2 = I_5 = I_6 = 0$ (logic LOW).',
          },
          {
            label: '6(c)',
            marks: 2,
            question: 'Implement a 3-input XOR gate ($A \\oplus B \\oplus C$) using 2:1 MUXes.',
            answerMarkdown:
              '- **MUX 1 ($S=B$):** $I_0=C,\\ I_1=C\'$ gives $M_1 = B \\oplus C$.\n- **MUX 2 ($S=B$):** $I_0=C\',\\ I_1=C$ gives $M_2 = (B \\oplus C)\'$ (or invert $M_1$).\n- **MUX 3 ($S=A$):** $I_0=M_1,\\ I_1=M_2$ outputs $A \\oplus B \\oplus C$.',
          },
        ],
      },
      {
        id: 'pyq18n-q7',
        number: 'Q7',
        title: 'Flip-Flop vs. Master-Slave, Sequential Tables & NAND SR-FF',
        topic: 'Latches & Flip-Flops',
        totalMarks: 6,
        parts: [
          {
            label: '7(a)',
            marks: 2,
            question: 'Distinguish between a Flip-Flop and a Master-Slave Flip-Flop.',
            answerMarkdown:
              '- A **level-triggered flip-flop** responds throughout an active clock level (causing race-around when $J=K=1$).\n- A **Master-Slave FF** cascades two latches on complementary clocks ($\\text{CLK}$ and $\\overline{\\text{CLK}}$), isolating input from output to eliminate race-around.',
          },
          {
            label: '7(b)',
            marks: 2,
            question: 'Define Excitation table, State table, and Characteristic table.',
            answerMarkdown:
              '- **Characteristic table:** Next state $Q(t+1)$ from present inputs and $Q(t)$.\n- **Excitation table:** Required FF inputs to achieve a transition $Q(t) \\to Q(t+1)$.\n- **State table:** Full tabular mapping of `(Present State, External Inputs)` to `(Next State, Outputs)`.',
          },
          {
            label: '7(c)',
            marks: 2,
            question: 'Draw the NAND SR Flip-Flop diagram and give its characteristic table.',
            answerMarkdown:
              '- Two input NAND gates ($S,\\text{CLK}$ and $R,\\text{CLK}$) feed a cross-coupled active-low NAND latch.\n- **Active-high $S,R$ behavior:** `00` Hold, `01` Reset (`0`), `10` Set (`1`), `11` Indeterminate/Invalid.',
          },
        ],
      },
      {
        id: 'pyq18n-q8',
        number: 'Q8',
        title: 'Shift Register vs. Counter, 3-Bit SISO & Clock Pulse Count',
        topic: 'Shift Registers',
        totalMarks: 6,
        parts: [
          {
            label: '8(a)',
            marks: 2,
            question: 'Differentiate between a Shift Register and a Counter.',
            answerMarkdown:
              '- **Shift Register:** Transfers data bits serially/parallelly between adjacent FFs on each clock (data storage/movement).\n- **Counter:** Sequences through a prescribed binary state cycle (timing/frequency division/event counting).',
          },
          {
            label: '8(b)',
            marks: 2,
            question: 'Explain the working of a 3-bit SISO shift register.',
            answerMarkdown:
              '- Three D-FFs cascaded $D_{\\text{in}} \\to D_2,\\ Q_2 \\to D_1,\\ Q_1 \\to D_0 \\to D_{\\text{out}}$ sharing a common `CLK`.\n- Shifts 1 bit right per clock pulse: takes 3 clocks to load 3 bits and 5 clocks total to shift the last bit out.',
          },
          {
            label: '8(c)',
            marks: 2,
            question: 'How many clock pulses are required to enter `10111101` into an 8-bit SISO register?',
            answerMarkdown:
              '- **8 clock pulses** to serially load all 8 bits into the register (**15 clock pulses** total to shift all 8 bits completely out of the serial output).',
          },
        ],
      },
      {
        id: 'pyq18n-q9',
        number: 'Q9',
        title: 'Sequential Types, 3-Bit Async Up Counter & Mod-6 Sync Down Counter',
        topic: 'Counters',
        totalMarks: 6,
        parts: [
          {
            label: '9(a)',
            marks: 2,
            question: 'Define sequential circuits and state their two types.',
            answerMarkdown:
              '- A circuit whose outputs depend on current inputs and stored past states (feedback memory).\n- **Types:** **Synchronous** (common global clock) and **Asynchronous** (ripple/event-driven transitions without a common clock).',
          },
          {
            label: '9(b)',
            marks: 2,
            question: 'Design a 3-bit asynchronous up counter using T Flip-Flops.',
            answerMarkdown:
              '- Cascade 3 negative-edge T-FFs with $T_0 = T_1 = T_2 = 1$.\n- Apply external `CLK` to $\\text{FF}_0$, connect $Q_0 \\to \\text{CLK}_1$ and $Q_1 \\to \\text{CLK}_2$ to count `000 -> 001 -> ... -> 111 -> 000`.',
          },
          {
            label: '9(c)',
            marks: 2,
            question: 'Draw the state diagram and state table for a Mod-6 synchronous down counter.',
            answerMarkdown:
              '- **State diagram:** $101(5) \\to 100(4) \\to 011(3) \\to 010(2) \\to 001(1) \\to 000(0) \\to 101(5)$ (`110, 111` unused don’t-cares).\n- **State table:** Lists present state $(Q_2Q_1Q_0) \\to$ next state $(Q_2^+Q_1^+Q_0^+)$ with T-FF excitations $T_0=1,\\ T_1=Q_0\'(Q_2+Q_1),\\ T_2=Q_1\'Q_0\'$.',
          },
        ],
      },
      {
        id: 'pyq18n-q10',
        number: 'Q10',
        title: 'Micro-Operations, PAL vs. PROM & 2-Bit Counter Circuit Trace',
        topic: 'RTL, PLDs & Counter Trace',
        totalMarks: 6,
        parts: [
          {
            label: '10(a)',
            marks: 2,
            question: 'Classify the four categories of micro-operations.',
            answerMarkdown:
              '- **1. Register Transfer:** Move binary data between registers ($R_2 \\leftarrow R_1$).\n- **2. Arithmetic:** Add, subtract, increment, decrement ($R_3 \\leftarrow R_1 + R_2$).\n- **3. Logic:** Bitwise AND, OR, XOR, complement.\n- **4. Shift:** Logical, arithmetic, or circular left/right shifts.',
          },
          {
            label: '10(b)',
            marks: 2,
            question: 'Compare PAL and PROM.',
            answerMarkdown:
              '- **PROM:** **Fixed AND array** (full $n:2^n$ decoder) + **Programmable OR array** (best for full truth-table/lookup storage).\n- **PAL:** **Programmable AND array** + **Fixed OR array** (faster and simpler for minimized SOP logic).',
          },
          {
            label: '10(c)',
            marks: 2,
            question: 'Determine the counting sequence of the 2-bit positive-edge T-FF circuit initialized to `00` ($T_0=1,\\ T_1=Q_0$).',
            answerMarkdown:
              '- Common `CLK` drives both positive-edge T-FFs with $T_0 = 1$ (always toggles) and $T_1 = Q_0$ (toggles when $Q_0=1$).\n- **Sequence ($Q_1Q_0$):** **`00 -> 01 -> 10 -> 11 -> 00`** (2-bit synchronous UP counter).',
          },
        ],
      },
    ],
  },
];

const dld2018Questions: ExamSection[] = [
  {
    id: 'dld18-summer',
    label: 'Summer Quarter June 2018 (CSE1011)',
    subtitle: 'Pages 1–3 · 60 Marks End-Semester Paper',
    questions: [
      {
        id: 'dld18s-q1',
        number: 'Q1',
        title: 'Binary-to-Decimal, 1’s Complement Subtraction & Oct/Hex Conversions',
        topic: 'Number Systems',
        totalMarks: 6,
        parts: [
          {
            label: '1(a)',
            marks: 2,
            question: 'Translate the binary number $(110101)_2$ to its equivalent decimal number.',
            answerMarkdown:
              '- $(110101)_2 = 1\\cdot 2^5 + 1\\cdot 2^4 + 0\\cdot 2^3 + 1\\cdot 2^2 + 0\\cdot 2^1 + 1\\cdot 2^0 = 32 + 16 + 4 + 1 = \\mathbf{(53)_{10}}$.',
          },
          {
            label: '1(b)',
            marks: 2,
            question: 'Using 1’s complement method subtract $(101)_2 - (1110)_2$.',
            answerMarkdown:
              '- Pad to 4 bits: `0101 - 1110` $= 0101 + (1110)\'_{1\\text{\'s}} = 0101 + 0001 = 0110_2$.\n- No end-around carry $\\implies$ negative result (1’s comp of `0110`): **$-(1001)_2 = -9_{10}$**.',
          },
          {
            label: '1(c)',
            marks: 2,
            question: 'Obtain the hexadecimal and octal numbers for $(101110)_2$.',
            answerMarkdown:
              '- **Octal (3-bit groups `101 110`):** $(56)_8$.\n- **Hexadecimal (4-bit groups `0010 1110`):** $(2\\text{E})_{16}$.',
          },
        ],
      },
      {
        id: 'dld18s-q2',
        number: 'Q2',
        title: '10’s Complement Subtraction, Gray/2421 Codes & Boolean Reduction',
        topic: 'Codes & Boolean Algebra',
        totalMarks: 6,
        parts: [
          {
            label: '2(a)',
            marks: 2,
            question: 'Using 10’s complement method subtract $(26)_{10} - (538)_{10}$.',
            answerMarkdown:
              '- 3-digit 10’s comp of `538` is `1000 - 538 = 462`.\n- `026 + 462 = 488` (no carry $\\implies$ negative 10’s comp of `488`): **$-(1000 - 488) = (-512)_{10}$**.',
          },
          {
            label: '2(b)',
            marks: 2,
            question: 'Obtain the Gray code and 2421 code for $(1001)_2$.',
            answerMarkdown:
              '- **Gray code of `1001`:** $G_3=1,\\ G_2=1\\oplus 0=1,\\ G_1=0\\oplus 0=0,\\ G_0=0\\oplus 1=1 \\implies \\mathbf{1101}$.\n- **2421 code:** $(1001)_2 = 9_{10} \\implies \\mathbf{1111}$ ($2+4+2+1=9$).',
          },
          {
            label: '2(c)',
            marks: 2,
            question: 'Simplify $F = a\' + ab\'c + bc$ using Boolean algebra.',
            answerMarkdown:
              '- Apply absorption ($a\' + ab\'c = a\' + b\'c$): $F = a\' + b\'c + bc = a\' + c(b\' + b) = \\mathbf{a\' + c}$.',
          },
        ],
      },
      {
        id: 'dld18s-q3',
        number: 'Q3',
        title: 'Algebraic Minimization, K-Map with Don’t-Cares & NAND Realization',
        topic: 'Gate Minimization',
        totalMarks: 6,
        parts: [
          {
            label: '3(a)',
            marks: 2,
            question: 'Simplify $F = x\'yz + xy\'z\' + xyz + xyz\'$ using Boolean algebra.',
            answerMarkdown:
              '- Pair $(x\'yz + xyz) = yz$ and $(xy\'z\' + xyz\') = xz\' \\implies \\mathbf{F = yz + xz\'}$.',
          },
          {
            label: '3(b)',
            marks: 2,
            question: 'Solve $F(a,b,c) = \\sum m(0,1,4,6) + d(2,3)$ using a K-map.',
            answerMarkdown:
              '- Quads: $\\{0,1,2,3\\} \\to a\'$ and $\\{0,2,4,6\\} \\to c\'$ cover all required minterms (`0, 1, 4, 6`).\n- **Minimized SOP:** **$F = a\' + c\'$**.',
          },
          {
            label: '3(c)',
            marks: 2,
            question: 'Construct $F(a,b,c) = \\sum m(0,1,2,6)$ using NAND gates only.',
            answerMarkdown:
              '- K-map pairs $\\{0,1\\} \\to a\'b\'$ and $\\{2,6\\} \\to bc\'$, giving $F = a\'b\' + bc\'$.\n- **2-level NAND:** $F = \\big[(a\'b\')\' \\cdot (bc\')\']\'$ (using tied-input NAND inverters for $a\', b\', c\'$).',
          },
        ],
      },
      {
        id: 'dld18s-q4',
        number: 'Q4',
        title: '3-NAND Cascade Circuit Analysis, K-Map & Logic Redraw',
        topic: 'Circuit Analysis',
        totalMarks: 6,
        parts: [
          {
            label: '4(a)',
            marks: 2,
            question: 'Identify inputs/outputs and obtain the Boolean function of the 3-NAND cascade circuit ($C,D,B\',A \\to F$).',
            answerMarkdown:
              '- **4 inputs** $(A, B, C, D)$ and **1 output** $F$.\n- Gate 1: $(CD)\'$; Gate 3: $((CD)\' \\cdot B\')\' = CD + B$; Gate 4: $F = ((CD + B) \\cdot A)\' = \\mathbf{A\' + B\'(CD)\'}$.',
          },
          {
            label: '4(b)',
            marks: 2,
            question: 'Represent $F$ from 4(a) on a K-map and determine its simplified SOP expression.',
            answerMarkdown:
              '- Expand via De Morgan’s law: $F = A\' + B\'(C\' + D\') = \\mathbf{A\' + B\'C\' + B\'D\'}$ (octet $\\sum m(0..7)\\to A\'$, pairs $\\{8,9\\}\\to B\'C\'$ and $\\{8,10\\}\\to B\'D\'$, i.e. $\\sum m(0..10)$).',
          },
          {
            label: '4(c)',
            marks: 2,
            question: 'Design a logic circuit to implement the simplified function from 4(b).',
            answerMarkdown:
              '- Feed $A\'$, AND($B\', C\'$), and AND($B\', D\'$) into a 3-input OR gate to output $F = A\' + B\'C\' + B\'D\'$.',
          },
        ],
      },
      {
        id: 'dld18s-q5',
        number: 'Q5',
        title: '3-Bit Even Parity Generator Design',
        topic: 'Combinational Design',
        totalMarks: 6,
        parts: [
          {
            label: '5(a)',
            marks: 2,
            question: 'Draw the truth table for a 3-bit even parity generator.',
            answerMarkdown:
              '- Parity bit $P = 1$ when $(A,B,C)$ has an odd number of `1`s (`001, 010, 100, 111`) so total `1`s in $(A,B,C,P)$ is even; $P = 0$ for `000, 011, 101, 110`.',
          },
          {
            label: '5(b)',
            marks: 2,
            question: 'Obtain the simplified Boolean expression for the even parity bit $P$.',
            answerMarkdown:
              '- $P = \\sum m(1,2,4,7) = A\'B\'C + A\'BC\' + AB\'C\' + ABC = \\mathbf{A \\oplus B \\oplus C}$.',
          },
          {
            label: '5(c)',
            marks: 2,
            question: 'Sketch the 3-bit even parity generator using minimum logic gates.',
            answerMarkdown:
              '- Cascade two 2-input XOR gates: $(A \\oplus B)$ fed with $C$ into a second XOR gate outputting $P = A \\oplus B \\oplus C$.',
          },
        ],
      },
      {
        id: 'dld18s-q6',
        number: 'Q6',
        title: '4-Bit Non-BCD Detector Circuit',
        topic: 'Combinational Design',
        totalMarks: 6,
        parts: [
          {
            label: '6(a)',
            marks: 2,
            question: 'Draw the truth table for a 4-bit circuit outputting `1` iff the input is not a BCD digit.',
            answerMarkdown:
              '- For 4-bit input $(A,B,C,D)$: outputs $F = 0$ for valid BCD digits `0000–1001` (`0–9`), and $F = 1$ for invalid codes `1010–1111` (`10–15`).',
          },
          {
            label: '6(b)',
            marks: 2,
            question: 'Obtain the simplified Boolean expression for the Non-BCD detector.',
            answerMarkdown:
              '- K-map quads on $\\sum m(10,11,12,13,14,15)$: $\\{12,13,14,15\\} \\to AB$ and $\\{10,11,14,15\\} \\to AC$.\n- **Minimized:** $F = AB + AC = \\mathbf{A(B + C)}$.',
          },
          {
            label: '6(c)',
            marks: 2,
            question: 'Sketch the Non-BCD detector using minimum logic gates.',
            answerMarkdown:
              '- Feed $(B, C)$ into one 2-input OR gate, then AND its output with $A$ (**1 OR gate + 1 AND gate**; input $D$ is unused).',
          },
        ],
      },
      {
        id: 'dld18s-q7',
        number: 'Q7',
        title: 'Priority Encoder, 3:8 Decoder via 2:4 Decoders & Half Adder',
        topic: 'Encoders & Decoders',
        totalMarks: 6,
        parts: [
          {
            label: '7(a)',
            marks: 2,
            question: 'What is a priority encoder?',
            answerMarkdown:
              '- A $2^n \\to n$ encoder that assigns a strict priority order to its inputs so that when multiple inputs are `1`, it outputs the binary code of the highest-priority active input plus a Valid indicator $V$.',
          },
          {
            label: '7(b)',
            marks: 2,
            question: 'Construct a 3-to-8 line decoder using 2-to-4 line decoders only.',
            answerMarkdown:
              '- Connect $(A_1, A_0)$ in parallel to two 2:4 decoders with Enable.\n- Connect $A_2\'$ (or inverted $A_2$) to `EN` of the lower decoder ($D_0..D_3$) and $A_2$ to `EN` of the upper decoder ($D_4..D_7$).',
          },
          {
            label: '7(c)',
            marks: 2,
            question: 'Design a Half Adder circuit with a decoder and one OR gate.',
            answerMarkdown:
              '- Feed $(A, B)$ into a 2:4 decoder producing minterms $m_0..m_3$.\n- **Sum:** $S = m_1 + m_2$ (1 two-input OR gate); **Carry:** $C = m_3$ (taken directly from $m_3$).',
          },
        ],
      },
      {
        id: 'dld18s-q8',
        number: 'Q8',
        title: 'Multiplexer, 2-Bit XOR via 4:1 MUX & 8:1 MUX Realization',
        topic: 'Multiplexers',
        totalMarks: 6,
        parts: [
          {
            label: '8(a)',
            marks: 2,
            question: 'What is a Multiplexer?',
            answerMarkdown:
              '- A **Multiplexer (MUX)** is a $2^n \\to 1$ data selector switch that routes one of $2^n$ input channels to a single output line based on $n$ select lines.',
          },
          {
            label: '8(b)',
            marks: 2,
            question: 'Design a 2-bit XOR gate using a 4:1 Multiplexer.',
            answerMarkdown:
              '- Connect select lines $(S_1, S_0) = (A, B)$.\n- Tie data inputs to the XOR truth table: $I_0 = 0,\\ I_1 = 1,\\ I_2 = 1,\\ I_3 = 0$.',
          },
          {
            label: '8(c)',
            marks: 2,
            question: 'Implement $F = \\sum m(0,1,2,6,8,9,11,13,14,15)$ using a Multiplexer.',
            answerMarkdown:
              '- Using an 8:1 MUX with $(S_2, S_1, S_0) = (A, B, C)$ and remaining variable $D$:\n  - $I_0=1\\ (0,1)$, $I_1=D\'\\ (2)$, $I_2=0$, $I_3=D\'\\ (6)$, $I_4=1\\ (8,9)$, $I_5=D\\ (11)$, $I_6=D\\ (13)$, $I_7=1\\ (14,15)$.',
          },
        ],
      },
      {
        id: 'dld18s-q9',
        number: 'Q9',
        title: 'Gated D-Latch, 2-Bit D-FF Down Counter & SISO/PIPO Clocks',
        topic: 'Latches, Counters & Registers',
        totalMarks: 6,
        parts: [
          {
            label: '9(a)',
            marks: 2,
            question: 'Explain the working of a gated D-latch with its circuit diagram.',
            answerMarkdown:
              '- Uses an SR-NAND latch fed by $S_g = (D \\cdot \\text{EN})\'$ and $R_g = (D\' \\cdot \\text{EN})\'$.\n- When $\\text{EN}=1$, $Q$ follows $D$ (transparent); when $\\text{EN}=0$, both steering NANDs output `1` so $Q$ holds its previous state.',
          },
          {
            label: '9(b)',
            marks: 2,
            question: 'Design a 2-bit down counter using D Flip-Flops.',
            answerMarkdown:
              '- For synchronous sequence `11 -> 10 -> 01 -> 00 -> 11`:\n  - $D_0 = Q_0\'$ and $D_1 = Q_1 \\odot Q_0 = (Q_1 \\oplus Q_0)\'$ with a common `CLK`.',
          },
          {
            label: '9(c)',
            marks: 2,
            question: 'How many clock pulses are required to transfer $(1001)_2$ through a 4-bit `(i)` SISO and `(ii)` PIPO shift register?',
            answerMarkdown:
              '- **(i) SISO:** **4 clock pulses** to serially load all 4 bits (**7 pulses** total to shift all 4 bits completely out).\n- **(ii) PIPO:** **1 clock pulse** to load and present all 4 bits simultaneously.',
          },
        ],
      },
      {
        id: 'dld18s-q10',
        number: 'Q10',
        title: 'Synchronous MOD-6 Down Counter (T Flip-Flops)',
        topic: 'Synchronous Counters',
        totalMarks: 6,
        parts: [
          {
            label: '10(a)',
            marks: 2,
            question: 'Write the state table for a synchronous MOD-6 down counter using T Flip-Flops.',
            answerMarkdown:
              '- Counts `101(5) -> 100(4) -> 011(3) -> 010(2) -> 001(1) -> 000(0) -> 101(5)` (states `110, 111` are don’t-cares).\n- Each row lists $(Q_2Q_1Q_0) \\to (Q_2^+Q_1^+Q_0^+)$ and $T_i = Q_i \\oplus Q_i^+$.',
          },
          {
            label: '10(b)',
            marks: 2,
            question: 'Obtain the simplified expressions for the T Flip-Flop inputs.',
            answerMarkdown:
              '- $T_0 = 1$, $\\ T_1 = Q_0\'(Q_2 + Q_1)$, $\\ T_2 = Q_1\' Q_0\'$ (using `110, 111` as don’t-cares).',
          },
          {
            label: '10(c)',
            marks: 2,
            question: 'Draw the circuit diagram of the MOD-6 synchronous down counter using T Flip-Flops.',
            answerMarkdown:
              '- Wire a common `CLK` to all three T-FFs; tie $T_0=1$, feed $(Q_2+Q_1)\\cdot Q_0\'$ into $T_1$, and feed $(Q_1\' \\cdot Q_0\')$ into $T_2$.',
          },
        ],
      },
    ],
  },
  {
    id: 'dld18-mid-oct18',
    label: 'Mid-Sem Oct 2018 (CSE1011)',
    subtitle: 'Pages 13–15 & 18–20 · 30 Marks Mid-Sem',
    questions: [
      {
        id: 'dld18m-q1',
        number: 'Q1',
        title: 'Minimum-NAND XOR, Mixed Binary Conversion & BCD/XS-3',
        topic: 'Gates & Number Systems',
        totalMarks: 6,
        parts: [
          {
            label: '1(a)',
            marks: 2,
            question: 'Implement a 2-input XOR gate using minimum number of NAND gates.',
            answerMarkdown:
              '- Requires **4 two-input NAND gates**: $G_1 = (AB)\'$, $G_2 = (A \\cdot G_1)\'$, $G_3 = (B \\cdot G_1)\'$, $Y = (G_2 \\cdot G_3)\' = A \\oplus B$.',
          },
          {
            label: '1(b)',
            marks: 2,
            question: 'Convert $(110111.1011)_2$ to decimal, octal, and hexadecimal.',
            answerMarkdown:
              '- **Decimal:** $32+16+4+2+1 + 0.5+0.125+0.0625 = \\mathbf{(55.6875)_{10}}$.\n- **Octal (`110 111 . 101 100`):** $(67.54)_8$.\n- **Hexadecimal (`0011 0111 . 1011`):** $(37.\\text{B})_{16}$.',
          },
          {
            label: '1(c)',
            marks: 2,
            question: 'Represent $(456)_{10}$ in 8421 BCD and Excess-3 codes.',
            answerMarkdown:
              '- **8421 BCD:** `0100 0101 0110`.\n- **Excess-3 (`7, 8, 9`):** `0111 1000 1001`.',
          },
        ],
      },
      {
        id: 'dld18m-q2',
        number: 'Q2',
        title: 'Boolean Product Reduction, Don’t-Care K-Map & Complement Proof',
        topic: 'Gate Minimization',
        totalMarks: 6,
        parts: [
          {
            label: '2(a)',
            marks: 2,
            question: 'Simplify $(A+B\')(A\'+B\'+D)(B\'+C+D\')$ using Boolean algebra.',
            answerMarkdown:
              '- Factor $B\'$: $(B\'+A)(B\'+A\'+D) = B\' + A(A\'+D) = B\' + AD$.\n- Multiply by $(B\'+C+D\')$: $B\' + AD(C+D\') = \\mathbf{B\' + ACD}$.',
          },
          {
            label: '2(b)',
            marks: 2,
            question: 'Simplify $F(A,B,C) = \\sum m(0,5,7) + d(1,4)$ using a K-map.',
            answerMarkdown:
              '- Quad $\\{0,1,4,5\\} \\to B\'$ and pair $\\{5,7\\} \\to AC$.\n- **Result:** **$F = B\' + AC$**.',
          },
          {
            label: '2(c)',
            marks: 2,
            question: 'Find the complement of $[(AB)\'A][(AB)\'B]$.',
            answerMarkdown:
              '- Inside expression simplifies by idempotence/complement: $(AB)\' \\cdot (AB) = 0$.\n- **Complement:** $(0)\' = \\mathbf{1}$.',
          },
        ],
      },
      {
        id: 'dld18m-q3',
        number: 'Q3',
        title: '8, 4, −2, −1 to BCD Code Converter',
        topic: 'Code Converters',
        totalMarks: 6,
        parts: [
          {
            label: '3(a)',
            marks: 2,
            question: 'Write the truth table converting `8, 4, −2, −1` $(WXYZ)$ to `8421 BCD` $(ABCD)$.',
            answerMarkdown: [
              '| Digit | `8,4,-2,-1` ($WXYZ$) | BCD ($ABCD$) | Digit | `8,4,-2,-1` ($WXYZ$) | BCD ($ABCD$) |',
              '|---|---|---|---|---|---|',
              '| `0` | `0000` | `0000` | `5` | `1011` | `0101` |',
              '| `1` | `0111` | `0001` | `6` | `1010` | `0110` |',
              '| `2` | `0110` | `0010` | `7` | `1001` | `0111` |',
              '| `3` | `0101` | `0011` | `8` | `1000` | `1000` |',
              '| `4` | `0100` | `0100` | `9` | `1111` | `1001` |',
            ].join('\n'),
          },
          {
            label: '3(b)',
            marks: 2,
            question: 'Derive the minimized Boolean expressions for $A, B, C, D$.',
            answerMarkdown:
              '- $A = W(X + Y\'Z\') = WX + WY\'Z\'$.\n- $B = WX\'Y + WX\'Z + XY\'Z\'$.\n- $C = Y \\oplus Z$, $\\ D = Z$.',
          },
          {
            label: '3(c)',
            marks: 2,
            question: 'Draw the NAND-only logic diagram for the `8,4,−2,−1` to BCD converter.',
            answerMarkdown:
              '- Convert each SOP to 2-level NAND: $A = [(WX)\'(WY\'Z\')\']\'$, $B = [(WX\'Y)\'(WX\'Z)\'(XY\'Z\')\']\'$, $C$ via 4-NAND XOR on $(Y,Z)$, and wire $D = Z$ directly.',
          },
        ],
      },
      {
        id: 'dld18m-q4',
        number: 'Q4',
        title: '3:8 Decoder Expansion, MUX Full Subtractor & Decoder Realization',
        topic: 'Decoders & Multiplexers',
        totalMarks: 6,
        parts: [
          {
            label: '4(a)',
            marks: 2,
            question: 'Construct a 3:8 decoder using two 2:4 decoders with Enable.',
            answerMarkdown:
              '- Feed $(A_1, A_0)$ to both 2:4 decoders; connect $A_2\'$ to `EN` of the lower decoder ($D_0..D_3$) and $A_2$ to `EN` of the upper decoder ($D_4..D_7$).',
          },
          {
            label: '4(b)',
            marks: 2,
            question: 'Implement a Full Subtractor using 8:1 Multiplexers.',
            answerMarkdown:
              '- Use two 8:1 MUXes with select lines $(S_2,S_1,S_0) = (X, Y, B_{\\text{in}})$.\n- For $D = \\sum m(1,2,4,7)$: tie $I_1=I_2=I_4=I_7=1$ (rest `0`). For $B_{\\text{out}} = \\sum m(1,2,3,7)$: tie $I_1=I_2=I_3=I_7=1$ (rest `0`).',
          },
          {
            label: '4(c)',
            marks: 2,
            question: 'Implement $F_1 = XZ + X\'Y\'Z\'$ and $F_2 = X\'Y + XY\'Z\'$ using an active-low 3:8 decoder and NAND gates.',
            answerMarkdown:
              '- Expand to minterms: $F_1 = \\sum m(0, 5, 7)$ and $F_2 = \\sum m(2, 3, 4)$.\n- Connect active-low decoder lines $(\\overline{m}_0, \\overline{m}_5, \\overline{m}_7)$ to a 3-input NAND for $F_1$, and $(\\overline{m}_2, \\overline{m}_3, \\overline{m}_4)$ to a 3-input NAND for $F_2$.',
          },
        ],
      },
      {
        id: 'dld18m-q5',
        number: 'Q5',
        title: 'Latch vs. Flip-Flop, SR vs. JK & JK-to-T Conversion',
        topic: 'Latches & Flip-Flops',
        totalMarks: 6,
        parts: [
          {
            label: '5(a)',
            marks: 2,
            question: 'Differentiate between a Latch and a Flip-Flop.',
            answerMarkdown:
              '- **Latch:** Level-sensitive (transparent whenever `EN=1`/`0`); asynchronous to clock edges.\n- **Flip-Flop:** Edge-triggered (samples inputs and updates $Q$ only at rising or falling `CLK` transitions).',
          },
          {
            label: '5(b)',
            marks: 2,
            question: 'Compare SR Flip-Flop and JK Flip-Flop.',
            answerMarkdown:
              '- Both have Hold (`00`), Reset (`01`), and Set (`10`), but **$S=R=1$ is invalid/forbidden** in SR-FF, whereas **$J=K=1$ cleanly toggles** $Q \\to Q\'$ in JK-FF.',
          },
          {
            label: '5(c)',
            marks: 2,
            question: 'Convert a JK Flip-Flop into a T Flip-Flop and write its characteristic table.',
            answerMarkdown:
              '- **Conversion:** Tie $J = K = T$.\n- **Characteristic table:** $T=0 \\implies Q(t+1)=Q(t)$ (Hold); $T=1 \\implies Q(t+1)=Q\'(t)$ (Toggle). Equation: $Q(t+1) = T \\oplus Q$.',
          },
        ],
      },
    ],
  },
  {
    id: 'dld18-mid-sep19',
    label: 'Mid-Sem Sep 2019 (CSE1011)',
    subtitle: 'Pages 16–17 · 30 Marks Mid-Sem',
    questions: [
      {
        id: 'dld19m-q1',
        number: 'Q1',
        title: 'NAND Realization, 9’s/10’s Complement & BCD/XS-3',
        topic: 'Gates & Number Codes',
        totalMarks: 6,
        parts: [
          {
            label: '1(a)',
            marks: 2,
            question: 'Implement $F = X + Y\'Z$ using NAND gates only.',
            answerMarkdown:
              '- Double-complement: $F = [X\' \\cdot (Y\'Z)\']\'$.\n- Requires 4 NAND gates (tied-input inverters for $X\'$ and $Y\'$, one NAND for $(Y\'Z)\'$, and a final NAND combining $X\'$ and $(Y\'Z)\'$).',
          },
          {
            label: '1(b)',
            marks: 2,
            question: 'Find the 9’s and 10’s complements of $(235)_{10}$.',
            answerMarkdown:
              '- **9’s complement:** $999 - 235 = \\mathbf{764}$.\n- **10’s complement:** $764 + 1 = \\mathbf{765}$.',
          },
          {
            label: '1(c)',
            marks: 2,
            question: 'Represent $(542)_{10}$ in BCD and Excess-3 codes.',
            answerMarkdown:
              '- **BCD (8421):** `0101 0100 0010`.\n- **Excess-3 (`8, 7, 5`):** `1000 0111 0101`.',
          },
        ],
      },
      {
        id: 'dld19m-q2',
        number: 'Q2',
        title: 'Base-4 Mixed Addition, 2’s Complement & Parity Bits',
        topic: 'Arithmetic & Error Detection',
        totalMarks: 6,
        parts: [
          {
            label: '2(a)',
            marks: 2,
            question: 'Solve $(789)_{16} + (473)_8 = (X)_4$ to find $X$.',
            answerMarkdown:
              '- $(789)_{16} = 1929_{10}$; $(473)_8 = 315_{10}$; sum $= 2244_{10}$.\n- Repeated division by 4 yields $X = \\mathbf{(203010)_4}$.',
          },
          {
            label: '2(b)',
            marks: 2,
            question: 'Given $X = 10010_2$ and $Y = 10011_2$, compute $X-Y$ and $Y-X$ via 2’s complement.',
            answerMarkdown:
              '- **$X - Y$:** `10010 + 01101 = 11111` (no carry $\\implies \\mathbf{-00001_2 = -1_{10}}$).\n- **$Y - X$:** `10011 + 01110 = 1 00001` (carry discarded $\\implies \\mathbf{+00001_2 = +1_{10}}$).',
          },
          {
            label: '2(c)',
            marks: 2,
            question: 'Generate the even parity bit and odd parity bit for `A = 0101100`.',
            answerMarkdown:
              '- `0101100` has three `1`s (odd).\n- **Even parity bit:** $P_e = \\mathbf{1}$ (makes four `1`s). **Odd parity bit:** $P_o = \\mathbf{0}$ (keeps three `1`s).',
          },
        ],
      },
      {
        id: 'dld19m-q3',
        number: 'Q3',
        title: 'Boolean Postulate Proofs, Duality & Consensus Simplification',
        topic: 'Boolean Algebra',
        totalMarks: 6,
        parts: [
          {
            label: '3(a)',
            marks: 2,
            question: 'Prove $X \\cdot X = X$ and $(X\')\' = X$ using Boolean postulates.',
            answerMarkdown:
              '- **$X\\cdot X = X$:** $X\\cdot X = X\\cdot X + 0 = X\\cdot X + X\\cdot X\' = X(X+X\') = X\\cdot 1 = X$.\n- **$(X\')\' = X$:** By uniqueness of complement, $X + X\' = 1$ and $X\\cdot X\' = 0$, so the complement of $X\'$ must be $X$.',
          },
          {
            label: '3(b)',
            marks: 2,
            question: 'Find the dual of $F = XY\' + (Y+Z)(X+Z\')$.',
            answerMarkdown:
              '- Interchange `+` and `·`: **$F^D = (X + Y\')(YZ + XZ\')$**.',
          },
          {
            label: '3(c)',
            marks: 2,
            question: 'Simplify $F = AB\'C\' + CD\' + BC\'D\'$.',
            answerMarkdown:
              '- By consensus/absorption ($CD\' + BC\'D\' = D\'(C + BC\') = D\'(C+B) = CD\' + BD\'$):\n- **Result:** **$F = AB\'C\' + CD\' + BD\'$**.',
          },
        ],
      },
      {
        id: 'dld19m-q4',
        number: 'Q4',
        title: '2-Bit Comparator (A > B) & 4-Bit Binary-to-Gray Converter',
        topic: 'Comparators & Code Converters',
        totalMarks: 6,
        parts: [
          {
            label: '4(a)',
            marks: 2,
            question: 'Design a 2-bit magnitude comparator checking $A > B$ ($A_1A_0 > B_1B_0$).',
            answerMarkdown:
              '- $A > B$ if MSB $A_1 > B_1$ ($A_1B_1\'$) OR MSBs match ($A_1\\odot B_1$) and $A_0 > B_0$ ($A_0B_0\'$).\n- **Equation:** $F_{A>B} = \\mathbf{A_1B_1\' + A_0B_0\'(A_1 \\odot B_1)}$.',
          },
          {
            label: '4(b)',
            marks: 2,
            question: 'Write the truth table for a 4-bit Binary-to-Gray code converter.',
            answerMarkdown:
              '- Maps 16 binary rows `0000–1111` to reflected Gray `0000, 0001, 0011, 0010, 0110, 0111, 0101, 0100, 1100, ..., 1000`.',
          },
          {
            label: '4(c)',
            marks: 2,
            question: 'Derive the simplified Gray code equations for $G_3, G_2, G_1, G_0$.',
            answerMarkdown:
              '- $G_3 = B_3$, $\\ G_2 = B_3 \\oplus B_2$, $\\ G_1 = B_2 \\oplus B_1$, $\\ G_0 = B_1 \\oplus B_0$.',
          },
        ],
      },
      {
        id: 'dld19m-q5',
        number: 'Q5',
        title: '3:8 Decoder Expansion, MUX Full Subtractor & Active-Low Decoder',
        topic: 'Decoders & Multiplexers',
        totalMarks: 6,
        parts: [
          {
            label: '5(a)',
            marks: 2,
            question: 'Construct a 3:8 decoder using two 2:4 decoders with Enable.',
            answerMarkdown:
              '- Parallel $(A_1, A_0)$ inputs to both 2:4 decoders; connect $A_2\'$ to lower `EN` ($D_0..D_3$) and $A_2$ to upper `EN` ($D_4..D_7$).',
          },
          {
            label: '5(b)',
            marks: 2,
            question: 'Implement a Full Subtractor using 8:1 Multiplexers.',
            answerMarkdown:
              '- Select lines $(X, Y, B_{\\text{in}})$ on two 8:1 MUXes: tie `1` on $(1,2,4,7)$ for Difference $D$ and `1` on $(1,2,3,7)$ for Borrow $B_{\\text{out}}$ (rest `0`).',
          },
          {
            label: '5(c)',
            marks: 2,
            question: 'Implement $F_1 = \\sum(2,4,7)$ and $F_2 = \\sum(0,2,3,4,7)$ using an active-low 3:8 decoder and NAND gates.',
            answerMarkdown:
              '- Feed active-low decoder outputs $(\\overline{m}_2, \\overline{m}_4, \\overline{m}_7)$ into a 3-input NAND for $F_1$.\n- Feed $(\\overline{m}_0, \\overline{m}_2, \\overline{m}_3, \\overline{m}_4, \\overline{m}_7)$ into a 5-input NAND for $F_2$.',
          },
        ],
      },
    ],
  },
  {
    id: 'dld18-assign1',
    label: 'Assignment 1 (CSE1011)',
    subtitle: 'Pages 27–29 · 20 Practice Problems (P1–P20 Complete)',
    questions: [
      {
        id: 'dld18a-p1',
        number: 'P1',
        title: 'Decimal to Hexadecimal, Octal & Binary Conversions',
        topic: 'Assignment Number Systems',
        totalMarks: 8,
        parts: [
          {
            label: 'P1(a)',
            marks: 2,
            question: 'Convert $(123)_{10}$ to hexadecimal, octal, and binary.',
            answerMarkdown:
              '- **Binary:** $(1111011)_2$ · **Octal:** $(173)_8$ · **Hex:** $(7\\text{B})_{16}$.',
          },
          {
            label: 'P1(b)',
            marks: 2,
            question: 'Convert $(356)_{10}$ to hexadecimal, octal, and binary.',
            answerMarkdown:
              '- **Binary:** $(101100100)_2$ · **Octal:** $(544)_8$ · **Hex:** $(164)_{16}$.',
          },
          {
            label: 'P1(c)',
            marks: 2,
            question: 'Convert $(1063)_{10}$ to hexadecimal, octal, and binary.',
            answerMarkdown:
              '- **Binary:** $(10000100111)_2$ · **Octal:** $(2047)_8$ · **Hex:** $(427)_{16}$.',
          },
          {
            label: 'P1(d)',
            marks: 2,
            question: 'Convert $(725.25)_{10}$ to hexadecimal, octal, and binary.',
            answerMarkdown:
              '- **Binary:** $(1011010101.01)_2$ · **Octal:** $(1325.2)_8$ · **Hex:** $(2\\text{D}5.4)_{16}$.',
          },
        ],
      },
      {
        id: 'dld18a-p2',
        number: 'P2',
        title: 'Binary Addition and Subtraction',
        topic: 'Assignment Binary Arithmetic',
        totalMarks: 6,
        parts: [
          {
            label: 'P2(a)',
            marks: 2,
            question: 'Add and subtract $(1111)_2$ and $(1001)_2$.',
            answerMarkdown:
              '- **Sum:** $1111_2 + 1001_2 = 11000_2$ ($24_{10}$). **Diff:** $1111_2 - 1001_2 = 0110_2$ ($6_{10}$).',
          },
          {
            label: 'P2(b)',
            marks: 2,
            question: 'Add and subtract $(1101001)_2$ and $(110110)_2$.',
            answerMarkdown:
              '- **Sum:** $1101001_2 + 0110110_2 = 10011111_2$ ($159_{10}$). **Diff:** $1101001_2 - 0110110_2 = 0110011_2$ ($51_{10}$).',
          },
          {
            label: 'P2(c)',
            marks: 2,
            question: 'Add and subtract $(100010)_2$ and $(11101)_2$.',
            answerMarkdown:
              '- **Sum:** $100010_2 + 011101_2 = 111111_2$ ($63_{10}$). **Diff:** $100010_2 - 011101_2 = 000101_2$ ($5_{10}$).',
          },
        ],
      },
      {
        id: 'dld18a-p3',
        number: 'P3',
        title: 'Decimal Subtraction Using 9’s Complement',
        topic: 'Assignment Complement Arithmetic',
        totalMarks: 4,
        parts: [
          {
            label: 'P3(a)',
            marks: 2,
            question: 'Compute `5250 − 321` using 9’s complement.',
            answerMarkdown:
              '- 4-digit 9’s comp of `0321` is `9678`. `5250 + 9678 = 14928`; add end-around carry `1` $\\implies \\mathbf{4929}$.',
          },
          {
            label: 'P3(b)',
            marks: 2,
            question: 'Compute `753 − 864` using 9’s complement.',
            answerMarkdown:
              '- 9’s comp of `864` is `135`. `753 + 135 = 888` (no carry $\\implies$ negative 9’s comp of `888`): **$-111$**.',
          },
        ],
      },
      {
        id: 'dld18a-p4',
        number: 'P4',
        title: 'Binary Subtraction Using 2’s Complement',
        topic: 'Assignment Complement Arithmetic',
        totalMarks: 6,
        parts: [
          {
            label: 'P4(a)',
            marks: 2,
            question: 'Compute `11010 − 1101` using 2’s complement.',
            answerMarkdown:
              '- 5-bit 2’s comp of `01101` is `10011`. `11010 + 10011 = 1 01101` (discard carry) $\\implies \\mathbf{+01101_2 (+13)}$.',
          },
          {
            label: 'P4(b)',
            marks: 2,
            question: 'Compute `10010 − 10011` using 2’s complement.',
            answerMarkdown:
              '- 2’s comp of `10011` is `01101`. `10010 + 01101 = 11111` (MSB `1`, no carry $\\implies$ negative): **$-00001_2 (-1)$**.',
          },
          {
            label: 'P4(c)',
            marks: 2,
            question: 'Compute `11010 − 10000` using 2’s complement.',
            answerMarkdown:
              '- 2’s comp of `10000` is `10000`. `11010 + 10000 = 1 01010` (discard carry) $\\implies \\mathbf{+01010_2 (+10)}$.',
          },
        ],
      },
      {
        id: 'dld18a-p5to11',
        number: 'P5–P11',
        title: 'Base Equations, BCD/XS-3, Postulate Proofs & Hex Complement',
        topic: 'Assignment Number Systems & Boolean Proofs',
        totalMarks: 14,
        parts: [
          {
            label: 'P5',
            marks: 2,
            question: 'The solutions of $X^2 - 11X + 22 = 0$ are $X=3$ and $X=6$. Find base $b$.',
            answerMarkdown:
              '- Sum of roots: $3 + 6 = 9 = (11)_b = b + 1 \\implies \\mathbf{b = 8}$ (product $18 = (22)_8$ verifies).',
          },
          {
            label: 'P6',
            marks: 2,
            question: 'Represent $(542)_{10}$ in BCD and 8421 BCD code.',
            answerMarkdown:
              '- Standard BCD and 8421 BCD are identical weighted codes: **`0101 0100 0010`**.',
          },
          {
            label: 'P7',
            marks: 2,
            question: 'Prove that Excess-3 code is a self-complementing code.',
            answerMarkdown:
              '- For any decimal digit $d$, its XS-3 code is $(d+3)_2$. Taking the 1’s (bitwise) complement in 4 bits gives $15 - (d+3) = 12 - d = (9 - d) + 3$, which is the XS-3 code of the 9’s complement $(9-d)$.',
          },
          {
            label: 'P8',
            marks: 2,
            question: 'Prove $X + X = X$ and $X + 1 = 1$ using Boolean postulates.',
            answerMarkdown:
              '- $X+X = (X+X)\\cdot 1 = (X+X)(X+X\') = X + XX\' = X + 0 = \\mathbf{X}$.\n- $X+1 = 1\\cdot(X+1) = (X+X\')(X+1) = X + X\'\\cdot 1 = X + X\' = \\mathbf{1}$.',
          },
          {
            label: 'P9',
            marks: 2,
            question: 'Given $(16)_{10} = (100)_y$, find $y$.',
            answerMarkdown:
              '- $1\\cdot y^2 + 0\\cdot y + 0 = 16 \\implies y^2 = 16 \\implies \\mathbf{y = 4}$ (base is positive).',
          },
          {
            label: 'P10(a)–(b)',
            marks: 4,
            question: 'Find $X$: `(a)` $(432)_5 = (X)_7$ and `(b)` $(789)_{16} + (473)_8 = (X)_4$.',
            answerMarkdown:
              '- **(a):** $(432)_5 = 4(25)+3(5)+2 = 117_{10} = \\mathbf{(225)_7}$.\n- **(b):** $1929_{10} + 315_{10} = 2244_{10} = \\mathbf{(203010)_4}$.',
          },
          {
            label: 'P11(Hex)',
            marks: 2,
            question: 'Find the 16’s complement of $(\\text{BABA})_{16}$.',
            answerMarkdown:
              '- 15’s complement ($\\text{FFFF}_{16} - \\text{BABA}_{16}$) $= 4545_{16}$; add $1 \\implies$ **16’s complement $= (4546)_{16}$**.',
          },
        ],
      },
      {
        id: 'dld18a-p11to15',
        number: 'P11–P15',
        title: 'Gate Circuit Analysis (F, G, H), Algebra & K-Map Simplifications',
        topic: 'Assignment Logic Circuits & K-Maps',
        totalMarks: 18,
        parts: [
          {
            label: 'P11(F,G,H)',
            marks: 6,
            question: 'Find and simplify $F, G, H$ from the three gate diagrams on page 28.',
            answerMarkdown:
              '- **Circuit $F$:** $((A\'+B)B\')\' = (A\'B\')\' = A+B$; ANDed with $C$ gives $C(A+B)$; ORed with $B\'$ gives $C(A+B) + B\' = AC + BC + B\' = \\mathbf{B\' + C}$.\n- **Circuit $G$:** $((AB)\' \\cdot (B+C))\' = AB + B\'C\'$; ANDed with $(B+C)$ gives **$G = AB$**.\n- **Circuit $H$:** $[(W\'X\')(Y\'+Z\')] \' = \\mathbf{W + X + YZ}$.',
          },
          {
            label: 'P12(1)–(4)',
            marks: 4,
            question: 'Minimize: `(1)` $A[B + C\'(\\overline{AB + AC\'})]$, `(2)` $A + B[AC + (B+C\')D]$, `(3)` $(\\overline{A + \\overline{BC}})(AB + AB\'C)$, `(4)` $(B+BC)(B+BC\')(B+D)$.',
            answerMarkdown:
              '- **(1):** $A[B + C\'(A\'+B\'C)] = A(B + A\'C\') = \\mathbf{AB}$.\n- **(2):** $A + ABC + BD + BC\'D = \\mathbf{A + BD}$.\n- **(3):** $(A\'BC)(A(B+B\'C)) = \\mathbf{0}$ ($A\'\\cdot A = 0$).\n- **(4):** $B \\cdot B \\cdot (B+D) = \\mathbf{B}$.',
          },
          {
            label: 'P13(a)–(e)',
            marks: 4,
            question: 'Simplify using Boolean theorems: `(a)` $ABCD\'+A\'B\'CD+CD\'$, `(b)` $AB\'C\'+CD\'+BC\'D\'$, `(c)` $(A+B\')(A\'+B\'+D)(B\'+C+D\')$, `(d)` $xy\'+z+(x\'+y)z\'$, `(e)` $w\'x\'+x\'y\'+yz+w\'z\'$.',
            answerMarkdown:
              '- **(a):** $CD\'(AB+1) + A\'B\'CD = CD\' + A\'B\'CD = \\mathbf{C(D\' + A\'B\')}$.\n- **(b):** $AB\'C\' + CD\' + BD\'$.\n- **(c):** $(B\'+AD)(B\'+C+D\') = \\mathbf{B\' + ACD}$.\n- **(d):** $xy\' + z + x\' + y = (x\'+y\') + y + z = \\mathbf{1}$.\n- **(e):** $w\'x\'$ is covered by $x\'y\' + w\'z\' + yz \\implies \\mathbf{x\'y\' + yz + w\'z\'}$.',
          },
          {
            label: 'P14(a)–(b)',
            marks: 2,
            question: 'Plot $F(A,B,C,D) = BD\' + B\'CD + ABC + ABC\'D + B\'D\'$ on a K-map for minimum SOP & POS.',
            answerMarkdown:
              '- **Minimum SOP:** $F = \\mathbf{D\' + AB + B\'C}$ (octet $D\'$, quad $AB$, quad $B\'C$; zeros at $\\{1, 5, 7, 9\\}$).\n- **Minimum POS:** Group zeros $\\{1, 9\\} \\to (B+C+D\')$ and $\\{5, 7\\} \\to (A+B\'+D\') \\implies \\mathbf{F = (B+C+D\')(A+B\'+D\')}$.',
          },
          {
            label: 'P15(a)–(d)',
            marks: 4,
            question: 'Minimize: `(a)` $\\sum m(0,2,3,4,7,8,14)$, `(b)` $\\sum m(1,2,4,15)+d(0,3,14)$, `(c)` $\\prod M(1,2,3,4,9,15)$, `(d)` $\\prod M(0,2,4,6,8)\\cdot D(1,9,12,15)$.',
            answerMarkdown:
              '- **(a):** $a\'c\'d\' + b\'c\'d\' + a\'cd + a\'b\'c + abcd\'$.\n- **(b):** $a\'b\' + a\'c\'d\' + abc$.\n- **(c):** $(b+c+d\')(a+b+c\')(a+b\'+c+d)(a\'+b\'+c\'+d\')$.\n- **(d):** $(a+d)(b+c)$ (or $(a+d)(c+d)$).',
          },
        ],
      },
      {
        id: 'dld18a-p16to20',
        number: 'P16–P20',
        title: 'Truth Table SOP/POS, Canonical Forms & NAND/NOR Gates',
        topic: 'Assignment Synthesis & Universal Gates',
        totalMarks: 10,
        parts: [
          {
            label: 'P16',
            marks: 2,
            question: 'Express $F_1, F_2$ from the truth table on p.29 in product of maxterms and minimal SOP/POS.',
            answerMarkdown:
              '- **$F_1$:** $\\prod M(1,2,3,4)$; **SOP:** $A\'B\'C\' + AB + AC$; **POS:** $(A+B\')(A+C\')(A\'+B+C)$.\n- **$F_2$:** $\\prod M(0,4,6)$; **SOP:** $C + A\'B$; **POS:** $(B+C)(A\'+C)$.',
          },
          {
            label: 'P17',
            marks: 2,
            question: 'Find the canonical minterms and maxterms of $F_1 = x\'y\' + yz + xz\'$.',
            answerMarkdown:
              '- **Minterms:** $x\'y\'(0,1) + yz(3,7) + xz\'(4,6) = \\mathbf{\\sum m(0, 1, 3, 4, 6, 7)}$.\n- **Maxterms:** $\\mathbf{\\prod M(2, 5)}$.',
          },
          {
            label: 'P18',
            marks: 2,
            question: 'Simplify $F = (B\'+D\')(A\'+C\'+D)(A+B\'+C\'+D)(A\'+B+C\'+D\')$ and implement with NAND gates.',
            answerMarkdown:
              '- Zeros at $\\{5,6,7,10,11,13,14,15\\} \\implies$ ones at $\\sum m(0,1,2,3,4,8,9,12)$.\n- **Minimal SOP:** $F = A\'B\' + C\'D\' + B\'C\' = \\mathbf{[(A\'B\')\'(C\'D\')\'(B\'C\')\']\'}$ (NAND-only).',
          },
          {
            label: 'P19',
            marks: 2,
            question: 'Implement $F = X\'Y + XY\' + Z$ using NOR gates only.',
            answerMarkdown:
              '- Zero cells are only `000(0)` and `110(6)`, so POS $= (X+Y+Z)(X\'+Y\'+Z)$.\n- **2-level NOR:** $F = \\big[(X+Y+Z)\' + (X\'+Y\'+Z)\'\\big]\'$.',
          },
          {
            label: 'P20',
            marks: 2,
            question: 'Implement an EX-OR gate using the minimum number of NAND and NOR gates.',
            answerMarkdown:
              '- **Minimum NAND (4 gates):** $G_1=(AB)\',\\ G_2=(AG_1)\',\\ G_3=(BG_1)\',\\ Y=(G_2G_3)\'$.\n- **Minimum NOR (5 gates):** $G_1=(A+B)\',\\ G_2=(A+G_1)\',\\ G_3=(B+G_1)\',\\ G_4=(G_2+G_3)\'$ (XNOR), $Y=(G_4)\'$.',
          },
        ],
      },
    ],
  },
];

export const DLD_PAPERS: ExamPaperMeta[] = [
  {
    id: 'dld-jan-2026',
    filename: 'DLD_ENDSEM_JAN_2026_994ab324.pdf',
    assetUrl: '/assets/aistudio/DLD_ENDSEM_JAN_2026_994ab324.pdf',
    title: 'Digital Logic & Design — End-Semester Jan 2026',
    shortTitle: 'DLD Jan 2026',
    subject: 'DLD',
    subjectName: 'Digital Logic & Design',
    courseCode: 'EET1211',
    examSession: 'Jan 2026',
    semester: '3rd Sem',
    pageCount: 3,
    fullMarks: 60,
    coverageSummary: 'Q1–Q10 complete solutions (Number systems, QM, MEV, MUX/ROM/PLA, LFSR, Counters, 80386 ASM)',
    sections: [
      {
        id: 'dld26-all',
        label: 'Complete Paper (Q1–Q10)',
        subtitle: 'End-Semester Examination, January 2026 · 60 Marks',
        questions: dldJan2026Questions,
      },
    ],
    solverPresets: [
      {
        id: 'dld26-p1',
        label: 'Verify 5(b) PI Chart & 5(c) MEV',
        prompt: 'Re-verify the Prime Implicant Table in Q5(b) and the Map-Entered Variable (MEV) solution in Q5(c) step by step.',
      },
      {
        id: 'dld26-p2',
        label: 'Draw Q7(c) LFSR & Q8 Timing Diagrams',
        prompt: 'Provide the ASCII timing diagrams and full state transition diagrams for Q7(c) LFSR and Q8(b) 3-bit ripple down counter.',
      },
      {
        id: 'dld26-p3',
        label: 'Full 80386 ASM Walkthrough (Q9–Q10)',
        prompt: 'Explain Q9 and Q10 80386 registers, flag status bit-by-bit, and complete assembly programs with sample dry runs.',
      },
    ],
  },
  {
    id: 'dld-jan-2025',
    filename: 'DLD_ENDSEM_2025_6fce9b9b.pdf',
    assetUrl: '/assets/aistudio/DLD_ENDSEM_2025_6fce9b9b.pdf',
    title: 'Digital Logic & Design — End-Semester Jan 2025',
    shortTitle: 'DLD Jan 2025',
    subject: 'DLD',
    subjectName: 'Digital Logic & Design',
    courseCode: 'EET1211',
    examSession: 'Jan 2025',
    semester: '3rd Sem',
    pageCount: 4,
    fullMarks: 60,
    coverageSummary: 'Q1–Q10 complete solutions (Base-4, PI chart, MEV, 8:1 MUX, VHDL, JK Q9(b), T-FF ripple Q10)',
    sections: [
      {
        id: 'dld25-all',
        label: 'Complete Paper (Q1–Q10)',
        subtitle: 'End-Semester Examination, January 2025 · 60 Marks',
        questions: dldJan2025Questions,
      },
    ],
    solverPresets: [
      {
        id: 'dld25-p1',
        label: 'Solve Q3(b) 11-Row PI Table in Full',
        prompt: 'Inspect the scanned Prime Implicant table in Q3(b) closely and trace every minterm column and essential PI step by step.',
      },
      {
        id: 'dld25-p2',
        label: 'Trace Q8(c) SR-FF Waveform & Q10(a)',
        prompt: 'Verify the exact falling clock edges in the Q8(c) timing diagram and trace the Q10(a) positive-edge ripple counter.',
      },
    ],
  },
  {
    id: 'dld-jan-2025-alt',
    filename: 'DLD_EndSemJan25_f05ff4d5.pdf',
    assetUrl: '/assets/aistudio/DLD_EndSemJan25_f05ff4d5.pdf',
    title: 'Digital Logic & Design — End-Semester Jan 2025 (3-Page Scan)',
    shortTitle: 'DLD Jan 2025 (Alt Scan)',
    subject: 'DLD',
    subjectName: 'Digital Logic & Design',
    courseCode: 'EET1211',
    examSession: 'Jan 2025',
    semester: '3rd Sem',
    pageCount: 3,
    fullMarks: 60,
    duplicateNote: 'Clean 3-page scan of the January 2025 DLD (EET1211) paper — full worked solutions for Q1–Q10 below.',
    coverageSummary: 'Q1–Q10 complete solutions (mirrors Jan 2025 EET1211 with crisp circuit scan)',
    sections: [
      {
        id: 'dld25alt-all',
        label: 'Complete Paper (Q1–Q10)',
        subtitle: 'End-Semester Examination, January 2025 (3-Page Scan) · 60 Marks',
        questions: dldJan2025Questions,
      },
    ],
    solverPresets: [
      {
        id: 'dld25a-p1',
        label: 'Inspect Q1(c) & Q9(b) Circuit Scans',
        prompt: 'Examine the gate diagram in Q1(c) and the JK flip-flop circuit in Q9(b) on this clean scan and derive their outputs.',
      },
      {
        id: 'dld25a-p2',
        label: 'Full VHDL Code Walkthrough (Q5c, Q6c, Q10c)',
        prompt: 'Review and explain every VHDL entity and architecture solution across Q5(c), Q6(c), and Q10(c).',
      },
    ],
  },
  {
    id: 'dld-jan-2023',
    filename: 'DLD_EndSem_January-2023_a93a2052.pdf',
    assetUrl: '/assets/aistudio/DLD_EndSem_January-2023_a93a2052.pdf',
    title: 'Digital Logic & Design — End-Semester Jan 2023',
    shortTitle: 'DLD Jan 2023',
    subject: 'DLD',
    subjectName: 'Digital Logic & Design',
    courseCode: 'EET1211',
    examSession: 'Jan 2023',
    semester: '3rd Sem',
    pageCount: 4,
    fullMarks: 60,
    coverageSummary: 'Q1–Q10 (30 sub-parts) complete 2-mark solutions including Q8(b) 8:1 MUX, Q9(b) JK circuit & Q10(c) PLA dot-matrix',
    sections: [
      {
        id: 'dld23-all',
        label: 'Complete Paper Solutions',
        subtitle: 'End-Semester Examination, January 2023 · 60 Marks',
        questions: dldJan2023Questions,
      },
    ],
    solverPresets: [
      {
        id: 'dld23-p1',
        label: 'Verify All Dots in Q10(c) PLA Diagram',
        prompt: 'Read every programmed fuse dot carefully in Q10(c) on page 4 and write out the full PLA truth table and simplified output.',
      },
      {
        id: 'dld23-p2',
        label: 'Solve Q5–Q8 Combinational & VHDL Problems',
        prompt: 'Provide full step-by-step solutions for Q5, Q6, Q7, and Q8 in this January 2023 paper.',
      },
    ],
  },
  {
    id: 'dld-pyq-2024-2018',
    filename: 'DLD_pyq_question_from_2024-2018_0d0aef20.pdf',
    assetUrl: '/assets/aistudio/DLD_pyq_question_from_2024-2018_0d0aef20.pdf',
    title: 'DLD PYQ Archive (Jan 2024 – Nov 2018, 5 Papers)',
    shortTitle: 'DLD PYQs 2018–2024',
    subject: 'DLD',
    subjectName: 'Digital Logic & Design',
    courseCode: 'EET1211 / CSE1011',
    examSession: '2018 – 2024',
    semester: '3rd Sem',
    pageCount: 17,
    fullMarks: '5 × 60',
    coverageSummary: 'Complete 2-mark sub-part solutions for all 5 End-Sem papers (Jan 2024, Jan 2023, Dec 2019, Apr 2019 & Nov 2018)',
    sections: dldPyq24to18Sections,
    solverPresets: [
      {
        id: 'dldpyq-p1',
        label: 'Solve Jan 2024 Q5–Q8 Step-by-Step',
        prompt: 'Write full truth tables, K-maps, and logic diagrams for Jan 2024 Q5 (XS-3 to BCD), Q6 (Binary to Gray), Q7 (Full Adder), and Q8 (Priority Encoder D0>D1>D2>D3).',
      },
      {
        id: 'dldpyq-p2',
        label: 'Solve Dec 2019 Q5–Q10 (pp. 9–11)',
        prompt: 'Provide complete step-by-step solutions for Dec 2019 (pages 9–11) Q5 (+2/-3 circuit) through Q10 (DRAM & Hamming code).',
      },
      {
        id: 'dldpyq-p3',
        label: 'Solve Apr 2019 & Nov 2018 Circuit Diagrams',
        prompt: 'Inspect the logic circuit diagrams on page 13 (Apr 2019 Q3) and page 16 (Nov 2018 Q10) and solve them completely.',
      },
    ],
  },
  {
    id: 'dld-pyqs-2018',
    filename: 'DLD_PYQs_2018_8763b694.pdf',
    assetUrl: '/assets/aistudio/DLD_PYQs_2018_8763b694.pdf',
    title: 'DLD 2018–2019 Compilation (End-Sem, Mid-Sems & Assignment 1)',
    shortTitle: 'DLD PYQs 2018 Pack',
    subject: 'DLD',
    subjectName: 'Digital Logic & Design',
    courseCode: 'CSE1011',
    examSession: '2018 – 2019',
    semester: '3rd Sem',
    pageCount: 29,
    fullMarks: '60 / 30 / Assign',
    coverageSummary: 'Complete 2-mark solutions for Summer Jun 2018 (Q1–Q10), Mid-Sem Oct 2018 (Q1–Q5), Mid-Sem Sep 2019 (Q1–Q5) & Assignment 1 (P1–P20)',
    sections: dld2018Questions,
    solverPresets: [
      {
        id: 'dld18-p1',
        label: 'Solve Assignment 1 P11–P20 (pp. 27–29)',
        prompt: 'Solve all questions in Assignment 1 (pages 27–29), including all three circuit diagrams F, G, H in problem 11 and K-maps in 14–16.',
      },
      {
        id: 'dld18-p2',
        label: 'Full MOD-6 Sync Down Counter (June 2018 Q10)',
        prompt: 'Write the complete state table, T-FF excitation K-maps, and minimized equations for the MOD-6 synchronous down counter in Summer Quarter June 2018 Q10.',
      },
    ],
  },
];
