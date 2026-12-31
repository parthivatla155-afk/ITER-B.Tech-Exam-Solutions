import { SvgFrame, WireLabel } from './dldPrimitives';

/* ====================== AD-1 DIAGRAMS ====================== */

/** ad25-q6:6(a) — Huffman Tree (total 58) */
export function Ad25Q6aHuffmanTree() {
  const nodes = [
    { id: 'r', x: 250, y: 30, label: '58', sub: 'Root', fill: '#eff6ff', stroke: '#1e3a8a' },
    { id: 'n4', x: 115, y: 92, label: '25', sub: 'N4', fill: '#f8fafc', stroke: '#334155' },
    { id: 'n5', x: 375, y: 92, label: '33', sub: 'N5', fill: '#f8fafc', stroke: '#334155' },
    { id: 'i', x: 65, y: 158, label: 'i : 12', sub: '00', leaf: true },
    { id: 's', x: 165, y: 158, label: 's : 13', sub: '01', leaf: true },
    { id: 'e', x: 295, y: 158, label: 'e : 15', sub: '10', leaf: true },
    { id: 'n3', x: 435, y: 158, label: '18', sub: 'N3', fill: '#f8fafc', stroke: '#334155' },
    { id: 'a', x: 365, y: 222, label: 'a : 10', sub: '110', leaf: true },
    { id: 'n2', x: 488, y: 222, label: '8', sub: 'N2', fill: '#f8fafc', stroke: '#334155' },
    { id: 'u', x: 430, y: 282, label: 'u : 4', sub: '1110', leaf: true },
    { id: 'n1', x: 530, y: 282, label: '4', sub: 'N1', fill: '#f8fafc', stroke: '#334155' },
    { id: 'o', x: 492, y: 336, label: 'o : 3', sub: '11110', leaf: true },
    { id: 't', x: 564, y: 336, label: 't : 1', sub: '11111', leaf: true },
  ];
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const edges: Array<[string, string, string]> = [
    ['r', 'n4', '0'], ['r', 'n5', '1'],
    ['n4', 'i', '0'], ['n4', 's', '1'],
    ['n5', 'e', '0'], ['n5', 'n3', '1'],
    ['n3', 'a', '0'], ['n3', 'n2', '1'],
    ['n2', 'u', '0'], ['n2', 'n1', '1'],
    ['n1', 'o', '0'], ['n1', 't', '1'],
  ];

  return (
    <SvgFrame
      title="Huffman Coding Tree (Total Frequency = 58)"
      caption="Left edges = 0, right edges = 1. Leaf badges show prefix-free binary codes."
      width={610}
      height={366}
    >
      {edges.map(([a, b, bit]) => {
        const na = byId[a];
        const nb = byId[b];
        const mx = (na.x + nb.x) / 2 + (bit === '0' ? -10 : 10);
        const my = (na.y + nb.y) / 2 - 2;
        return (
          <g key={`${a}-${b}`}>
            <line x1={na.x} y1={na.y} x2={nb.x} y2={nb.y} stroke="#475569" strokeWidth="1.5" />
            <WireLabel x={mx} y={my} text={bit} size={10} color={bit === '0' ? '#1d4ed8' : '#dc2626'} />
          </g>
        );
      })}
      {nodes.map((n) =>
        n.leaf ? (
          <g key={n.id}>
            <rect x={n.x - 28} y={n.y - 16} width={56} height={32} rx={5} fill="#f0fdf4" stroke="#166534" strokeWidth="1.5" />
            <WireLabel x={n.x} y={n.y - 1} text={n.label} size={10} color="#166534" />
            <WireLabel x={n.x} y={n.y + 11} text={n.sub} size={8.5} color="#475569" />
          </g>
        ) : (
          <g key={n.id}>
            <circle cx={n.x} cy={n.y} r={19} fill={n.fill} stroke={n.stroke} strokeWidth="1.6" />
            <WireLabel x={n.x} y={n.y + 1} text={n.label} size={10.5} color="#0f172a" />
            <WireLabel x={n.x} y={n.y + 12} text={n.sub} size={7.5} color="#64748b" />
          </g>
        ),
      )}
    </SvgFrame>
  );
}

