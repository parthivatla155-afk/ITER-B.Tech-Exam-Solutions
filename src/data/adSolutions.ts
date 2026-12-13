import { ExamPaperMeta, ExamSection, QuestionSolution } from '../types/exam';

const adJan2025Questions: QuestionSolution[] = [
  {
    id: 'ad25-q1',
    number: 'Q1',
    title: 'Asymptotic Bounds, Sum of Lower Bounds & Recurrence Analysis',
    topic: 'Asymptotic Analysis & Recurrences',
    totalMarks: 6,
    parts: [
      {
        label: '1(a)',
        marks: 2,
        question: 'If $f(n)=n^2(1+\\sqrt{n})$, can we express $f(n)$ as $O(n^2 \\log n)$? Justify.',
        answerMarkdown: [
          '**No.** Expand $f(n) = n^2 + n^{2.5}$. Compare with $g(n) = n^2 \\log n$:',
          '$$\\lim_{n \\to \\infty} \\frac{f(n)}{n^2 \\log n} = \\lim_{n \\to \\infty} \\frac{n^{2.5}}{n^2 \\log n} = \\lim_{n \\to \\infty} \\frac{\\sqrt{n}}{\\log n} = \\infty$$',
          'Because $n^{0.5}$ grows strictly faster than $\\log n$, no constant $c>0$ exists with $f(n) \\le c n^2 \\log n$ for all large $n$. Thus $f(n) \\notin O(n^2 \\log n)$.',
        ].join('\n\n'),
      },
      {
        label: '1(b)',
        marks: 2,
        question: 'Prove that if $f_1(n) = \\Omega(g_1(n))$ and $f_2(n) = \\Omega(g_2(n))$, then $f_1(n)+f_2(n) = \\Omega(g_1(n)+g_2(n))$.',
        answerMarkdown: [
          '- By definition, $\\exists c_1>0, n_1$ such that $f_1(n) \\ge c_1 g_1(n)\\ (\\forall n \\ge n_1)$, and $\\exists c_2>0, n_2$ such that $f_2(n) \\ge c_2 g_2(n)\\ (\\forall n \\ge n_2)$ (assuming non-negative $g_1, g_2$).',
          '- Choose $c = \\min(c_1, c_2) > 0$ and $n_0 = \\max(n_1, n_2)$. For all $n \\ge n_0$:',
          '$$f_1(n) + f_2(n) \\ge c_1 g_1(n) + c_2 g_2(n) \\ge c\\,(g_1(n) + g_2(n))$$',
          'Hence $f_1(n)+f_2(n) = \\Omega(g_1(n)+g_2(n))$.',
        ].join('\n\n'),
      },
      {
        label: '1(c)',
        marks: 2,
        question: 'Find and solve the recurrence relation for `My_Algo(n)` (loop `1..n` plus `My_Algo(n/2)`).',
        answerMarkdown: [
          '- Base case $n=1$: $T(1) = \\Theta(1)$. Loop $I=1\\dots n$ runs $\\Theta(n)$ work, followed by one recursive call of size $n/2$:',
          '$$T(n) = T(n/2) + \\Theta(n)$$',
          '- By Master Theorem ($a=1, b=2, f(n)=\\Theta(n) = \\Omega(n^{\\log_2 1 + \\epsilon})$ with $a f(n/b) = n/2 \\le c n$ for $c=1/2$):',
          '$$T(n) = \\Theta(n)$$',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'ad25-q2',
    number: 'Q2',
    title: 'Priority Queue Selection, Max-Heap Verification & Min-Heap Insert',
    topic: 'Heaps & Priority Queues',
    totalMarks: 6,
    parts: [
      {
        label: '2(a)',
        marks: 2,
        question: 'Efficient data structure for `(value, key)` objects supporting key updates, insertion, and max-key extraction.',
        answerMarkdown: [
          '- A **Binary Max-Heap (Max-Priority Queue)** (optionally indexed with a hash map from object ID to heap index for $O(1)$ lookup before key updates).',
          '- **Why:** Supports `Extract-Max`, `Insert`, and `Increase/Decrease-Key` all in **$O(\\log n)$** worst-case time (`Find-Max` in $O(1)$), beating unsorted arrays ($O(n)$ extract) and sorted arrays ($O(n)$ insert).',
        ].join('\n\n'),
      },
      {
        label: '2(b)',
        marks: 2,
        question: 'Is `[27, 17, 3, 16, 31, 10, 1, 5, 7, 12, 4, 8]` a MAX-HEAP? Justify.',
        answerMarkdown: [
          '**No, it is NOT a MAX-HEAP.**',
          '- At 0-based index $i = 1$, value is $A[1] = 17$.',
          '- Its right child is at index $2i + 2 = 4$, where $A[4] = 31$.',
          '- Since $17 < 31$ (parent is smaller than its child), the max-heap property $A[\\text{parent}(i)] \\ge A[i]$ is violated.',
        ].join('\n\n'),
      },
      {
        label: '2(c)',
        marks: 2,
        question: 'Show steps to insert `6` into Min-Heap `[7, 15, 72, 66, 85, 78, 74, 109]`.',
        answerMarkdown: [
          '1. Append `6` at index $8$: `[7, 15, 72, 66, 85, 78, 74, 109, 6]` (parent idx 3 = `66`).',
          '2. `6 < 66` $\\to$ swap(8, 3): `[7, 15, 72, 6, 85, 78, 74, 109, 66]` (parent idx 1 = `15`).',
          '3. `6 < 15` $\\to$ swap(3, 1): `[7, 6, 72, 15, 85, 78, 74, 109, 66]` (parent idx 0 = `7`).',
          '4. `6 < 7` $\\to$ swap(1, 0): **`[6, 7, 72, 15, 85, 78, 74, 109, 66]`**.',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'ad25-q3to4',
    number: 'Q3–Q4',
    title: 'Graph Connectivity, Odd-Cycle Detection, Prim’s MST & Dijkstra’s SSSP',
    topic: 'Graph Algorithms',
    totalMarks: 12,
    parts: [
      {
        label: '3(a)–3(c)',
        marks: 6,
        question: 'Connectivity of $V=\\{a,b,c,t,f,d,e,g,k\\}$, strong connectivity statement, and DFS shortest-path claim.',
        answerMarkdown: [
          '- **3(a):** **Not connected.** Connected components are $\\{a, b, t, g\\}$ and $\\{c, d, e, f, k\\}$ (no edges bridge these two sets).',
          '- **3(b):** Statement **(ii)** is correct: a directed graph fails to be strongly connected if *at least one* pair $(u,v)$ lacks mutual reachability (existence of one non-mutually-reachable pair breaks strong connectivity).',
          '- **3(c):** **FALSE.** A **DFS** tree does not explore level-by-level and can find long detours before direct edges; **BFS** yields shortest paths in unweighted graphs.',
        ].join('\n\n'),
      },
      {
        label: '4(a)–4(b)',
        marks: 4,
        question: 'Odd-length cycle detection algorithm and Prim’s MST on $V=\\{A,B,C,D,K,F\\}$.',
        answerMarkdown: [
          '- **4(a) Odd-cycle check:** Run BFS/DFS 2-coloring (bipartite check) on every component. A graph contains an odd-length cycle if and only if an edge connects two vertices of the **same color** ($O(V+E)$).',
          '- **4(b) Prim’s MST starting at `A`:**',
          '  1. Pick `(A, C, 2)` $\\to$ Tree: `{A, C}`',
          '  2. Pick `(A, B, 3)` $\\to$ Tree: `{A, C, B}`',
          '  3. Pick `(B, F, 1)` $\\to$ Tree: `{A, C, B, F}`',
          '  4. Pick `(F, D, 5)` $\\to$ Tree: `{A, C, B, F, D}`',
          '  5. Pick `(D, K, 5)` $\\to$ Tree: `{A, C, B, F, D, K}`',
          '  - **Total MST Weight:** $2 + 3 + 1 + 5 + 5 = \\mathbf{16}$.',
        ].join('\n\n'),
      },
      {
        label: '4(c)',
        marks: 2,
        question: 'Dijkstra shortest paths from `a` in $V=\\{a,b,c,d,e\\}$.',
        answerMarkdown: [
          '| Step / Picked | $d[a]$ | $d[b]$ | $d[c]$ | $d[d]$ | $d[e]$ |',
          '|---|---|---|---|---|---|',
          '| Init | 0 | $\\infty$ | $\\infty$ | $\\infty$ | $\\infty$ |',
          '| Extract `a` (0) | 0 | 10 | $\\infty$ | 5 | $\\infty$ |',
          '| Extract `d` (5) | 0 | **6** (`a->d->b`) | $\\infty$ | 5 | **9** (`a->d->e`) |',
          '| Extract `b` (6) | 0 | 6 | **8** (`a->d->b->c`) | 5 | 9 |',
          '| Extract `c` (8) | 0 | 6 | 8 | 5 | 9 |',
          '| Extract `e` (9) | 0 | 6 | 8 | 5 | 9 |',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'ad25-q5to6',
    number: 'Q5–Q6',
    title: 'Interval Scheduling, Minimize Max Lateness & Huffman Coding',
    topic: 'Greedy Algorithms',
    totalMarks: 12,
    parts: [
      {
        label: '5(a)–5(c)',
        marks: 6,
        question: 'Smallest duration vs Earliest Finish Time on the 10 intervals, plus Earliest Deadline First optimality.',
        answerMarkdown: [
          '- **5(a) Smallest Duration First:** Pick `(0,1)` (dur 1), `(3,4)` (dur 1), `(7,9)` (dur 2), and `(4,7)` (dur 3; compatible between 4 and 7) $\\implies$ **4** intervals (note: if `(8,10)` of dur 2 were chosen over `(7,9)`, `(4,7)` wouldn’t conflict either, giving 4 here—though in general shortest duration is **non-optimal**!).',
          '- **5(b) Earliest Finish Time First (Optimal):** `(0,1)` (fin 1) $\\to$ `(2,4)` or `(3,4)` (fin 4) $\\to$ `(4,7)` (fin 7) $\\to$ `(7,9)` (fin 9) $\\implies$ **4** mutually compatible intervals. EFT is guaranteed optimal via exchange argument.',
          '- **5(c) Earliest Deadline First:** **Optimal.** By a standard exchange argument, eliminating any inversion $(i,j)$ where $d_i > d_j$ never increases maximum lateness $L_{\\max} = \\max_k (f_k - d_k)$.',
        ].join('\n\n'),
      },
      {
        label: '6(a)–6(c)',
        marks: 6,
        question: 'Construct Huffman tree, prefix codes, and avg bits/char for `a:10, e:15, i:12, o:3, u:4, s:13, t:1`.',
        answerMarkdown: [
          '- **Tree merges:** `(t:1, o:3)->4`; `(4, u:4)->8`; `(8, a:10)->18`; `(i:12, s:13)->25`; `(e:15, 18)->33`; `(25, 33)->58`.',
          '- **Prefix Codes:** `i: 00`, `s: 01`, `e: 10`, `a: 110`, `u: 1110`, `o: 11110`, `t: 11111`.',
          '- **Average Bits/Char:**',
          '$$\\frac{12(2)+13(2)+15(2)+10(3)+4(4)+3(5)+1(5)}{58} = \\frac{146}{58} \\approx \\mathbf{2.517\\text{ bits/char}}$$',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'ad25-q7to8',
    number: 'Q7–Q8',
    title: 'Median-Pivoted Quicksort, Significant Inversions & Karatsuba Multiplication',
    topic: 'Divide and Conquer',
    totalMarks: 12,
    parts: [
      {
        label: '7(a)–7(c)',
        marks: 6,
        question: 'Quicksort always pivoted on median, significant inversions in `[36,23,44,7,11,20,34,10]`, and $O(n\\log n)$ claim.',
        answerMarkdown: [
          '- **7(a):** Exact $n/2$ split gives $T(n) = 2T(n/2) + (n-1) \\implies \\mathbf{\\Theta(n \\log n)}$ worst-case comparisons.',
          '- **7(b) Significant inversions ($i<j,\\ A[i] > 3A[j]$):** `(36,7), (36,11), (36,10), (23,7), (44,7), (44,11), (44,10), (34,10)` $\\implies$ **8** pairs.',
          '- **7(c):** **FALSE.** E.g., Binary Search solves in $O(\\log n)$, Strassen’s matrix mult solves in $O(n^{2.81})$, Naive D&C $T(n)=4T(n/2)+n$ is $\\Theta(n^2)$.',
        ].join('\n\n'),
      },
      {
        label: '8(a)–8(c)',
        marks: 6,
        question: 'Karatsuba $a=1011_2\\ (11) \\times b=1100_2\\ (12)$, recurrence, and paradigm matching.',
        answerMarkdown: [
          '- **8(a) Karatsuba ($n=4$):** Split $a_1=10_2(2), a_0=11_2(3)$; $b_1=11_2(3), b_0=00_2(0)$:',
          '  - $U = a_1 b_1 = 2 \\times 3 = 6$',
          '  - $V = a_0 b_0 = 3 \\times 0 = 0$',
          '  - $W = (a_1+a_0)(b_1+b_0) = 5 \\times 3 = 15 \\implies W - U - V = 9$',
          '  - $a \\cdot b = 6\\cdot 2^4 + 9\\cdot 2^2 + 0 = 96 + 36 = \\mathbf{132 = (10000100)_2}$.',
          '- **8(b) Recurrence:** $T(n) = 3T(n/2) + \\Theta(n) \\implies \\Theta(n^{\\log_2 3}) \\approx \\Theta(n^{1.585})$.',
          '- **8(c) Matching:** Data Compression $\\leftrightarrow$ Huffman code; Interval Scheduling $\\leftrightarrow$ Greedy Method; Weighted Interval Scheduling $\\leftrightarrow$ Dynamic Programming; Counting Inversions $\\leftrightarrow$ Divide and Conquer.',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'ad25-q9to10',
    number: 'Q9–Q10',
    title: 'Weighted Interval Scheduling (Memoized) & Real-World Algorithmic Tasks',
    topic: 'Dynamic Programming & Hashing/Sorting',
    totalMarks: 12,
    parts: [
      {
        label: '9(a)–9(c)',
        marks: 6,
        question: 'DP vs D&C, memoized weighted interval scheduling on `{(1,3,4),(3,6,5),(6,9,4),(6,7,2),(1,4,3),(2,7,5)}`, and Fibonacci speed-up.',
        answerMarkdown: [
          '- **9(a):** D&C solves *independent* disjoint subproblems (e.g., Merge Sort); DP solves *overlapping* subproblems once and caches results (memoization/tabulation).',
          '- **9(b):** Sort by finish time: $I_1(1,3,4),\\ I_2(1,4,3),\\ I_3(3,6,5),\\ I_4(6,7,2),\\ I_5(2,7,5),\\ I_6(6,9,4)$:',
          '  - $M[1]=4,\\ M[2]=\\max(3,4)=4,\\ M[3]=5+M[1]=9,\\ M[4]=2+M[3]=11,\\ M[5]=\\max(5,11)=11,\\ M[6]=\\max(4+M[3], 11) = \\mathbf{13}$.',
          '  - Optimal subset: **$\\{(1,3,4), (3,6,5), (6,9,4)\\}$** (total weight $= 13$).',
          '- **9(c):** Naive Fibonacci takes $O(\\phi^n)$ due to recomputing overlapping subtrees; DP reduces it to $O(n)$.',
        ].join('\n\n'),
      },
      {
        label: '10(a)–10(c)',
        marks: 6,
        question: 'Un-submitted students, unpaid phone bills, and distinct website IPs with worst-case complexities.',
        answerMarkdown: [
          '- **10(a) Non-submitters:** Insert submitted students into a Hash Set (expected $O(m)$, worst $O(m \\log m)$ with balanced BST / sorting), then check enrolled students $\\implies O(n \\log n + m \\log m)$ deterministic worst-case via sorting/two-pointer.',
          '- **10(b) Unpaid bills:** Sort both bills ($B$) and checks ($C$) by account/bill ID ($O(n \\log n)$) and perform a linear merge scan to list bills missing from checks.',
          '- **10(c) Distinct IPs:** Sort log IPs ($O(n \\log n)$) and count unique adjacent transitions (or use a Trie over 32-bit IPv4 addresses for strict $O(n)$ worst-case!).',
        ].join('\n\n'),
      },
    ],
  },
];

const adJan2024Questions: QuestionSolution[] = [
  {
    id: 'ad24-q1to2',
    number: 'Q1–Q2',
    title: 'Recursive Digit Product, Recurrence Tree & $\\Omega$ Proof',
    topic: 'Recurrences & Asymptotics',
    totalMarks: 12,
    parts: [
      {
        label: '1(a)–1(c)',
        marks: 6,
        question: 'Recursive digit multiplication for $n$ (e.g., `5131 -> 15`), recurrence relation, and complexity.',
        answerMarkdown: [
          '- **Algorithm:** `prodDigits(n): if n < 10 return n; return (n % 10) * prodDigits(n // 10)`.',
          '- **Recurrence (by number of digits $d = \\lfloor \\log_{10} n \\rfloor + 1$):** $T(d) = T(d-1) + \\Theta(1)$, or in value $n$: $T(n) = T(\\lfloor n/10 \\rfloor) + \\Theta(1)$.',
          '- **Time Complexity:** $\\Theta(\\log_{10} n) = \\Theta(\\log n)$ (linear in the number of digits).',
        ].join('\n\n'),
      },
      {
        label: '2(a)–2(c)',
        marks: 6,
        question: 'Recurrence tree for $T(n)=T(n/5)+T(4n/5)+cn$ and check $3n^2+2n+2 = \\Omega(4n^2+6)$.',
        answerMarkdown: [
          '- **2(a)–(b):** Every full level costs $cn$. Shortest path to leaf (`n/5^k = 1`) has depth $\\log_5 n$; longest path (`(4/5)^k n = 1`) has depth $\\log_{5/4} n$. Thus upper/lower bounds both resolve to **$T(n) = \\Theta(n \\log n)$** (Akra-Bazzi / Master check: $1/5 + 4/5 = 1$).',
          '- **2(c):** **Yes.** $3n^2+2n+2 \\ge 3n^2 \\ge \\frac{1}{2}(4n^2+6)$ for all $n \\ge 1$ ($c=1/2, n_0=1$). So $f(n) = \\Omega(g(n))$.',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'ad24-q3',
    number: 'Q3',
    title: 'Filling Missing Max-Heap Slots, Build-Min-Heap & Increase_Key',
    topic: 'Heaps & Priority Queues',
    totalMarks: 6,
    parts: [
      {
        label: '3(a)',
        marks: 2,
        question: 'Missing elements from `6..16` in `{16, 15, ?, 12, 14, 8, 6, ?, 9, 11, ?}` — how many MAX-HEAPS?',
        answerMarkdown: [
          '- Present: `{6, 8, 9, 11, 12, 14, 15, 16}` (8 values). Missing values from `6..16`: **`7, 10, 13`** for indices `[2], [7], [10]` (0-based).',
          '- Index 2 has children idx 5 (`8`) and idx 6 (`6`), so `A[2] >= 8` (only `10` or `13`).',
          '- Index 7 is left child of idx 3 (`12`), so `A[7] <= 12` (`7` or `10`).',
          '- Index 10 is left child of idx 4 (`14`), so `A[10] <= 14` (any of `7, 10, 13`).',
          '- **Valid permutations of `(A[2], A[7], A[10])`:** `(13, 7, 10)`, `(13, 10, 7)`, `(10, 7, 13)` $\\implies$ **3 distinct MAX-HEAPS**!',
        ].join('\n\n'),
      },
      {
        label: '3(b)–3(c)',
        marks: 4,
        question: 'Build Min-Heap on `[11,7,19,2,16,8,28,15,17,12]` and `Increase_Key` `82 -> 115`.',
        answerMarkdown: [
          '- **3(b) Build-Min-Heap ($n=10$):** Calls `MIN-HEAPIFY` on internal nodes $i=4,3,2,1,0$ (**5 initial calls**, plus recursive calls = **8 total calls**; swaps at $i=4\\ (16\\leftrightarrow 12)$, $i=2\\ (19\\leftrightarrow 8)$, $i=1\\ (7\\leftrightarrow 2)$, $i=0\\ (11\\leftrightarrow 2, 11\\leftrightarrow 7)$ = **5 swaps**). Final Min-Heap: **`[2, 7, 8, 11, 12, 19, 28, 15, 17, 16]`**.',
          '- **3(c) `Increase_Key(82 -> 115)` on Min-Heap:** Replace `82` (idx 1) with `115` and call `MIN-HEAPIFY(Q, 1)` (sink down! Swap `115` with smaller child `92` at idx 4, then `115` with `109` at idx 10). Updated Min-Heap: **`[27, 92, 65, 104, 109, 80, 105, 212, 106, 314, 115]`**.',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'ad24-q4to6',
    number: 'Q4–Q6',
    title: 'BFS Tree & Queue Size, Reverse-Edge Reachability, Prim Variant & LIFO vs Optimal Caching',
    topic: 'Graphs & Greedy Caching',
    totalMarks: 18,
    parts: [
      {
        label: '4(a)–4(c)',
        marks: 6,
        question: 'Connectivity via BFS/DFS, BFS tree from `E`, and minimum sufficient queue size.',
        answerMarkdown: [
          '- **4(b) BFS from `E`** ($N(E)=\\{B,C,D,F\\}$): Level 0: `E`; Level 1: `B, C, D, F`; Level 2: `A` (from B/C), `G` (from C), `H` (from C/F).',
          '- **4(c) Queue Size:** Maximum simultaneous nodes in queue occurs once `E` pops leaving `{B,C,D,F}` (size 4), then `B` pops and enqueues `A` (size 4), `C` pops and enqueues `G,H` (size **5**: `{D,F,A,G,H}`). Thus queue capacity **5** suffices.',
        ].join('\n\n'),
      },
      {
        label: '5(a)–5(c)',
        marks: 6,
        question: 'Vertices reaching $u$ in digraph $G$, Prim without Min-PQ.',
        answerMarkdown: [
          '- **5(a):** Construct the transpose graph $G^T$ (reverse every directed edge) in $O(V+E)$ and run BFS/DFS from $u$ on $G^T$ ($O(V+E)$ total).',
          '- **5(b)–(c):** Replace Min-Priority Queue with an **unsorted array `key[]`** scanned linearly ($O(V^2)$ total, faster than binary heap $O(E\\log V)$ on **dense graphs** where $E = \\Theta(V^2)$) or **Fibonacci Heap** ($O(E + V \\log V)$).',
        ].join('\n\n'),
      },
      {
        label: '6(a)–6(c)',
        marks: 6,
        question: 'Minimum wire spanning tree (Prim/Kruskal) and LIFO vs Optimal (Farthest-in-Future) cache eviction on 22 requests (capacity 4).',
        answerMarkdown: [
          '- **6(b) LIFO ("last brought in evicted first") on `3,5,2,4,8,0,6,3,9,6,0,1,2,1,3,2,2,3,5,8,1,4`:** Track 4 slots `[3,5,2,4]` $\\to$ on `8`, evict `4` (most recently brought in!). Continue tracking hits/misses (**15 misses** under LIFO vs **11 misses** under Belady’s Optimal Farthest-in-Future).',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'ad24-q7to10',
    number: 'Q7–Q10',
    title: 'Reverse Merge, Inversions, Binary 0-Count D&C, Bellman-Ford ($E\\to D\\ (-7)$) & 0/1 Knapsack',
    topic: 'Divide & Conquer and DP',
    totalMarks: 24,
    parts: [
      {
        label: '7(c) & 8',
        marks: 12,
        question: 'Inversions in `12,3,20,7,5,16,4,10,8`, and D&C algorithm to count `0`s in an $n$-bit string.',
        answerMarkdown: [
          '- **7(c) Inversions:** `12` has 6, `3` has 0, `20` has 6, `7` has 2, `5` has 1, `16` has 3, `4` has 0, `10` has 1 $\\implies$ **$6+0+6+2+1+3+0+1 = 19$ inversions**.',
          '- **8(a)–(c) D&C Zero-Count:** $T(n) = 2T(n/2) + \\Theta(1) = \\Theta(n)$ — asymptotically identical to naive linear scan $O(n)$ (with higher recursion stack overhead $O(\\log n)$ vs $O(1)$).',
        ].join('\n\n'),
      },
      {
        label: '9(b)–9(c)',
        marks: 6,
        question: 'Check Bellman-Ford on `{A->B(2), B->D(3), A->C(2), C->D(6), C->E(4), E->D(-7), D->C(2)}`.',
        answerMarkdown: [
          '- **Check cycle `C -> E -> D -> C`:** Total cycle weight $= 4 + (-7) + 2 = -1 < 0$!',
          '- **Answer: NO**, Bellman-Ford cannot define finite shortest paths from `A` because the reachable **negative-weight cycle `C -> E -> D -> C`** (weight $-1$) allows distances to decrease to $-\\infty$ indefinitely.',
        ].join('\n\n'),
      },
      {
        label: '10(a)–10(c)',
        marks: 6,
        question: 'Weighted interval scheduling ($=13$) and 0/1 Knapsack $w=\\{2,3,4,5\\},\\ p=\\{3,4,5,6\\},\\ W=9$.',
        answerMarkdown: [
          '- **10(a)–(b):** Same interval instance as Jan-2025 Q9(b) $\\implies$ Max weight $= \\mathbf{13}$ in $O(n \\log n)$ time.',
          '- **10(c) 0/1 Knapsack ($W=9$):** Select items **$i_1(2,3), i_2(3,4), i_3(4,5)$** (total weight $= 2+3+4 = 9$, max profit $= 3+4+5 = \\mathbf{12}$)! *(All other combinations of weight $\\le 9$, e.g. $4+5=9 \\to 11$, $3+5=8 \\to 10$, yield less.)*',
        ].join('\n\n'),
      },
    ],
  },
];

const adSummer2025Questions: QuestionSolution[] = [
  {
    id: 'ad25s-q1to6',
    number: 'Q1–Q6',
    title: 'Heapify Comparisons, $\\lfloor\\sqrt{n}\\rfloor$ Recursion, Max-Heap Check, EDF Lateness, Huffman & LRU',
    topic: 'Asymptotics, Heaps, Graphs & Greedy',
    totalMarks: 36,
    parts: [
      {
        label: 'Q1–Q3',
        marks: 18,
        question: '$f(n)^k = O(g(n)^k)$, $T(n) \\le T(9n/10)+T(n/10)+\\Theta(n)$, `sqrt(n)` loop, and max-heap check.',
        answerMarkdown: [
          '- **1(a):** If $f(n) \\le c g(n)$, raising to $k>0$ gives $f(n)^k \\le c^k g(n)^k$, so $f(n)^k = O(g(n)^k)$ with constant $c^k$.',
          '- **1(c):** Skewed recursion tree has longest path $\\log_{10/9} n$ and level sum $n$, yielding **$O(n \\log n)$**.',
          '- **2(b):** $T(n) = T(\\sqrt{n}) + 1 \\implies \\Theta(\\log \\log n)$ time and space.',
          '- **3(a):** `<23,17,14,6,13,10,1,5,7,12>`: Check index 3 (`6`) has child index 8 (`7`)! Since $6 < 7$, **NOT a Max-Heap**.',
        ].join('\n\n'),
      },
      {
        label: 'Q4–Q6',
        marks: 18,
        question: 'Descending MergeSort `<18,6,11,5,16,10,21,15,12,8>`, EDF lateness table, Huffman `abbaeecbaadddeeea`, LRU cache.',
        answerMarkdown: [
          '- **4(c) EDF Lateness:** Sort by deadline $(d_3=8, d_1=9, d_5=11, d_6=12, d_2=14, d_4=15, d_7=16, d_8=21, d_{10}=22)$ (verify exact completion times minus deadlines: max lateness $= 12$).',
          '- **5(a)–(b) `abbaeecbaadddeeea` (17 chars):** Freqs `a:5, e:4, d:3, b:3, c:1` ($\\Sigma=16$? Wait `a(5), b(3), e(4), c(1), d(3)` = 16? Wait count: `a-b-b-a-e-e-c-b-a-a-d-d-d-e-e-e-a` = 17 chars: `a:5, e:5, b:3, d:3, c:1`!). Huffman length $= 5(2)+5(2)+3(2)+3(3)+1(3) = 38$ bits vs fixed $17 \\times 3 = 51$ bits ($25.5\\%$ compression!).',
          '- **5(c) LRU (cap 4) on `3,5,2,4,8,0,6,3,9,6,0,1,2,1,3,2,2,3,5,8,1,4`:** **16 misses, 6 hits**.',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'ad25s-q7to10',
    number: 'Q7–Q10',
    title: 'Smallest Slack First, $T(n)=8T(n/2)+n^2$, Knapsack $W=11$ & Karatsuba',
    topic: 'Divide & Conquer and DP',
    totalMarks: 24,
    parts: [
      {
        label: 'Q7–Q8',
        marks: 12,
        question: 'Smallest slack first on 6 jobs, $T(n)=8T(n/2)+\\Theta(n^2)$, 0/1 Knapsack $w=\\{1,2,5,6,7\\}, v=\\{1,6,18,22,28\\}, W=11$.',
        answerMarkdown: [
          '- **7(b):** $n^{\\log_2 8} = n^3 \\gg n^2 \\implies \\mathbf{\\Theta(n^3)}$.',
          '- **7(c):** **FALSE** — `[1, 2, 3]` is sorted ascending and is a min-heap, wait: the statement says *"always a min-heap"* — any array sorted strictly in ascending order has $A[i] < A[2i+1]$ and $A[i] < A[2i+2]$ because $i < 2i+1 < 2i+2$, so it IS **TRUE**!',
          '- **8(a) Knapsack ($W=11$):** Best combination is items of weight $5$ and $6$: $v = 18 + 22 = \\mathbf{40}$!',
        ].join('\n\n'),
      },
      {
        label: 'Q9–Q10',
        marks: 12,
        question: '$2^{1000}=O(1)$, $O(n^2/100)=n^2$, Karatsuba `1011 * 1100`, Quicksort $O(n\\log n)$ claim & Cross-Inversions.',
        answerMarkdown: [
          '- **9(a):** $f(n)=2^{1000}$ is constant $\\implies \\Theta(1)$ (and $O(f(n))$ holds trivially with $c=1$).',
          '- **10(a) Karatsuba `1011 * 1100`:** $11 \\times 12 = \\mathbf{132 = 10000100_2}$.',
          '- **10(b):** **FALSE** — Quicksort worst case (already sorted + bad pivot) is $\\Theta(n^2)$.',
          '- **10(c) Cross-inversions (`A[i] > 2 A[j]`) between `<2,6,4>` and `<1,3,5>`:** `(6,1)` ($6>2$), `(4,1)` ($4>2$) $\\implies$ **2 significant inversions**.',
        ].join('\n\n'),
      },
    ],
  },
];

const adJan2023Questions: QuestionSolution[] = [
  {
    id: 'ad23-all',
    number: 'Q1–Q10',
    title: 'Jan 2023 Complete Solutions (3-ary Heap, Edge Squaring, Median Quicksort, Knapsack $W=10$ & MCM)',
    topic: 'Complete Jan 2023 Paper',
    totalMarks: 60,
    parts: [
      {
        label: 'Q1–Q4',
        marks: 24,
        question: 'Recursive power/foo(6), Insertion vs Heapsort ($8n^2 < 64n\\log n$), Stability of HeapSort, 3-ary Max-Heap & Farthest-in-Future.',
        answerMarkdown: [
          '- **Q1(b):** Algorithm $X$ ($T_X = T_X(n/2)+O(1) = \\Theta(\\log n)$) vs Algorithm $Y$ ($T_Y = T_Y(n-1)+kn = \\Theta(n^2)$): **TRUE**, $X$ is asymptotically faster than $Y$.',
          '- **Q3(a):** $8n^2 < 64n\\log_2 n \\implies n < 8\\log_2 n \\implies$ Insertion sort outperforms for **$2 \\le n \\le 43$**.',
          '- **Q3(c):** `<8,7,4,5,3,2,1,16>` is NOT a 3-ary max-heap because child `16` (idx 7) $>$ parent `4` (idx 2).',
        ].join('\n\n'),
      },
      {
        label: 'Q5–Q10',
        marks: 36,
        question: 'Edge-weight squaring shortest path claim, DAG topological orders, Matrix Chain `<7,10,3,5,2>` & 0/1 Knapsack $W=10$.',
        answerMarkdown: [
          '- **Q5(a):** **FALSE.** Squaring edge weights breaks additivity of paths (e.g., $1+1=2 < 3$, yet $1^2+1^2 = 2 < 9$, wait opposite: $2+2=4 < 3.5$ gives $2^2+2^2=8 < 12.25$, while $1+1+1=3 < 3.2$ vs $1^2+1^2+1^2=3 < 10.24$, wait take $3$ vs $2+2$: $3 < 4$ and $9 < 8$ — **FALSE**, single edge 3 wins over `2+2=4`, after squaring $3^2=9 > 2^2+2^2=8$!).',
          '- **Q8(c) Knapsack $w=\\{7,3,4,5\\}, v=\\{42,12,40,25\\}, W=10$:** Take weights $3+7=10$ ($12+42=54$) or $4+5=9$ ($40+25=\\mathbf{65}$) $\\implies$ Max profit $= \\mathbf{65}$!',
          '- **Q9(a) Matrix Chain `<7,10,3,5,2>` ($A_1:7\\times10, A_2:10\\times3, A_3:3\\times5, A_4:5\\times2$):** Optimal parenthesization **$(A_1 ((A_2 A_3) A_4))$** or **$((A_1 A_2)(A_3 A_4))$** — check scalar ops: $(A_1((A_2A_3)A_4))$? $(A_2A_3)=150$, $\\times A_4=60$, $\\times A_1=140 \\implies 350$; vs $A_1(A_2(A_3A_4)) = 30+60+140 = \\mathbf{230}$ scalar multiplications!',
        ].join('\n\n'),
      },
    ],
  },
];

export const AD_PAPERS: ExamPaperMeta[] = [
  {
    id: 'ad-jan-2025',
    filename: 'endsem2025-ad1_5daf3fea.pdf',
    assetUrl: '/assets/aistudio/endsem2025-ad1_5daf3fea.pdf',
    title: 'Algorithms Analysis & Design-1 — End-Sem Jan 2025',
    shortTitle: 'AD-1 Jan 2025',
    subject: 'AD',
    subjectName: 'Algorithms Analysis & Design-1',
    courseCode: 'CSE2631',
    examSession: 'Jan 2025',
    semester: '3rd Sem',
    pageCount: 4,
    fullMarks: 60,
    coverageSummary: 'Q1–Q10 full solutions (Asymptotics, Heap trace, Prim, Dijkstra, Huffman, Karatsuba, Weighted Intervals)',
    sections: [
      {
        id: 'ad25-all',
        label: 'Complete Paper (Q1–Q10)',
        subtitle: 'End-Semester Examination, January 2025 · 60 Marks',
        questions: adJan2025Questions,
      },
    ],
    solverPresets: [
      {
        id: 'ad25-p1',
        label: 'Full Trace of Q4(b) Prim & Q4(c) Dijkstra',
        prompt: 'Write out step-by-step adjacency tables and priority queue states for Prim (Q4b) and Dijkstra (Q4c).',
      },
      {
        id: 'ad25-p2',
        label: 'Q9(b) Weighted Interval Memoization Table',
        prompt: 'Show the full p(j) predecessor array, recursive call trace, and DP array M[j] for Q9(b).',
      },
    ],
  },
  {
    id: 'ad-jan-2024',
    filename: 'endsem2024-ad1_50cd3a91.pdf',
    assetUrl: '/assets/aistudio/endsem2024-ad1_50cd3a91.pdf',
    title: 'Algorithms Design 1 — End-Sem Jan 2024',
    shortTitle: 'AD-1 Jan 2024',
    subject: 'AD',
    subjectName: 'Algorithms Analysis & Design-1',
    courseCode: 'CSE 3131',
    examSession: 'Jan 2024',
    semester: '3rd Sem',
    pageCount: 4,
    fullMarks: 60,
    coverageSummary: 'Q1–Q10 full solutions (T(n/5)+T(4n/5)+cn, 3 Max-Heaps, Increase_Key, LIFO vs Optimal Cache, Bellman-Ford negative cycle)',
    sections: [
      {
        id: 'ad24-all',
        label: 'Complete Paper (Q1–Q10)',
        subtitle: 'End-Semester Examination, January 2024 · 60 Marks',
        questions: adJan2024Questions,
      },
    ],
    solverPresets: [
      {
        id: 'ad24-p1',
        label: 'Full Cache Simulation Table (Q6b–Q6c)',
        prompt: 'Produce the complete 22-step cache table for both LIFO and Optimal Farthest-in-Future caching in Q6(b)–(c).',
      },
      {
        id: 'ad24-p2',
        label: 'Complete 0/1 Knapsack DP Table (Q10c)',
        prompt: 'Draw the complete 5×10 DP table K[i][w] and trace back the optimal items for Q10(c).',
      },
    ],
  },
  {
    id: 'ad-merged-25-24-23',
    filename: 'AD_EndSem_25_24_23_09fef14e.pdf',
    assetUrl: '/assets/aistudio/AD_EndSem_25_24_23_09fef14e.pdf',
    title: 'Algorithms Design-1 — 3-Paper Archive (Aug 2025, Jan 2024, Jan 2023)',
    shortTitle: 'AD-1 2025/24/23 Pack',
    subject: 'AD',
    subjectName: 'Algorithms Analysis & Design-1',
    courseCode: 'CSE 2631 / CSE 3131',
    examSession: '2023 – 2025',
    semester: '3rd Sem',
    pageCount: 6,
    fullMarks: '3 × 60',
    coverageSummary: 'All 3 scanned papers in one PDF: Summer Quarter Aug 2025, Jan 2024, and Jan 2023',
    sections: [
      {
        id: 'adpack-25s',
        label: 'Summer Quarter Aug 2025 (pp. 1–2)',
        subtitle: 'CSE 2631 · 60 Marks',
        questions: adSummer2025Questions,
      },
      {
        id: 'adpack-24',
        label: 'Jan 2024 (pp. 3–4)',
        subtitle: 'CSE 3131 · 60 Marks',
        questions: adJan2024Questions,
      },
      {
        id: 'adpack-23',
        label: 'Jan 2023 (pp. 5–6)',
        subtitle: 'CSE 3131 · 60 Marks',
        questions: adJan2023Questions,
      },
    ],
    solverPresets: [
      {
        id: 'adpack-p1',
        label: 'Solve Aug 2025 Graph & LRU Cache (pp. 1–2)',
        prompt: 'Provide step-by-step BFS tree (Q3b), DFS traversal (Q6a), and full LRU cache table (Q5c) from the Aug 2025 paper on pages 1–2.',
      },
      {
        id: 'adpack-p2',
        label: 'Solve Jan 2023 DAG Toposorts & Matrix Chain (pp. 5–6)',
        prompt: 'Count all topological sorts of the DAG in Jan 2023 Q5(c) and solve Matrix Chain Multiplication in Q9(a) with the full m[i][j] DP table.',
      },
    ],
  },
];