/** ad25s-q3:3(b) — BFS Tree starting at vertex 1 */
export function Ad25sQ3bBfsTree() {
  const nodes = [
    { id: '1', x: 250, y: 34, lv: 0 },
    { id: '2', x: 95, y: 100, lv: 1 },
    { id: '3', x: 195, y: 100, lv: 1 },
    { id: '4', x: 305, y: 100, lv: 1 },
    { id: '5', x: 405, y: 100, lv: 1 },
    { id: '6', x: 145, y: 168, lv: 2 },
    { id: '7', x: 355, y: 168, lv: 2 },
    { id: '8', x: 250, y: 234, lv: 3 },
  ];
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const treeEdges: Array<[string, string]> = [
    ['1', '2'], ['1', '3'], ['1', '4'], ['1', '5'],
    ['2', '6'], ['4', '7'], ['6', '8'],
  ];
  const nonTreeEdges: Array<[string, string]> = [
    ['3', '6'], ['5', '7'], ['7', '8'],
  ];
  const colors = ['#1e3a8a', '#1d4ed8', '#059669', '#7c3aed'];

  return (
    <SvgFrame
      title="BFS Tree Starting from Vertex 1 (Levels 0–3)"
      caption="Solid blue lines = BFS tree edges; dashed gray lines = non-tree edges in the original graph."
      width={500}
      height={268}
    >
      {[0, 1, 2, 3].map((lv) => (
        <g key={lv}>
          <line x1={58} y1={34 + lv * 66} x2={470} y2={34 + lv * 66} stroke="#f1f5f9" strokeWidth="1" />
          <WireLabel x={28} y={38 + lv * 66} text={`L${lv}`} size={10} color="#64748b" />
        </g>
      ))}
      {nonTreeEdges.map(([a, b]) => (
        <line
          key={`nt-${a}-${b}`}
          x1={byId[a].x}
          y1={byId[a].y}
          x2={byId[b].x}
          y2={byId[b].y}
          stroke="#94a3b8"
          strokeWidth="1.2"
          strokeDasharray="4 3"
        />
      ))}
      {treeEdges.map(([a, b]) => (
        <line
          key={`t-${a}-${b}`}
          x1={byId[a].x}
          y1={byId[a].y}
          x2={byId[b].x}
          y2={byId[b].y}
          stroke="#1d4ed8"
          strokeWidth="2"
        />
      ))}
      {nodes.map((n) => (
        <g key={n.id}>
          <circle cx={n.x} cy={n.y} r={17} fill="#ffffff" stroke={colors[n.lv]} strokeWidth="2" />
          <WireLabel x={n.x} y={n.y + 4} text={n.id} size={11.5} color={colors[n.lv]} />
        </g>
      ))}
    </SvgFrame>
  );
}

/** ad24-q2:2(a) — Recursion tree T(n) = T(n/5) + T(4n/5) + cn */
export function Ad24Q2aRecursionTree() {
  return (
    <SvgFrame
      title="Recursion Tree — T(n) = T(n/5) + T(4n/5) + cn"
      caption="Each full level sums to cn. Left branch ends at log5(n); right branch ends at log5/4(n)."
      width={540}
      height={215}
    >
      {/* Edges */}
      <line x1={230} y1={36} x2={125} y2={92} stroke="#475569" strokeWidth="1.4" />
      <line x1={230} y1={36} x2={335} y2={92} stroke="#475569" strokeWidth="1.4" />
      <line x1={125} y1={92} x2={68} y2={152} stroke="#475569" strokeWidth="1.3" />
      <line x1={125} y1={92} x2={182} y2={152} stroke="#475569" strokeWidth="1.3" />
      <line x1={335} y1={92} x2={278} y2={152} stroke="#475569" strokeWidth="1.3" />
      <line x1={335} y1={92} x2={392} y2={152} stroke="#475569" strokeWidth="1.3" />

      {/* Dashed continuation */}
      <line x1={68} y1={168} x2={52} y2={196} stroke="#94a3b8" strokeDasharray="3 3" />
      <line x1={392} y1={168} x2={412} y2={196} stroke="#94a3b8" strokeDasharray="3 3" />

      {[
        { x: 230, y: 36, t: 'cn', w: 54 },
        { x: 125, y: 92, t: 'cn/5', w: 58 },
        { x: 335, y: 92, t: '4cn/5', w: 62 },
        { x: 68, y: 152, t: 'cn/25', w: 62 },
        { x: 182, y: 152, t: '4cn/25', w: 66 },
        { x: 278, y: 152, t: '4cn/25', w: 66 },
        { x: 392, y: 152, t: '16cn/25', w: 72 },
      ].map((n) => (
        <g key={`${n.x}-${n.y}`}>
          <rect x={n.x - n.w / 2} y={n.y - 14} width={n.w} height={28} rx={14} fill="#eff6ff" stroke="#1e3a8a" strokeWidth="1.5" />
          <WireLabel x={n.x} y={n.y + 4} text={n.t} size={10} color="#1e3a8a" />
        </g>
      ))}

      {/* Level sums */}
      {[36, 92, 152].map((y, i) => (
        <g key={y}>
          <line x1={432} y1={y} x2={456} y2={y} stroke="#059669" strokeWidth="1.3" markerEnd="url(#diag-arrow-green)" />
          <WireLabel x={464} y={y + 4} text={`L${i}: = cn`} anchor="start" size={10.5} color="#059669" />
        </g>
      ))}
      <WireLabel x={52} y={208} text="depth log5(n)" size={9} color="#64748b" />
      <WireLabel x={402} y={208} text="depth log5/4(n)" size={9} color="#64748b" />
    </SvgFrame>
  );
}

/* ====================== PROBABILITY TREE ====================== */

/** ps19-q1:1(a) — 3-stage Probability Tree (R / B) */
export function Ps19Q1aBallTree() {
  const outcomes = ['RRR', 'RRB', 'RBR', 'RBB', 'BRR', 'BRB', 'BBR', 'BBB'];
  return (
    <SvgFrame
      title="3-Stage Probability Tree Diagram (Red / Black Draws)"
      caption="8 equally colored outcomes across 3 draws: S = {RRR, RRB, RBR, RBB, BRR, BRB, BBR, BBB}."
      width={500}
      height={272}
    >
      <circle cx={42} cy={136} r={14} fill="#f8fafc" stroke="#334155" strokeWidth="1.5" />
      <WireLabel x={42} y={140} text="Start" size={8} color="#334155" />

      {/* Stage 1 */}
      {[0, 1].map((s1) => {
        const y1 = s1 === 0 ? 74 : 198;
        const c1 = s1 === 0 ? '#dc2626' : '#0f172a';
        return (
          <g key={s1}>
            <line x1={56} y1={136} x2={140} y2={y1} stroke={c1} strokeWidth="1.4" />
            <circle cx={148} cy={y1} r={11} fill="#fff" stroke={c1} strokeWidth="1.6" />
            <WireLabel x={148} y={y1 + 4} text={s1 === 0 ? 'R' : 'B'} size={10} color={c1} />

            {[0, 1].map((s2) => {
              const y2 = y1 + (s2 === 0 ? -34 : 34);
              const c2 = s2 === 0 ? '#dc2626' : '#0f172a';
              return (
                <g key={s2}>
                  <line x1={159} y1={y1} x2={252} y2={y2} stroke={c2} strokeWidth="1.3" />
                  <circle cx={260} cy={y2} r={10} fill="#fff" stroke={c2} strokeWidth="1.5" />
                  <WireLabel x={260} y={y2 + 3.5} text={s2 === 0 ? 'R' : 'B'} size={9.5} color={c2} />

                  {[0, 1].map((s3) => {
                    const idx = s1 * 4 + s2 * 2 + s3;
                    const y3 = 24 + idx * 32;
                    const c3 = s3 === 0 ? '#dc2626' : '#0f172a';
                    return (
                      <g key={s3}>
                        <line x1={270} y1={y2} x2={364} y2={y3} stroke={c3} strokeWidth="1.2" />
                        <circle cx={372} cy={y3} r={9} fill="#fff" stroke={c3} strokeWidth="1.4" />
                        <WireLabel x={372} y={y3 + 3.5} text={s3 === 0 ? 'R' : 'B'} size={9} color={c3} />
                        <line x1={381} y1={y3} x2={412} y2={y3} stroke="#94a3b8" strokeWidth="1" strokeDasharray="2 2" />
                        <rect x={414} y={y3 - 10} width={52} height={20} rx={4} fill="#eff6ff" stroke="#bfdbfe" />
                        <WireLabel x={440} y={y3 + 3.5} text={outcomes[idx]} size={9.5} color="#1e3a8a" />
                      </g>
                    );
                  })}
                </g>
              );
            })}
          </g>
        );
      })}
    </SvgFrame>
  );
}

/* ====================== MICROECONOMICS PLOTS ====================== */

/** im-q1:1(a) — Concave PPF for Cloth vs Rice */
export function ImQ1aPpf() {
  const ox = 72;
  const oy = 228;
  const sx = 24; // 0..15 -> 360px
  const sy = 0.095; // 0..2000 -> 190px
  const pts = [
    { name: 'A', r: 0, c: 2000 },
    { name: 'B', r: 5, c: 1600 },
    { name: 'C', r: 9, c: 1200 },
    { name: 'D', r: 12, c: 800 },
    { name: 'E', r: 14, c: 400 },
    { name: 'F', r: 15, c: 0 },
  ];
  const poly = pts.map((p) => `${ox + p.r * sx},${oy - p.c * sy}`).join(' ');

  return (
    <SvgFrame
      title="Production Possibilities Frontier (Cloth vs. Rice)"
      caption="Bowed-out (concave) PPF illustrates increasing opportunity cost of Rice in terms of Cloth."
      width={500}
      height={270}
    >
      {/* Grid */}
      {[400, 800, 1200, 1600, 2000].map((v) => (
        <g key={v}>
          <line x1={ox} y1={oy - v * sy} x2={450} y2={oy - v * sy} stroke="#f1f5f9" />
          <WireLabel x={ox - 8} y={oy - v * sy + 3} text={String(v)} anchor="end" size={9} color="#64748b" />
        </g>
      ))}
      {[5, 10, 15].map((v) => (
        <g key={v}>
          <line x1={ox + v * sx} y1={oy} x2={ox + v * sx} y2={26} stroke="#f1f5f9" />
          <WireLabel x={ox + v * sx} y={oy + 15} text={String(v)} size={9} color="#64748b" />
        </g>
      ))}
      {/* Axes */}
      <line x1={ox} y1={oy} x2={460} y2={oy} stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#diag-arrow)" />
      <line x1={ox} y1={oy} x2={ox} y2={20} stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#diag-arrow)" />
      <WireLabel x={266} y={258} text="Rice (Metric Tons)" size={10.5} color="#0f172a" />
      <WireLabel x={18} y={28} text="Cloth (m)" anchor="start" size={10} color="#0f172a" />

      {/* Shaded feasible region */}
      <polygon points={`${ox},${oy} ${poly}`} fill="#eff6ff" opacity="0.65" />
      <polyline points={poly} fill="none" stroke="#1d4ed8" strokeWidth="2.4" />

      {pts.map((p) => {
        const px = ox + p.r * sx;
        const py = oy - p.c * sy;
        return (
          <g key={p.name}>
            <circle cx={px} cy={py} r={4} fill="#1d4ed8" stroke="#fff" strokeWidth="1.4" />
            <WireLabel x={px + 10} y={py - 6} text={`${p.name}(${p.r},${p.c})`} anchor="start" size={8.5} color="#1e3a8a" />
          </g>
        );
      })}
    </SvgFrame>
  );
}

/** im-q1:1(c) — Mad Cow Disease PPF Inward Pivot */
export function ImQ1cPpfPivot() {
  return (
    <SvgFrame
      title="PPF Pivot — Mad Cow Disease (Milk vs. Egg)"
      caption="Milk capacity falls (intercept pivots inward); Egg capacity stays unchanged."
      width={460}
      height={240}
    >
      <line x1={68} y1={202} x2={420} y2={202} stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#diag-arrow)" />
      <line x1={68} y1={202} x2={68} y2={24} stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#diag-arrow)" />
      <WireLabel x={250} y={226} text="Eggs (unchanged capacity)" size={10.5} color="#0f172a" />
      <WireLabel x={60} y={22} text="Milk" anchor="end" size={10.5} color="#0f172a" />

      {/* Original PPF1 */}
      <path d="M 68 44 Q 260 66 362 202" fill="none" stroke="#1d4ed8" strokeWidth="2.3" />
      <WireLabel x={256} y={78} text="PPF1 (Before)" anchor="start" size={10} color="#1d4ed8" />

      {/* Pivoted PPF2 */}
      <path d="M 68 106 Q 230 120 362 202" fill="none" stroke="#dc2626" strokeWidth="2.3" strokeDasharray="6 3" />
      <WireLabel x={198} y={156} text="PPF2 (After)" anchor="start" size={10} color="#dc2626" />

      {/* Downward arrow on Y-axis */}
      <line x1={52} y1={52} x2={52} y2={98} stroke="#dc2626" strokeWidth="2" markerEnd="url(#diag-arrow-red)" />
      <WireLabel x={46} y={78} text="pivot" anchor="end" size={9} color="#dc2626" />
      <circle cx={362} cy={202} r={4} fill="#059669" />
      <WireLabel x={362} y={190} text="fixed" size={9} color="#059669" />
    </SvgFrame>
  );
}

/** im-q2:2(b) — Why Indifference Curves Cannot Cross */
export function ImQ2bCrossingIc() {
  return (
    <SvgFrame
      title="Proof by Contradiction: Indifference Curves Cannot Cross"
      caption="A~B on IC1 and A~C on IC2 imply B~C, contradicting monotonicity (C strictly dominates B)."
      width={460}
      height={240}
    >
      <line x1={68} y1={202} x2={420} y2={202} stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#diag-arrow)" />
      <line x1={68} y1={202} x2={68} y2={24} stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#diag-arrow)" />
      <WireLabel x={250} y={226} text="Good X" size={10.5} color="#0f172a" />
      <WireLabel x={58} y={26} text="Good Y" anchor="end" size={10.5} color="#0f172a" />

      {/* IC1 (flatter) */}
      <path d="M 102 68 Q 186 130 370 144" fill="none" stroke="#1d4ed8" strokeWidth="2.2" />
      <WireLabel x={378} y={148} text="IC1" anchor="start" size={10} color="#1d4ed8" />

      {/* IC2 (steeper) */}
      <path d="M 126 36 Q 190 120 356 184" fill="none" stroke="#dc2626" strokeWidth="2.2" />
      <WireLabel x={364} y={188} text="IC2" anchor="start" size={10} color="#dc2626" />

      {/* Intersection A, plus B on IC2 and C on IC1 at same X */}
      <circle cx={194} cy={112} r={4.5} fill="#0f172a" />
      <WireLabel x={208} y={104} text="A" color="#0f172a" size={11} />

      <circle cx={302} cy={138} r={4.5} fill="#1d4ed8" />
      <WireLabel x={316} y={132} text="C (more Y)" anchor="start" color="#1d4ed8" size={9.5} />

      <circle cx={302} cy={166} r={4.5} fill="#dc2626" />
      <WireLabel x={316} y={170} text="B (less Y)" anchor="start" color="#dc2626" size={9.5} />

      <line x1={302} y1={138} x2={302} y2={166} stroke="#64748b" strokeWidth="1.2" strokeDasharray="3 2" />
    </SvgFrame>
  );
}

/** im-q7:7(a) — Blueland Shoes Supply & Demand Equilibrium */
export function ImQ7aMarketEq() {
  const ox = 72;
  const oy = 204;
  const sx = 0.085; // 0..4000 -> 340px
  const sy = 0.082; // 0..2000 -> 164px

  return (
    <SvgFrame
      title="Blueland Shoes Market — Supply & Demand Equilibrium"
      caption="Qd = 4000 − 2P intersects Qs = 2P at P* = Rs. 1,000 and Q* = 2,000 pairs."
      width={480}
      height={244}
    >
      <line x1={ox} y1={oy} x2={440} y2={oy} stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#diag-arrow)" />
      <line x1={ox} y1={oy} x2={ox} y2={20} stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#diag-arrow)" />
      <WireLabel x={256} y={232} text="Quantity (Q, pairs)" size={10.5} />
      <WireLabel x={16} y={26} text="Price (Rs.)" anchor="start" size={10} />

      {/* Demand: (0,2000) -> (4000,0) */}
      <line x1={ox} y1={oy - 2000 * sy} x2={ox + 4000 * sx} y2={oy} stroke="#1d4ed8" strokeWidth="2.3" />
      <WireLabel x={ox + 3400 * sx} y={oy - 420 * sy} text="D" color="#1d4ed8" size={11.5} />

      {/* Supply: (0,0) -> (4000,2000) */}
      <line x1={ox} y1={oy} x2={ox + 4000 * sx} y2={oy - 2000 * sy} stroke="#059669" strokeWidth="2.3" />
      <WireLabel x={ox + 3550 * sx} y={oy - 1900 * sy} text="S" color="#059669" size={11.5} />

      {/* Dashed equilibrium guides */}
      <line x1={ox} y1={oy - 1000 * sy} x2={ox + 2000 * sx} y2={oy - 1000 * sy} stroke="#94a3b8" strokeDasharray="4 3" />
      <line x1={ox + 2000 * sx} y1={oy} x2={ox + 2000 * sx} y2={oy - 1000 * sy} stroke="#94a3b8" strokeDasharray="4 3" />

      <circle cx={ox + 2000 * sx} cy={oy - 1000 * sy} r={5} fill="#dc2626" stroke="#fff" strokeWidth="1.5" />
      <WireLabel x={ox + 2000 * sx} y={oy - 1000 * sy - 12} text="E (2000, 1000)" size={10} color="#dc2626" />

      <WireLabel x={ox - 8} y={oy - 2000 * sy + 4} text="2000" anchor="end" size={9} color="#64748b" />
      <WireLabel x={ox - 8} y={oy - 1000 * sy + 4} text="1000*" anchor="end" size={9.5} color="#dc2626" />
      <WireLabel x={ox + 2000 * sx} y={oy + 15} text="2000*" size={9.5} color="#dc2626" />
      <WireLabel x={ox + 4000 * sx} y={oy + 15} text="4000" size={9} color="#64748b" />
    </SvgFrame>
  );
}

/** im-q8:8(c) — Labour Market Surplus at Wage W = Rs. 500 */
export function ImQ8cLabourSurplus() {
  const ox = 72;
  const oy = 204;
  const sx = 0.17; // 0..2000 -> 340px
  const sy = 0.17; // 0..1000 -> 170px

  return (
    <SvgFrame
      title="Labour Market — Wage Floor & Unemployment Surplus at W = Rs. 500"
      caption="Equilibrium: W* = Rs. 400, L* = 1,200. At W = Rs. 500, SL = 1,500 > DL = 1,000 → Surplus = 500 workers."
      width={480}
      height={244}
    >
      <line x1={ox} y1={oy} x2={440} y2={oy} stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#diag-arrow)" />
      <line x1={ox} y1={oy} x2={ox} y2={20} stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#diag-arrow)" />
      <WireLabel x={256} y={232} text="Number of Labourers (L)" size={10.5} />
      <WireLabel x={16} y={26} text="Wage (Rs.)" anchor="start" size={10} />

      {/* DL = 2000 - 2W: (0,1000) -> (2000,0) */}
      <line x1={ox} y1={oy - 1000 * sy} x2={ox + 2000 * sx} y2={oy} stroke="#1d4ed8" strokeWidth="2.3" />
      <WireLabel x={ox + 1780 * sx} y={oy - 180 * sy} text="DL" color="#1d4ed8" size={10.5} />

      {/* SL = 3W: (0,0) -> (2000,667) */}
      <line x1={ox} y1={oy} x2={ox + 2000 * sx} y2={oy - 667 * sy} stroke="#059669" strokeWidth="2.3" />
      <WireLabel x={ox + 1900 * sx} y={oy - 700 * sy} text="SL" color="#059669" size={10.5} />

      {/* W = 500 wage line */}
      <line x1={ox} y1={oy - 500 * sy} x2={ox + 1750 * sx} y2={oy - 500 * sy} stroke="#dc2626" strokeWidth="1.6" strokeDasharray="5 3" />
      <line x1={ox + 1000 * sx} y1={oy - 500 * sy} x2={ox + 1500 * sx} y2={oy - 500 * sy} stroke="#dc2626" strokeWidth="3.2" />
      <WireLabel x={ox + 1250 * sx} y={oy - 500 * sy - 10} text="Surplus = 500" size={9.5} color="#dc2626" />

      {/* Vertical guides */}
      <line x1={ox + 1000 * sx} y1={oy - 500 * sy} x2={ox + 1000 * sx} y2={oy} stroke="#94a3b8" strokeDasharray="3 3" />
      <line x1={ox + 1500 * sx} y1={oy - 500 * sy} x2={ox + 1500 * sx} y2={oy} stroke="#94a3b8" strokeDasharray="3 3" />

      {/* Equilibrium dot */}
      <circle cx={ox + 1200 * sx} cy={oy - 400 * sy} r={4.5} fill="#0f172a" />
      <WireLabel x={ox + 1200 * sx} y={oy - 400 * sy + 18} text="E*(1200, 400)" size={9} color="#0f172a" />

      <WireLabel x={ox - 8} y={oy - 500 * sy + 3} text="500" anchor="end" size={9.5} color="#dc2626" />
      <WireLabel x={ox - 8} y={oy - 400 * sy + 3} text="400*" anchor="end" size={9} color="#475569" />
      <WireLabel x={ox + 1000 * sx} y={oy + 15} text="1000" size={9} color="#1d4ed8" />
      <WireLabel x={ox + 1500 * sx} y={oy + 15} text="1500" size={9} color="#059669" />
    </SvgFrame>
  );
}

/* ====================== IES SCHEMATICS ====================== */

function FlowBox({
  x,
  y,
  w,
  h,
  title,
  sub,
  fill = '#eff6ff',
  stroke = '#1e3a8a',
  color = '#1e3a8a',
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub?: string;
  fill?: string;
  stroke?: string;
  color?: string;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={6} fill={fill} stroke={stroke} strokeWidth="1.5" />
      <WireLabel x={x + w / 2} y={y + (sub ? h / 2 - 2 : h / 2 + 4)} text={title} size={9.5} color={color} />
      {sub && <WireLabel x={x + w / 2} y={y + h / 2 + 11} text={sub} size={8} color="#475569" weight={500} />}
    </g>
  );
}

/** ies-q2:2(c) — Ecosystem Structure */
export function IesQ2cEcosystem() {
  return (
    <SvgFrame title="Structure of an Ecosystem" width={540} height={210}>
      <FlowBox x={190} y={12} w={160} h={34} title="ECOSYSTEM" fill="#0f172a" stroke="#0f172a" color="#ffffff" />
      <line x1={270} y1={46} x2={270} y2={62} stroke="#334155" strokeWidth="1.5" />
      <line x1={120} y1={62} x2={420} y2={62} stroke="#334155" strokeWidth="1.5" />
      <line x1={120} y1={62} x2={120} y2={78} stroke="#334155" strokeWidth="1.5" markerEnd="url(#diag-arrow)" />
      <line x1={420} y1={62} x2={420} y2={78} stroke="#334155" strokeWidth="1.5" markerEnd="url(#diag-arrow)" />

      <FlowBox x={20} y={80} w={200} h={36} title="ABIOTIC COMPONENTS" sub="Climatic · Edaphic · Inorganic/Organic" fill="#fef3c7" stroke="#b45309" color="#92400e" />
      <FlowBox x={290} y={80} w={230} h={36} title="BIOTIC COMPONENTS" sub="Living organisms" fill="#dcfce7" stroke="#15803d" color="#166534" />

      <line x1={220} y1={98} x2={290} y2={98} stroke="#1d4ed8" strokeWidth="1.5" markerStart="url(#diag-arrow-blue)" markerEnd="url(#diag-arrow-blue)" />
      <WireLabel x={255} y={91} text="Nutrients" size={7.5} color="#1d4ed8" />

      <line x1={405} y1={116} x2={405} y2={136} stroke="#15803d" strokeWidth="1.4" />
      <line x1={290} y1={136} x2={505} y2={136} stroke="#15803d" strokeWidth="1.4" />
      <line x1={290} y1={136} x2={290} y2={150} stroke="#15803d" strokeWidth="1.4" markerEnd="url(#diag-arrow-green)" />
      <line x1={405} y1={136} x2={405} y2={150} stroke="#15803d" strokeWidth="1.4" markerEnd="url(#diag-arrow-green)" />
      <line x1={505} y1={136} x2={505} y2={150} stroke="#15803d" strokeWidth="1.4" markerEnd="url(#diag-arrow-green)" />

      <FlowBox x={236} y={152} w={108} h={42} title="Producers" sub="Autotrophs" fill="#f0fdf4" stroke="#16a34a" color="#166534" />
      <FlowBox x={352} y={152} w={102} h={42} title="Consumers" sub="Heterotrophs" fill="#eff6ff" stroke="#1d4ed8" color="#1e3a8a" />
      <FlowBox x={462} y={152} w={72} h={42} title="Decomp." sub="Saprotrophs" fill="#fef2f2" stroke="#dc2626" color="#991b1b" />
    </SvgFrame>
  );
}

/** ies-q3:3(a) — Carbon Cycle */
export function IesQ3aCarbonCycle() {
  return (
    <SvgFrame title="Global Carbon Cycle (Schematic)" width={520} height={220}>
      <FlowBox x={175} y={16} w={170} h={42} title="Atmospheric CO₂" sub="Major gaseous reservoir" fill="#eff6ff" stroke="#1d4ed8" color="#1e3a8a" />
      <FlowBox x={28} y={108} w={140} h={42} title="Green Plants" sub="Photosynthesis" fill="#dcfce7" stroke="#15803d" color="#166534" />
      <FlowBox x={352} y={108} w={140} h={42} title="Animals & Microbes" sub="Respiration & Decay" fill="#fef3c7" stroke="#b45309" color="#92400e" />
      <FlowBox x={175} y={164} w={170} h={42} title="Fossil Fuels & Oceans" sub="Long-term carbon sinks" fill="#f1f5f9" stroke="#334155" color="#0f172a" />

      <polyline points="175,38 98,38 98,108" fill="none" stroke="#15803d" strokeWidth="1.6" markerEnd="url(#diag-arrow-green)" />
      <WireLabel x={118} y={32} text="Photosynthesis" size={8.5} color="#15803d" />

      <line x1={168} y1={129} x2={352} y2={129} stroke="#334155" strokeWidth="1.5" markerEnd="url(#diag-arrow)" />
      <WireLabel x={260} y={122} text="Food Chain Transfer" size={8.5} color="#334155" />

      <polyline points="422,108 422,38 345,38" fill="none" stroke="#b45309" strokeWidth="1.6" markerEnd="url(#diag-arrow)" />
      <WireLabel x={400} y={32} text="Respiration" size={8.5} color="#92400e" />

      <polyline points="98,150 98,185 175,185" fill="none" stroke="#475569" strokeWidth="1.4" markerEnd="url(#diag-arrow)" />
      <WireLabel x={122} y={198} text="Burial / Fossilization" size={8} color="#475569" />

      <polyline points="345,185 450,185 450,150" fill="none" stroke="#dc2626" strokeWidth="1.4" markerStart="url(#diag-arrow-red)" />
      <line x1={260} y1={164} x2={260} y2={58} stroke="#dc2626" strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#diag-arrow-red)" />
      <WireLabel x={268} y={96} text="Combustion" anchor="start" size={8.5} color="#dc2626" />
    </SvgFrame>
  );
}

/** ies-q3:3(b) — Unidirectional Energy Flow (10% Rule) */
export function IesQ3bEnergyFlow() {
  return (
    <SvgFrame
      title="Unidirectional Energy Flow — Lindeman's 10% Law"
      caption="Energy enters from the Sun, drops ~90% as heat at each trophic level, and never recycles backward."
      width={560}
      height={165}
    >
      <FlowBox x={16} y={54} w={84} h={52} title="SUN" sub="Solar Energy" fill="#fef3c7" stroke="#d97706" color="#92400e" />
      <FlowBox x={126} y={54} w={92} h={52} title="Producers" sub="1,000 J" fill="#dcfce7" stroke="#15803d" color="#166534" />
      <FlowBox x={244} y={54} w={92} h={52} title="Primary Cons." sub="100 J" fill="#eff6ff" stroke="#1d4ed8" color="#1e3a8a" />
      <FlowBox x={362} y={54} w={92} h={52} title="Secondary" sub="10 J" fill="#f3e8ff" stroke="#7c3aed" color="#5b21b6" />
      <FlowBox x={476} y={54} w={72} h={52} title="Tertiary" sub="1 J" fill="#fef2f2" stroke="#dc2626" color="#991b1b" />

      {[100, 218, 336, 454].map((x, i) => (
        <g key={x}>
          <line x1={x} y1={80} x2={x + (i === 3 ? 22 : 26)} y2={80} stroke="#0f172a" strokeWidth="1.6" markerEnd="url(#diag-arrow)" />
          {i > 0 && <WireLabel x={x + 12} y={72} text="10%" size={8} color="#059669" />}
        </g>
      ))}
      {[172, 290, 408, 512].map((x) => (
        <g key={x}>
          <line x1={x} y1={54} x2={x} y2={24} stroke="#dc2626" strokeWidth="1.3" strokeDasharray="3 2" markerEnd="url(#diag-arrow-red)" />
          <WireLabel x={x} y={16} text="Heat (90%)" size={7.5} color="#dc2626" />
        </g>
      ))}
      <WireLabel x={280} y={140} text="One-way flow (never returns to Sun or previous trophic level)" size={9.5} color="#475569" />
    </SvgFrame>
  );
}

/** ies-q5:5(a) — Eutrophication Sequence */
export function IesQ5aEutrophication() {
  const steps = [
    { t: 'Nutrient Runoff', s: 'N & P from fertilizers' },
    { t: 'Algal Bloom', s: 'Rapid surface growth' },
    { t: 'Light Blocked', s: 'Submerged plants die' },
    { t: 'Decomposition', s: 'DO drops (hypoxia)' },
    { t: 'Fish Kill', s: 'Dead aquatic zone' },
  ];
  return (
    <SvgFrame title="Eutrophication Process & Aquatic Consequences" width={560} height={106}>
      {steps.map((st, i) => (
        <g key={st.t}>
          <FlowBox
            x={10 + i * 112}
            y={26}
            w={94}
            h={54}
            title={st.t}
            sub={st.s}
            fill={i === 4 ? '#fef2f2' : i === 1 ? '#dcfce7' : '#eff6ff'}
            stroke={i === 4 ? '#dc2626' : i === 1 ? '#15803d' : '#1d4ed8'}
            color={i === 4 ? '#991b1b' : i === 1 ? '#166534' : '#1e3a8a'}
          />
          {i < steps.length - 1 && (
            <line x1={104 + i * 112} y1={53} x2={122 + i * 112} y2={53} stroke="#334155" strokeWidth="1.5" markerEnd="url(#diag-arrow)" />
          )}
        </g>
      ))}
    </SvgFrame>
  );
}

/** ies-q5:5(c) — Sewage Treatment Plant Flow Sheet */
export function IesQ5cStpFlow() {
  const stages = [
    { t: 'Preliminary', s: 'Screens + Grit' },
    { t: 'Primary', s: 'Sedimentation' },
    { t: 'Secondary', s: 'Activated Sludge' },
    { t: 'Tertiary', s: 'Filter + Chlorinate' },
    { t: 'Safe Effluent', s: 'Discharge / Reuse' },
  ];
  return (
    <SvgFrame title="Sewage Treatment Plant (STP) Flow Sheet" width={560} height={138}>
      {stages.map((st, i) => (
        <g key={st.t}>
          <FlowBox
            x={10 + i * 112}
            y={22}
            w={94}
            h={52}
            title={st.t}
            sub={st.s}
            fill={i === 4 ? '#dcfce7' : '#eff6ff'}
            stroke={i === 4 ? '#15803d' : '#1e3a8a'}
            color={i === 4 ? '#166534' : '#1e3a8a'}
          />
          {i < stages.length - 1 && (
            <line x1={104 + i * 112} y1={48} x2={122 + i * 112} y2={48} stroke="#334155" strokeWidth="1.5" markerEnd="url(#diag-arrow)" />
          )}
        </g>
      ))}
      <line x1={169} y1={74} x2={169} y2={98} stroke="#b45309" strokeWidth="1.4" markerEnd="url(#diag-arrow)" />
      <line x1={281} y1={74} x2={281} y2={98} stroke="#b45309" strokeWidth="1.4" markerEnd="url(#diag-arrow)" />
      <FlowBox x={132} y={100} w={186} h={28} title="Sludge Digestion → Biogas" fill="#fef3c7" stroke="#b45309" color="#92400e" />
    </SvgFrame>
  );
}

/** ies-q6:6(b) — Electrostatic Precipitator (ESP) Schematic */
export function IesQ6bEsp() {
  return (
    <SvgFrame title="Electrostatic Precipitator (ESP) — Schematic" width={520} height={185}>
      <rect x={112} y={34} width={296} height={106} rx={5} fill="#f8fafc" stroke="#0f172a" strokeWidth="1.8" />
      <line x1={26} y1={87} x2={112} y2={87} stroke="#dc2626" strokeWidth="2.2" markerEnd="url(#diag-arrow-red)" />
      <WireLabel x={66} y={76} text="Dirty Gas" size={9.5} color="#dc2626" />
      <line x1={408} y1={87} x2={494} y2={87} stroke="#059669" strokeWidth="2.2" markerEnd="url(#diag-arrow-green)" />
      <WireLabel x={454} y={76} text="Clean Gas" size={9.5} color="#059669" />

      {/* Grounded collector plates (+) */}
      {[156, 224, 292, 360].map((x) => (
        <g key={x}>
          <rect x={x - 3} y={40} width={6} height={82} fill="#dbeafe" stroke="#1d4ed8" strokeWidth="1.3" />
          <WireLabel x={x} y={26} text="+" size={11} color="#1d4ed8" />
        </g>
      ))}
      {/* High-voltage discharge wires (−) */}
      {[190, 258, 326].map((x) => (
        <g key={x}>
          <line x1={x} y1={42} x2={x} y2={120} stroke="#dc2626" strokeWidth="1.4" strokeDasharray="3 2" />
          <WireLabel x={x} y={26} text="−" size={12} color="#dc2626" />
        </g>
      ))}
      {/* Collection hopper */}
      <polygon points="124,140 396,140 310,174 210,174" fill="#fef3c7" stroke="#b45309" strokeWidth="1.5" />
      <WireLabel x={260} y={162} text="Collected Fly Ash / Dust Hopper" size={9} color="#92400e" />
    </SvgFrame>
  );
}

/** ies-q10:10(c) — EIA Approval Procedure */
export function IesQ10cEiaFlow() {
  const row1 = ['1. Screening', '2. Scoping', '3. Baseline Study', '4. Impact Predict'];
  const row2 = ['8. Post-Monitor', '7. Decision / EC', '6. Public Hearing', '5. Mitigation (EMP)'];
  return (
    <SvgFrame title="EIA Approval Procedure Flowchart" width={540} height={155}>
      {row1.map((t, i) => (
        <g key={t}>
          <FlowBox x={16 + i * 132} y={18} w={112} h={42} title={t} fill="#eff6ff" stroke="#1e3a8a" color="#1e3a8a" />
          {i < 3 && <line x1={128 + i * 132} y1={39} x2={148 + i * 132} y2={39} stroke="#334155" strokeWidth="1.5" markerEnd="url(#diag-arrow)" />}
        </g>
      ))}
      <line x1={468} y1={60} x2={468} y2={92} stroke="#334155" strokeWidth="1.5" markerEnd="url(#diag-arrow)" />
      {row2.map((t, i) => (
        <g key={t}>
          <FlowBox
            x={16 + i * 132}
            y={94}
            w={112}
            h={42}
            title={t}
            fill={i === 0 ? '#dcfce7' : '#f8fafc'}
            stroke={i === 0 ? '#15803d' : '#334155'}
            color={i === 0 ? '#166534' : '#0f172a'}
          />
          {i < 3 && <line x1={148 + i * 132} y1={115} x2={128 + i * 132} y2={115} stroke="#334155" strokeWidth="1.5" markerEnd="url(#diag-arrow)" />}
        </g>
      ))}
    </SvgFrame>
  );
}
