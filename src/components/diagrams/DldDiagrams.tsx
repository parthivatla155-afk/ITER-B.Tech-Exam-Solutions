import {
  AndGate,
  Dot,
  FlipFlopBox,
  NandGate,
  NorGate,
  NotGate,
  OrGate,
  SvgFrame,
  WaveformTrack,
  WireLabel,
  XnorGate,
  XorGate,
} from './dldPrimitives';

/** dld26-q4:4(b) — 2-input NOR realization of F = A'B + CD (7 NOR gates) */
export function Dld26Q4bNor() {
  return (
    <SvgFrame
      title="2-Input NOR Realization — F = A'B + CD (7 Gates)"
      caption="G1–G3 invert B, C, D; G4 = (A+B')' = A'B; G5 = (C'+D')' = CD; G6–G7 form a 2-input OR gate."
      width={560}
      height={210}
    >
      {/* Inputs */}
      <WireLabel x={22} y={32} text="A" anchor="end" />
      <WireLabel x={22} y={66} text="B" anchor="end" />
      <WireLabel x={22} y={128} text="C" anchor="end" />
      <WireLabel x={22} y={172} text="D" anchor="end" />

      {/* G1: B' */}
      <line x1={28} y1={62} x2={58} y2={62} stroke="#0f172a" strokeWidth="1.4" />
      <line x1={58} y1={54} x2={58} y2={70} stroke="#0f172a" strokeWidth="1.4" />
      <line x1={58} y1={54} x2={80} y2={54} stroke="#0f172a" strokeWidth="1.4" />
      <line x1={58} y1={70} x2={80} y2={70} stroke="#0f172a" strokeWidth="1.4" />
      <NorGate x={78} y={62} label="G1" size="sm" />
      <WireLabel x={128} y={55} text="B'" size={9} color="#991b1b" />

      {/* G2: C' */}
      <line x1={28} y1={124} x2={58} y2={124} stroke="#0f172a" strokeWidth="1.4" />
      <line x1={58} y1={116} x2={58} y2={132} stroke="#0f172a" strokeWidth="1.4" />
      <line x1={58} y1={116} x2={80} y2={116} stroke="#0f172a" strokeWidth="1.4" />
      <line x1={58} y1={132} x2={80} y2={132} stroke="#0f172a" strokeWidth="1.4" />
      <NorGate x={78} y={124} label="G2" size="sm" />
      <WireLabel x={128} y={117} text="C'" size={9} color="#991b1b" />

      {/* G3: D' */}
      <line x1={28} y1={168} x2={58} y2={168} stroke="#0f172a" strokeWidth="1.4" />
      <line x1={58} y1={160} x2={58} y2={176} stroke="#0f172a" strokeWidth="1.4" />
      <line x1={58} y1={160} x2={80} y2={160} stroke="#0f172a" strokeWidth="1.4" />
      <line x1={58} y1={176} x2={80} y2={176} stroke="#0f172a" strokeWidth="1.4" />
      <NorGate x={78} y={168} label="G3" size="sm" />
      <WireLabel x={128} y={161} text="D'" size={9} color="#991b1b" />

      {/* G4: (A+B')' = A'B */}
      <polyline points="28,28 190,28 190,40 212,40" fill="none" stroke="#0f172a" strokeWidth="1.4" />
      <polyline points="113,62 190,62 190,56 212,56" fill="none" stroke="#0f172a" strokeWidth="1.4" />
      <NorGate x={210} y={48} label="G4" />
      <WireLabel x={274} y={40} text="A'B" size={9.5} color="#1d4ed8" />

      {/* G5: (C'+D')' = CD */}
      <polyline points="113,124 190,124 190,138 212,138" fill="none" stroke="#0f172a" strokeWidth="1.4" />
      <polyline points="113,168 190,168 190,154 212,154" fill="none" stroke="#0f172a" strokeWidth="1.4" />
      <NorGate x={210} y={146} label="G5" />
      <WireLabel x={274} y={138} text="CD" size={9.5} color="#1d4ed8" />

      {/* G6: (A'B + CD)' */}
      <polyline points="254,48 310,48 310,88 340,88" fill="none" stroke="#0f172a" strokeWidth="1.4" />
      <polyline points="254,146 310,146 310,104 340,104" fill="none" stroke="#0f172a" strokeWidth="1.4" />
      <NorGate x={338} y={96} label="G6" />

      {/* G7: inverter -> F */}
      <line x1={382} y1={96} x2={416} y2={96} stroke="#0f172a" strokeWidth="1.4" />
      <Dot x={416} y={96} />
      <polyline points="416,88 416,104" fill="none" stroke="#0f172a" strokeWidth="1.4" />
      <line x1={416} y1={88} x2={440} y2={88} stroke="#0f172a" strokeWidth="1.4" />
      <line x1={416} y1={104} x2={440} y2={104} stroke="#0f172a" strokeWidth="1.4" />
      <NorGate x={438} y={96} label="G7" />
      <line x1={482} y1={96} x2={520} y2={96} stroke="#1d4ed8" strokeWidth="1.8" markerEnd="url(#diag-arrow-blue)" />
      <WireLabel x={538} y={100} text="F" color="#1d4ed8" size={12} />
    </SvgFrame>
  );
}

/** dld26-q4:4(c) — Full Subtractor using 2 Half-Subtractors + 1 OR gate */
export function Dld26Q4cFullSubtractor() {
  return (
    <SvgFrame
      title="Full Subtractor — 2 Half-Subtractors + 1 OR Gate"
      caption="D = X ⊕ Y ⊕ Bin, Bout = X'Y + (X ⊕ Y)'Bin"
      width={560}
      height={215}
    >
      <WireLabel x={24} y={40} text="X" anchor="end" />
      <WireLabel x={24} y={76} text="Y" anchor="end" />
      <WireLabel x={24} y={168} text="Bin" anchor="end" />

      {/* HS1 */}
      <rect x={44} y={18} width={170} height={106} rx={6} fill="#f8fafc" stroke="#94a3b8" strokeDasharray="4 3" />
      <WireLabel x={129} y={13} text="Half-Subtractor 1" size={9.5} color="#475569" />
      <line x1={28} y1={36} x2={112} y2={36} stroke="#0f172a" strokeWidth="1.4" />
      <line x1={28} y1={72} x2={112} y2={72} stroke="#0f172a" strokeWidth="1.4" />
      <Dot x={62} y={36} />
      <Dot x={78} y={72} />
      <XorGate x={112} y={44} size="sm" />
      <polyline points="62,36 62,88 70,88" fill="none" stroke="#0f172a" strokeWidth="1.4" />
      <NotGate x={70} y={88} size="sm" />
      <polyline points="91,88 122,88" fill="none" stroke="#0f172a" strokeWidth="1.4" />
      <polyline points="78,72 78,104 122,104" fill="none" stroke="#0f172a" strokeWidth="1.4" />
      <AndGate x={122} y={96} size="sm" />
      <WireLabel x={198} y={38} text="X⊕Y" size={8.5} color="#166534" />

      {/* HS2 */}
      <rect x={252} y={32} width={175} height={152} rx={6} fill="#f8fafc" stroke="#94a3b8" strokeDasharray="4 3" />
      <WireLabel x={340} y={27} text="Half-Subtractor 2" size={9.5} color="#475569" />
      <polyline points="140,44 268,44 268,54 316,54" fill="none" stroke="#0f172a" strokeWidth="1.4" />
      <Dot x={268} y={54} />
      <polyline points="28,164 282,164 282,70 316,70" fill="none" stroke="#0f172a" strokeWidth="1.4" />
      <Dot x={282} y={164} />
      <XorGate x={316} y={62} size="sm" />
      <line x1={345} y1={62} x2={514} y2={62} stroke="#1d4ed8" strokeWidth="1.8" markerEnd="url(#diag-arrow-blue)" />
      <WireLabel x={534} y={66} text="D" color="#1d4ed8" size={12} />

      {/* HS2 borrow: (X⊕Y)' Bin */}
      <polyline points="268,54 268,142 292,142" fill="none" stroke="#0f172a" strokeWidth="1.4" />
      <NotGate x={292} y={142} size="sm" />
      <line x1={313} y1={142} x2={342} y2={142} stroke="#0f172a" strokeWidth="1.4" />
      <polyline points="282,164 342,164" fill="none" stroke="#0f172a" strokeWidth="1.4" />
      <AndGate x={342} y={153} size="sm" />

      {/* Output OR for Bout */}
      <polyline points="150,96 232,96 232,196 440,196 440,170 456,170" fill="none" stroke="#0f172a" strokeWidth="1.4" />
      <polyline points="370,153 456,153" fill="none" stroke="#0f172a" strokeWidth="1.4" />
      <OrGate x={454} y={162} size="sm" />
      <line x1={483} y1={162} x2={514} y2={162} stroke="#dc2626" strokeWidth="1.8" markerEnd="url(#diag-arrow-red)" />
      <WireLabel x={536} y={166} text="Bout" color="#dc2626" size={11} />
    </SvgFrame>
  );
}

/** dld26-q6:6(a) — 4:1 MUX implementing F(w,x,y,z) */
export function Dld26Q6aMux4to1() {
  return (
    <SvgFrame
      title="4:1 MUX Implementation — F(w,x,y,z)"
      caption="Select lines S1=w, S0=x; data inputs I0 = y+z, I1 = y, I2 = 0, I3 = y."
      width={460}
      height={195}
    >
      <WireLabel x={64} y={32} text="y" anchor="end" />
      <WireLabel x={64} y={54} text="z" anchor="end" />
      <line x1={70} y1={28} x2={116} y2={28} stroke="#0f172a" strokeWidth="1.4" />
      <line x1={70} y1={50} x2={116} y2={50} stroke="#0f172a" strokeWidth="1.4" />
      <OrGate x={114} y={39} size="sm" />
      <line x1={143} y1={39} x2={220} y2={39} stroke="#0f172a" strokeWidth="1.4" />
      <WireLabel x={195} y={33} text="y+z" size={9.5} color="#1d4ed8" />

      <WireLabel x={180} y={77} text="y" anchor="end" />
      <line x1={186} y1={73} x2={220} y2={73} stroke="#0f172a" strokeWidth="1.4" />

      <WireLabel x={180} y={110} text="0 (GND)" anchor="end" color="#475569" size={10} />
      <line x1={186} y1={106} x2={220} y2={106} stroke="#0f172a" strokeWidth="1.4" />

      <WireLabel x={180} y={142} text="y" anchor="end" />
      <line x1={186} y1={138} x2={220} y2={138} stroke="#0f172a" strokeWidth="1.4" />

      {/* MUX trapezoid */}
      <polygon
        points="220,18 320,38 320,138 220,158"
        fill="#eff6ff"
        stroke="#1e3a8a"
        strokeWidth="1.8"
      />
      <WireLabel x={270} y={84} text="4 : 1" color="#1e3a8a" size={13} />
      <WireLabel x={270} y={100} text="MUX" color="#1e3a8a" size={11} />
      <WireLabel x={232} y={42} text="I0" size={9.5} anchor="start" />
      <WireLabel x={232} y={76} text="I1" size={9.5} anchor="start" />
      <WireLabel x={232} y={109} text="I2" size={9.5} anchor="start" />
      <WireLabel x={232} y={141} text="I3" size={9.5} anchor="start" />

      {/* Select lines */}
      <line x1={254} y1={151} x2={254} y2={176} stroke="#0f172a" strokeWidth="1.4" />
      <line x1={288} y1={144} x2={288} y2={176} stroke="#0f172a" strokeWidth="1.4" />
      <WireLabel x={254} y={189} text="S1=w" size={10} color="#475569" />
      <WireLabel x={288} y={189} text="S0=x" size={10} color="#475569" />

      {/* Output */}
      <line x1={320} y1={88} x2={394} y2={88} stroke="#1d4ed8" strokeWidth="1.8" markerEnd="url(#diag-arrow-blue)" />
      <WireLabel x={412} y={92} text="F" color="#1d4ed8" size={13} />
    </SvgFrame>
  );
}

/** dld26-q6:6(b) — 3:8 Decoder + shared OR gates for F1 and F2 */
export function Dld26Q6bDecoder() {
  return (
    <SvgFrame
      title="3-to-8 Decoder Implementation — F1 & F2"
      caption="F1 = OR(Y2, Y3, Y7) is shared directly into F2 = OR(Y0, F1)."
      width={500}
      height={215}
    >
      <WireLabel x={44} y={78} text="A" anchor="end" />
      <WireLabel x={44} y={108} text="B" anchor="end" />
      <WireLabel x={44} y={138} text="C" anchor="end" />
      <line x1={50} y1={74} x2={100} y2={74} stroke="#0f172a" strokeWidth="1.4" />
      <line x1={50} y1={104} x2={100} y2={104} stroke="#0f172a" strokeWidth="1.4" />
      <line x1={50} y1={134} x2={100} y2={134} stroke="#0f172a" strokeWidth="1.4" />

      <rect x={100} y={18} width={110} height={178} rx={5} fill="#eff6ff" stroke="#1e3a8a" strokeWidth="1.8" />
      <WireLabel x={155} y={102} text="3 : 8" color="#1e3a8a" size={13} />
      <WireLabel x={155} y={118} text="DECODER" color="#1e3a8a" size={10} />

      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const y = 34 + i * 21;
        const used = [0, 2, 3, 7].includes(i);
        return (
          <g key={i}>
            <WireLabel x={204} y={y + 3} text={`Y${i}`} anchor="end" size={9} color={used ? '#1d4ed8' : '#94a3b8'} />
            <line
              x1={210}
              y1={y}
              x2={used ? 260 : 230}
              y2={y}
              stroke={used ? '#0f172a' : '#cbd5e1'}
              strokeWidth={used ? 1.4 : 1}
            />
          </g>
        );
      })}

      {/* OR gate for F1: Y2, Y3, Y7 */}
      <polyline points="260,76 310,76 310,94 334,94" fill="none" stroke="#0f172a" strokeWidth="1.4" />
      <polyline points="260,97 302,97 302,102 334,102" fill="none" stroke="#0f172a" strokeWidth="1.4" />
      <polyline points="260,181 310,181 310,112 334,112" fill="none" stroke="#0f172a" strokeWidth="1.4" />
      <OrGate x={332} y={103} />
      <line x1={368} y1={103} x2={450} y2={103} stroke="#1d4ed8" strokeWidth="1.8" markerEnd="url(#diag-arrow-blue)" />
      <Dot x={392} y={103} color="#1d4ed8" />
      <WireLabel x={468} y={107} text="F1" color="#1d4ed8" size={12} />

      {/* OR gate for F2: Y0 + F1 */}
      <polyline points="260,34 398,34 398,42 414,42" fill="none" stroke="#0f172a" strokeWidth="1.4" />
      <polyline points="392,103 392,56 414,56" fill="none" stroke="#1d4ed8" strokeWidth="1.4" />
      <OrGate x={412} y={49} size="sm" />
      <line x1={441} y1={49} x2={462} y2={49} stroke="#059669" strokeWidth="1.8" markerEnd="url(#diag-arrow-green)" />
      <WireLabel x={478} y={53} text="F2" color="#059669" size={12} />
    </SvgFrame>
  );
}

/** dld26-q7:7(b) & pyq19a-q9:9(a) — Gated JK Flip-Flop using 4 NAND gates */
export function DldGatedJkNand() {
  return (
    <SvgFrame
      title="Gated JK Flip-Flop Using NAND Gates"
      caption="Cross-coupled feedback steers J with Q' and K with Q when CLK = 1 (toggle occurs for J=K=1)."
      width={500}
      height={200}
    >
      <WireLabel x={34} y={54} text="J" anchor="end" />
      <WireLabel x={34} y={104} text="CLK" anchor="end" />
      <WireLabel x={34} y={154} text="K" anchor="end" />

      {/* Steering gate inputs */}
      <line x1={40} y1={50} x2={120} y2={50} stroke="#0f172a" strokeWidth="1.4" />
      <line x1={40} y1={150} x2={120} y2={150} stroke="#0f172a" strokeWidth="1.4" />
      <line x1={40} y1={100} x2={86} y2={100} stroke="#0f172a" strokeWidth="1.4" />
      <Dot x={86} y={100} />
      <polyline points="86,100 86,62 120,62" fill="none" stroke="#0f172a" strokeWidth="1.4" />
      <polyline points="86,100 86,138 120,138" fill="none" stroke="#0f172a" strokeWidth="1.4" />

      <NandGate x={120} y={54} label="G1" />
      <NandGate x={120} y={146} label="G2" />

      {/* Output latch */}
      <line x1={162} y1={54} x2={256} y2={54} stroke="#0f172a" strokeWidth="1.4" />
      <line x1={162} y1={146} x2={256} y2={146} stroke="#0f172a" strokeWidth="1.4" />
      <NandGate x={256} y={62} label="G3" />
      <NandGate x={256} y={138} label="G4" />

      {/* Latch cross-coupling */}
      <line x1={298} y1={62} x2={372} y2={62} stroke="#1d4ed8" strokeWidth="1.6" />
      <line x1={298} y1={138} x2={372} y2={138} stroke="#475569" strokeWidth="1.6" />
      <Dot x={330} y={62} color="#1d4ed8" />
      <Dot x={346} y={138} color="#475569" />
      <polyline points="330,62 330,86 232,120 232,132 256,132" fill="none" stroke="#1d4ed8" strokeWidth="1.2" />
      <polyline points="346,138 346,114 232,80 232,68 256,68" fill="none" stroke="#475569" strokeWidth="1.2" />

      {/* Feedback from Q' to G1 and Q to G2 */}
      <Dot x={368} y={62} color="#1d4ed8" />
      <Dot x={358} y={138} color="#475569" />
      <polyline points="358,138 358,18 68,18 68,42 120,42" fill="none" stroke="#059669" strokeWidth="1.3" strokeDasharray="4 2" />
      <WireLabel x={210} y={13} text="feedback from Q'" size={9} color="#059669" />
      <polyline points="368,62 368,184 68,184 68,162 120,162" fill="none" stroke="#dc2626" strokeWidth="1.3" strokeDasharray="4 2" />
      <WireLabel x={210} y={195} text="feedback from Q" size={9} color="#dc2626" />

      <line x1={372} y1={62} x2={420} y2={62} stroke="#1d4ed8" strokeWidth="1.8" markerEnd="url(#diag-arrow-blue)" />
      <line x1={372} y1={138} x2={420} y2={138} stroke="#475569" strokeWidth="1.8" markerEnd="url(#diag-arrow)" />
      <WireLabel x={436} y={66} text="Q" color="#1d4ed8" size={12} />
      <WireLabel x={438} y={142} text="Q'" color="#475569" size={12} />
    </SvgFrame>
  );
}

/** dld26-q7:7(c) — 3-bit LFSR Shift Register */
export function Dld26Q7cLfsr() {
  return (
    <SvgFrame
      title="3-Bit Pseudo-Random Sequence Generator (LFSR)"
      caption="D2 = Y1 ⊕ Y0, D1 = Y2, D0 = Y1. Starting from 111 → 011 → 001 → 100."
      width={560}
      height={175}
    >
      <XorGate x={46} y={68} />
      <line x1={82} y1={68} x2={130} y2={68} stroke="#0f172a" strokeWidth="1.6" markerEnd="url(#diag-arrow)" />

      <FlipFlopBox x={132} y={42} title="FF2" leftTop="D2" rightTop="Q2" />
      <line x1={196} y1={68} x2={266} y2={68} stroke="#0f172a" strokeWidth="1.6" markerEnd="url(#diag-arrow)" />
      <WireLabel x={230} y={60} text="Y2" color="#1d4ed8" size={10.5} />

      <FlipFlopBox x={268} y={42} title="FF1" leftTop="D1" rightTop="Q1" />
      <line x1={332} y1={68} x2={402} y2={68} stroke="#0f172a" strokeWidth="1.6" markerEnd="url(#diag-arrow)" />
      <Dot x={366} y={68} color="#059669" />
      <WireLabel x={366} y={60} text="Y1" color="#059669" size={10.5} />

      <FlipFlopBox x={404} y={42} title="FF0" leftTop="D0" rightTop="Q0" />
      <line x1={468} y1={68} x2={518} y2={68} stroke="#1d4ed8" strokeWidth="1.8" markerEnd="url(#diag-arrow-blue)" />
      <Dot x={494} y={68} color="#1d4ed8" />
      <WireLabel x={536} y={72} text="Y0" color="#1d4ed8" size={11} />

      {/* XOR feedback paths */}
      <polyline points="366,68 366,22 24,22 24,60 44,60" fill="none" stroke="#059669" strokeWidth="1.5" />
      <polyline points="494,68 494,10 12,10 12,76 44,76" fill="none" stroke="#1d4ed8" strokeWidth="1.5" />

      {/* Common clock */}
      <WireLabel x={42} y={148} text="CLK" anchor="end" />
      <line x1={48} y1={144} x2={394} y2={144} stroke="#dc2626" strokeWidth="1.4" />
      {[132, 268, 404].map((x) => (
        <g key={x}>
          <polyline points={`${x - 10},144 ${x - 10},79 ${x},79`} fill="none" stroke="#dc2626" strokeWidth="1.4" />
          <Dot x={x - 10} y={144} color="#dc2626" />
        </g>
      ))}
    </SvgFrame>
  );
}

/** dld26-q8:8(a) — 2-bit Synchronous Up Counter using D FFs */
export function Dld26Q8aSyncUp2Bit() {
  return (
    <SvgFrame
      title="2-Bit Synchronous Up Counter (D Flip-Flops)"
      caption="D0 = Q0', D1 = Q1 ⊕ Q0. Common CLK clocks both flip-flops simultaneously."
      width={500}
      height={175}
    >
      <FlipFlopBox x={110} y={48} title="FF0" leftTop="D0" rightTop="Q0" rightBot="Q0'" />
      {/* Feedback Q0' -> D0 */}
      <polyline points="174,108 194,108 194,28 84,28 84,74 110,74" fill="none" stroke="#475569" strokeWidth="1.4" />

      {/* XOR feeding D1 */}
      <XorGate x={242} y={62} />
      <polyline points="174,74 218,74 218,54 240,54" fill="none" stroke="#1d4ed8" strokeWidth="1.5" />
      <Dot x={218} y={74} color="#1d4ed8" />
      <line x1={218} y1={74} x2={218} y2={20} stroke="#1d4ed8" strokeWidth="1.4" />
      <WireLabel x={218} y={14} text="Q0 (LSB)" size={9.5} color="#1d4ed8" />

      <line x1={278} y1={62} x2={316} y2={62} stroke="#0f172a" strokeWidth="1.5" />
      <polyline points="316,62 316,74 334,74" fill="none" stroke="#0f172a" strokeWidth="1.5" />

      <FlipFlopBox x={334} y={48} title="FF1" leftTop="D1" rightTop="Q1" rightBot="Q1'" />
      <line x1={398} y1={74} x2={446} y2={74} stroke="#059669" strokeWidth="1.8" markerEnd="url(#diag-arrow-green)" />
      <Dot x={420} y={74} color="#059669" />
      <WireLabel x={462} y={78} text="Q1" color="#059669" size={11} />
      <polyline points="420,74 420,24 228,24 228,70 240,70" fill="none" stroke="#059669" strokeWidth="1.3" strokeDasharray="4 2" />

      {/* Common clock */}
      <WireLabel x={58} y={149} text="CLK" anchor="end" />
      <line x1={64} y1={145} x2={322} y2={145} stroke="#dc2626" strokeWidth="1.4" />
      <Dot x={96} y={145} color="#dc2626" />
      <polyline points="96,145 96,85 110,85" fill="none" stroke="#dc2626" strokeWidth="1.4" />
      <polyline points="322,145 322,85 334,85" fill="none" stroke="#dc2626" strokeWidth="1.4" />
    </SvgFrame>
  );
}

/** dld26-q8:8(b) — 3-bit Asynchronous Down Counter + Timing Diagram */
export function Dld26Q8bAsyncDown3Bit() {
  const clk = [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0];
  const q0 = [1, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 0];
  const q1 = [1, 1, 1, 1, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0];
  const q2 = [1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0];
  const counts = ['7', '6', '5', '4', '3', '2', '1', '0'];

  return (
    <SvgFrame
      title="3-Bit Asynchronous Down Counter (T-FF) & Timing Diagram"
      caption="Positive-edge T FFs with T=1; Q0 clocks FF1 and Q1 clocks FF2 → sequence 111 → 110 → … → 000."
      width={560}
      height={295}
    >
      {/* Logic diagram top */}
      <WireLabel x={46} y={40} text="Logic '1'" anchor="end" size={9.5} color="#059669" />
      <line x1={52} y1={36} x2={376} y2={36} stroke="#059669" strokeWidth="1.4" />
      {[104, 240, 376].map((x) => (
        <g key={x}>
          <polyline points={`${x - 10},36 ${x - 10},58 ${x},58`} fill="none" stroke="#059669" strokeWidth="1.4" />
          <Dot x={x - 10} y={36} color="#059669" />
        </g>
      ))}
      <WireLabel x={52} y={76} text="CLK" anchor="end" size={10} color="#dc2626" />
      <line x1={58} y1={72} x2={104} y2={72} stroke="#dc2626" strokeWidth="1.4" markerEnd="url(#diag-arrow-red)" />

      <FlipFlopBox x={104} y={42} title="FF0" leftTop="T0" rightTop="Q0" h={60} />
      <polyline points="168,66 206,66 206,72 240,72" fill="none" stroke="#1d4ed8" strokeWidth="1.5" markerEnd="url(#diag-arrow-blue)" />
      <FlipFlopBox x={240} y={42} title="FF1" leftTop="T1" rightTop="Q1" h={60} />
      <polyline points="304,66 342,66 342,72 376,72" fill="none" stroke="#1d4ed8" strokeWidth="1.5" markerEnd="url(#diag-arrow-blue)" />
      <FlipFlopBox x={376} y={42} title="FF2" leftTop="T2" rightTop="Q2" h={60} />
      <line x1={440} y1={66} x2={490} y2={66} stroke="#1d4ed8" strokeWidth="1.6" markerEnd="url(#diag-arrow-blue)" />
      <WireLabel x={508} y={70} text="Q2" color="#1d4ed8" size={11} />

      {/* Timing Diagram */}
      <line x1={20} y1={118} x2={540} y2={118} stroke="#e2e8f0" strokeDasharray="3 3" />
      <WireLabel x={280} y={134} text="TIMING WAVEFORMS (111 → 000)" size={9.5} color="#475569" />

      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <g key={i}>
          <line
            x1={76 + i * 56}
            y1={142}
            x2={76 + i * 56}
            y2={270}
            stroke="#f1f5f9"
            strokeWidth="1"
            strokeDasharray="3 2"
          />
          <WireLabel x={104 + i * 56} y={286} text={counts[i]} size={10} color="#475569" />
        </g>
      ))}
      <WaveformTrack label="CLK" bits={clk} xStart={76} yBase={166} stepW={28} amp={18} color="#dc2626" />
      <WaveformTrack label="Q0" bits={q0} xStart={76} yBase={200} stepW={28} amp={18} color="#1d4ed8" />
      <WaveformTrack label="Q1" bits={q1} xStart={76} yBase={234} stepW={28} amp={18} color="#059669" />
      <WaveformTrack label="Q2" bits={q2} xStart={76} yBase={268} stepW={28} amp={18} color="#7c3aed" />
    </SvgFrame>
  );
}

/** dld26-q8:8(c) — 3-bit PISO Shift Register */
export function Dld26Q8cPiso() {
  return (
    <SvgFrame
      title="3-Bit Parallel-In Serial-Out (PISO) Shift Register"
      caption="Shift/Load' = 0 loads parallel inputs P2, P1, P0; Shift/Load' = 1 shifts right out through Q0."
      width={560}
      height={190}
    >
      <WireLabel x={78} y={24} text="Shift / Load'" anchor="end" size={9.5} color="#dc2626" />
      <line x1={84} y1={20} x2={410} y2={20} stroke="#dc2626" strokeWidth="1.4" />

      {[
        { x: 96, muxX: 46, p: 'P2', q: 'Q2', d: 'D2', prev: '0' },
        { x: 266, muxX: 216, p: 'P1', q: 'Q1', d: 'D1', prev: 'Q2' },
        { x: 436, muxX: 386, p: 'P0', q: 'Q0', d: 'D0', prev: 'Q1' },
      ].map((s, idx) => (
        <g key={s.q}>
          {/* 2:1 MUX */}
          <rect x={s.muxX} y={56} width={34} height={54} rx={3} fill="#eff6ff" stroke="#1e3a8a" strokeWidth="1.4" />
          <WireLabel x={s.muxX + 17} y={80} text="2:1" size={8.5} color="#1e3a8a" />
          <WireLabel x={s.muxX + 17} y={91} text="MUX" size={7.5} color="#1e3a8a" />
          {/* Control line */}
          <line x1={s.muxX + 17} y1={20} x2={s.muxX + 17} y2={56} stroke="#dc2626" strokeWidth="1.3" />
          <Dot x={s.muxX + 17} y={20} color="#dc2626" />
          {/* Parallel input */}
          <WireLabel x={s.muxX - 18} y={72} text={s.p} anchor="end" size={10} color="#059669" />
          <line x1={s.muxX - 14} y1={68} x2={s.muxX} y2={68} stroke="#059669" strokeWidth="1.4" />
          {/* Shift input */}
          {idx === 0 && (
            <>
              <WireLabel x={s.muxX - 18} y={98} text="0" anchor="end" size={10} color="#475569" />
              <line x1={s.muxX - 14} y1={94} x2={s.muxX} y2={94} stroke="#475569" strokeWidth="1.4" />
            </>
          )}
          <line x1={s.muxX + 34} y1={82} x2={s.x} y2={82} stroke="#0f172a" strokeWidth="1.4" markerEnd="url(#diag-arrow)" />
          <FlipFlopBox x={s.x} y={56} title={`FF${2 - idx}`} leftTop={s.d} rightTop={s.q} h={64} />
          {idx < 2 && (
            <polyline
              points={`${s.x + 64},82 ${s.x + 86},82 ${s.x + 86},128 ${s.muxX + 158},128 ${s.muxX + 158},96 ${s.muxX + 170},96`}
              fill="none"
              stroke="#1d4ed8"
              strokeWidth="1.5"
            />
          )}
        </g>
      ))}
      <line x1={500} y1={82} x2={528} y2={82} stroke="#1d4ed8" strokeWidth="1.8" markerEnd="url(#diag-arrow-blue)" />
      <WireLabel x={542} y={86} text="SO" color="#1d4ed8" size={10.5} />

      {/* Common clock */}
      <WireLabel x={78} y={168} text="CLK" anchor="end" />
      <line x1={84} y1={164} x2={426} y2={164} stroke="#0f172a" strokeWidth="1.4" />
      {[96, 266, 436].map((x) => (
        <g key={x}>
          <polyline points={`${x - 10},164 ${x - 10},88 ${x},88`} fill="none" stroke="#0f172a" strokeWidth="1.2" />
          <Dot x={x - 10} y={164} />
        </g>
      ))}
    </SvgFrame>
  );
}

/** dld25-q6:6(a) — 8:1 MUX using two 4:1 MUXes + one 2:1 MUX */
export function Dld25Q6aMux8from4() {
  return (
    <SvgFrame
      title="8:1 MUX Constructed from Two 4:1 MUXes + One 2:1 MUX"
      caption="Select lines S1, S0 drive both 4:1 MUXes in parallel; MSB S2 drives the final 2:1 MUX."
      width={500}
      height={240}
    >
      {/* Top 4:1 MUX */}
      <polygon points="120,18 220,34 220,98 120,114" fill="#eff6ff" stroke="#1e3a8a" strokeWidth="1.7" />
      <WireLabel x={170} y={64} text="4 : 1" color="#1e3a8a" size={11.5} />
      <WireLabel x={170} y={78} text="MUX 1" color="#1e3a8a" size={9.5} />
      {[0, 1, 2, 3].map((i) => {
        const y = 32 + i * 22;
        return (
          <g key={i}>
            <WireLabel x={94} y={y + 3} text={`I${i}`} anchor="end" size={10} />
            <line x1={98} y1={y} x2={120} y2={y} stroke="#0f172a" strokeWidth="1.3" />
          </g>
        );
      })}

      {/* Bottom 4:1 MUX */}
      <polygon points="120,130 220,146 220,210 120,226" fill="#eff6ff" stroke="#1e3a8a" strokeWidth="1.7" />
      <WireLabel x={170} y={176} text="4 : 1" color="#1e3a8a" size={11.5} />
      <WireLabel x={170} y={190} text="MUX 2" color="#1e3a8a" size={9.5} />
      {[4, 5, 6, 7].map((i, idx) => {
        const y = 144 + idx * 22;
        return (
          <g key={i}>
            <WireLabel x={94} y={y + 3} text={`I${i}`} anchor="end" size={10} />
            <line x1={98} y1={y} x2={120} y2={y} stroke="#0f172a" strokeWidth="1.3" />
          </g>
        );
      })}

      {/* Shared S1, S0 lines */}
      <WireLabel x={64} y={124} text="S1, S0" anchor="end" size={10} color="#dc2626" />
      <line x1={68} y1={120} x2={170} y2={120} stroke="#dc2626" strokeWidth="1.4" />
      <line x1={170} y1={106} x2={170} y2={120} stroke="#dc2626" strokeWidth="1.4" />
      <line x1={170} y1={218} x2={170} y2={232} stroke="#dc2626" strokeWidth="1.4" />
      <polyline points="170,120 108,120 108,232 170,232" fill="none" stroke="#dc2626" strokeWidth="1.4" />

      {/* Final 2:1 MUX */}
      <polygon points="310,74 398,90 398,154 310,170" fill="#f0fdf4" stroke="#166534" strokeWidth="1.7" />
      <WireLabel x={354} y={120} text="2 : 1" color="#166534" size={11.5} />
      <WireLabel x={354} y={134} text="MUX" color="#166534" size={9.5} />
      <polyline points="220,66 266,66 266,98 310,98" fill="none" stroke="#0f172a" strokeWidth="1.5" />
      <polyline points="220,178 266,178 266,146 310,146" fill="none" stroke="#0f172a" strokeWidth="1.5" />

      <line x1={354} y1={162} x2={354} y2={198} stroke="#dc2626" strokeWidth="1.5" />
      <WireLabel x={354} y={212} text="S2 (MSB)" size={10} color="#dc2626" />

      <line x1={398} y1={122} x2={456} y2={122} stroke="#1d4ed8" strokeWidth="1.8" markerEnd="url(#diag-arrow-blue)" />
      <WireLabel x={474} y={126} text="Y" color="#1d4ed8" size={12.5} />
    </SvgFrame>
  );
}

/** dld25-q8:8(a) & pyq18n-q7:7(c) — NAND Gated SR Latch */
export function DldGatedSrLatch() {
  return (
    <SvgFrame
      title="NAND Gated SR Latch"
      caption="E=0 holds state; E=1 enables Set (1,0), Reset (0,1), Hold (0,0), Forbidden (1,1)."
      width={480}
      height={170}
    >
      <WireLabel x={42} y={44} text="S" anchor="end" />
      <WireLabel x={42} y={89} text="E" anchor="end" />
      <WireLabel x={42} y={134} text="R" anchor="end" />

      <line x1={48} y1={40} x2={122} y2={40} stroke="#0f172a" strokeWidth="1.4" />
      <line x1={48} y1={130} x2={122} y2={130} stroke="#0f172a" strokeWidth="1.4" />
      <line x1={48} y1={85} x2={86} y2={85} stroke="#0f172a" strokeWidth="1.4" />
      <Dot x={86} y={85} />
      <polyline points="86,85 86,52 122,52" fill="none" stroke="#0f172a" strokeWidth="1.4" />
      <polyline points="86,85 86,118 122,118" fill="none" stroke="#0f172a" strokeWidth="1.4" />

      <NandGate x={122} y={46} label="G1" />
      <NandGate x={122} y={124} label="G2" />
      <WireLabel x={200} y={39} text="S'int" size={9} color="#1e3a8a" />
      <WireLabel x={200} y={140} text="R'int" size={9} color="#1e3a8a" />

      <line x1={164} y1={46} x2={252} y2={46} stroke="#0f172a" strokeWidth="1.4" />
      <line x1={164} y1={124} x2={252} y2={124} stroke="#0f172a" strokeWidth="1.4" />
      <NandGate x={252} y={54} label="G3" />
      <NandGate x={252} y={116} label="G4" />

      <line x1={294} y1={54} x2={406} y2={54} stroke="#1d4ed8" strokeWidth="1.8" markerEnd="url(#diag-arrow-blue)" />
      <line x1={294} y1={116} x2={406} y2={116} stroke="#475569" strokeWidth="1.8" markerEnd="url(#diag-arrow)" />
      <Dot x={338} y={54} color="#1d4ed8" />
      <Dot x={356} y={116} color="#475569" />
      <polyline points="338,54 338,76 228,100 228,110 252,110" fill="none" stroke="#1d4ed8" strokeWidth="1.3" />
      <polyline points="356,116 356,94 228,70 228,60 252,60" fill="none" stroke="#475569" strokeWidth="1.3" />

      <WireLabel x={426} y={58} text="Q" color="#1d4ed8" size={12.5} />
      <WireLabel x={428} y={120} text="Q'" color="#475569" size={12.5} />
    </SvgFrame>
  );
}

/** dld25-q8:8(c) — Falling-edge SR flip-flop timing diagram */
export function Dld25Q8cSrWaveform() {
  // 5 falling edges at x = 140, 220, 300, 380, 460
  const clk = [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1];
  const s = [1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 0];
  const r = [0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0];
  const q = [0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0];

  return (
    <SvgFrame
      title="Falling-Edge Triggered SR Flip-Flop Timing Diagram"
      caption="Dashed red markers show the 5 falling clock edges where (S,R) are sampled starting from Q = 0."
      width={540}
      height={200}
    >
      {[1, 3, 5, 7, 9].map((idx, e) => {
        const x = 68 + idx * 40;
        return (
          <g key={x}>
            <line x1={x} y1={24} x2={x} y2={176} stroke="#fca5a5" strokeWidth="1.2" strokeDasharray="4 3" />
            <WireLabel x={x} y={18} text={`E${e + 1}`} size={9.5} color="#dc2626" />
          </g>
        );
      })}
      <WaveformTrack label="CLK" bits={clk} xStart={68} yBase={54} stepW={40} amp={20} color="#dc2626" />
      <WaveformTrack label="S" bits={s} xStart={68} yBase={92} stepW={40} amp={20} color="#059669" />
      <WaveformTrack label="R" bits={r} xStart={68} yBase={130} stepW={40} amp={20} color="#7c3aed" />
      <WaveformTrack label="Q" bits={q} xStart={68} yBase={168} stepW={40} amp={20} color="#1d4ed8" />
    </SvgFrame>
  );
}

/** dld25-q10:10(b) — 2-bit Asynchronous Up Counter + Timing Diagram */
export function Dld25Q10bAsyncUp2Bit() {
  const clk = [1, 0, 1, 0, 1, 0, 1, 0];
  const q0 = [0, 1, 1, 0, 0, 1, 1, 0];
  const q1 = [0, 0, 0, 1, 1, 1, 1, 0];
  return (
    <SvgFrame
      title="2-Bit Asynchronous Up Counter & Timing Diagram"
      caption="Negative-edge T FFs (T=1); Q0 feeds the negative-edge clock of FF1. Frequency divides by 2 and 4."
      width={500}
      height={240}
    >
      <WireLabel x={84} y={32} text="Logic '1'" anchor="end" size={9.5} color="#059669" />
      <line x1={90} y1={28} x2={278} y2={28} stroke="#059669" strokeWidth="1.4" />
      <polyline points="120,28 120,54 134,54" fill="none" stroke="#059669" strokeWidth="1.4" />
      <polyline points="278,28 278,54 292,54" fill="none" stroke="#059669" strokeWidth="1.4" />
      <WireLabel x={86} y={70} text="CLK" anchor="end" size={10} color="#dc2626" />
      <line x1={92} y1={66} x2={130} y2={66} stroke="#dc2626" strokeWidth="1.4" />

      <FlipFlopBox x={134} y={36} title="FF0" leftTop="T0" rightTop="Q0" h={60} negEdge />
      <polyline points="198,60 236,60 236,66 288,66" fill="none" stroke="#1d4ed8" strokeWidth="1.5" />
      <FlipFlopBox x={292} y={36} title="FF1" leftTop="T1" rightTop="Q1" h={60} negEdge />
      <line x1={356} y1={60} x2={412} y2={60} stroke="#059669" strokeWidth="1.8" markerEnd="url(#diag-arrow-green)" />
      <WireLabel x={430} y={64} text="Q1" color="#059669" size={11} />

      <line x1={24} y1={112} x2={476} y2={112} stroke="#e2e8f0" strokeDasharray="3 3" />
      <WaveformTrack label="CLK" bits={clk} xStart={76} yBase={148} stepW={46} amp={18} color="#dc2626" />
      <WaveformTrack label="Q0" bits={q0} xStart={76} yBase={186} stepW={46} amp={18} color="#1d4ed8" />
      <WaveformTrack label="Q1" bits={q1} xStart={76} yBase={224} stepW={46} amp={18} color="#059669" />
    </SvgFrame>
  );
}

/** dld23-q5:5(b) — 2-Bit Parallel Adder (Half Adder + Full Adder) */
export function Dld23Q5bParallelAdder() {
  return (
    <SvgFrame
      title="2-Bit Parallel Adder (Half Adder + Full Adder)"
      caption="A0, B0 enter the LSB Half Adder producing S0 and carry C1, which cascades into the MSB Full Adder."
      width={500}
      height={195}
    >
      <WireLabel x={74} y={48} text="A0" anchor="end" />
      <WireLabel x={74} y={76} text="B0" anchor="end" />
      <line x1={80} y1={44} x2={132} y2={44} stroke="#0f172a" strokeWidth="1.5" markerEnd="url(#diag-arrow)" />
      <line x1={80} y1={72} x2={132} y2={72} stroke="#0f172a" strokeWidth="1.5" markerEnd="url(#diag-arrow)" />

      <rect x={134} y={24} width={116} height={70} rx={5} fill="#eff6ff" stroke="#1e3a8a" strokeWidth="1.7" />
      <WireLabel x={192} y={56} text="HALF ADDER" color="#1e3a8a" size={10.5} />
      <WireLabel x={192} y={71} text="(LSB Stage)" color="#475569" size={9} />

      <line x1={250} y1={48} x2={376} y2={48} stroke="#1d4ed8" strokeWidth="1.8" markerEnd="url(#diag-arrow-blue)" />
      <WireLabel x={396} y={52} text="S0" color="#1d4ed8" size={12} />

      {/* Carry C1 */}
      <polyline points="192,94 192,108" fill="none" stroke="#dc2626" strokeWidth="1.6" markerEnd="url(#diag-arrow-red)" />
      <WireLabel x={212} y={106} text="C1" color="#dc2626" size={10.5} />

      <WireLabel x={74} y={136} text="A1" anchor="end" />
      <WireLabel x={74} y={162} text="B1" anchor="end" />
      <line x1={80} y1={132} x2={132} y2={132} stroke="#0f172a" strokeWidth="1.5" markerEnd="url(#diag-arrow)" />
      <line x1={80} y1={158} x2={132} y2={158} stroke="#0f172a" strokeWidth="1.5" markerEnd="url(#diag-arrow)" />

      <rect x={134} y={110} width={116} height={70} rx={5} fill="#f0fdf4" stroke="#166534" strokeWidth="1.7" />
      <WireLabel x={192} y={142} text="FULL ADDER" color="#166534" size={10.5} />
      <WireLabel x={192} y={157} text="(MSB Stage)" color="#475569" size={9} />

      <line x1={250} y1={134} x2={376} y2={134} stroke="#1d4ed8" strokeWidth="1.8" markerEnd="url(#diag-arrow-blue)" />
      <WireLabel x={396} y={138} text="S1" color="#1d4ed8" size={12} />

      <line x1={250} y1={164} x2={376} y2={164} stroke="#dc2626" strokeWidth="1.8" markerEnd="url(#diag-arrow-red)" />
      <WireLabel x={402} y={168} text="Cout" color="#dc2626" size={11.5} />
    </SvgFrame>
  );
}

/** dld23-q6:6(b) — 2-to-4 Decoder using NAND gates only with Enable */
export function Dld23Q6bNandDecoder() {
  return (
    <SvgFrame
      title="2-to-4 Line Decoder (NAND Gates Only with Enable E)"
      caption="Active-low outputs D0'–D3' go LOW only when E=1 and the matching input minterm is selected."
      width={480}
      height={225}
    >
      {/* Input rails */}
      <WireLabel x={36} y={24} text="A" color="#0f172a" />
      <WireLabel x={80} y={24} text="A'" color="#475569" />
      <WireLabel x={122} y={24} text="B" color="#0f172a" />
      <WireLabel x={166} y={24} text="B'" color="#475569" />
      <WireLabel x={208} y={24} text="E" color="#dc2626" />

      <line x1={36} y1={30} x2={36} y2={210} stroke="#0f172a" strokeWidth="1.3" />
      <line x1={80} y1={30} x2={80} y2={210} stroke="#64748b" strokeWidth="1.2" strokeDasharray="3 2" />
      <line x1={122} y1={30} x2={122} y2={210} stroke="#0f172a" strokeWidth="1.3" />
      <line x1={166} y1={30} x2={166} y2={210} stroke="#64748b" strokeWidth="1.2" strokeDasharray="3 2" />
      <line x1={208} y1={30} x2={208} y2={210} stroke="#dc2626" strokeWidth="1.3" />

      {[
        { y: 54, t1: 80, t2: 166, label: "D0' = (E·A'·B')'" },
        { y: 100, t1: 80, t2: 122, label: "D1' = (E·A'·B)'" },
        { y: 146, t1: 36, t2: 166, label: "D2' = (E·A·B')'" },
        { y: 192, t1: 36, t2: 122, label: "D3' = (E·A·B)'" },
      ].map((g) => (
        <g key={g.label}>
          <Dot x={g.t1} y={g.y - 10} />
          <Dot x={g.t2} y={g.y} />
          <Dot x={208} y={g.y + 10} color="#dc2626" />
          <line x1={g.t1} y1={g.y - 10} x2={266} y2={g.y - 10} stroke="#0f172a" strokeWidth="1.2" />
          <line x1={g.t2} y1={g.y} x2={266} y2={g.y} stroke="#0f172a" strokeWidth="1.2" />
          <line x1={208} y1={g.y + 10} x2={266} y2={g.y + 10} stroke="#dc2626" strokeWidth="1.2" />
          <NandGate x={266} y={g.y} size="sm" />
          <line x1={300} y1={g.y} x2={342} y2={g.y} stroke="#1e3a8a" strokeWidth="1.6" markerEnd="url(#diag-arrow-blue)" />
          <WireLabel x={352} y={g.y + 4} text={g.label} anchor="start" size={10} color="#1e3a8a" />
        </g>
      ))}
    </SvgFrame>
  );
}

/** dld23-q6:6(c) — 5-to-32 Decoder using 2:4 + four 3:8 Decoders */
export function Dld23Q6cDecoder5to32() {
  return (
    <SvgFrame
      title="5-to-32 Decoder (One 2:4 Decoder + Four 3:8 Decoders)"
      caption="Upper bits (A4, A3) select one of four 3:8 decoders via Enable pins; lower bits (A2, A1, A0) broadcast in parallel."
      width={540}
      height={265}
    >
      {/* 2:4 Enable decoder */}
      <WireLabel x={34} y={96} text="A4" anchor="end" size={10} color="#dc2626" />
      <WireLabel x={34} y={118} text="A3" anchor="end" size={10} color="#dc2626" />
      <line x1={40} y1={92} x2={72} y2={92} stroke="#dc2626" strokeWidth="1.4" />
      <line x1={40} y1={114} x2={72} y2={114} stroke="#dc2626" strokeWidth="1.4" />
      <rect x={72} y={54} width={78} height={116} rx={5} fill="#fef2f2" stroke="#991b1b" strokeWidth="1.6" />
      <WireLabel x={111} y={108} text="2 : 4" color="#991b1b" size={11.5} />
      <WireLabel x={111} y={122} text="DECODER" color="#991b1b" size={8.5} />

      {/* Lower bits bus */}
      <WireLabel x={198} y={248} text="A2, A1, A0 (parallel bus)" size={10} color="#059669" />
      <line x1={198} y1={232} x2={286} y2={232} stroke="#059669" strokeWidth="2" />

      {[
        { label: 'D0 – D7', y: 18, enY: 72 },
        { label: 'D8 – D15', y: 74, enY: 98 },
        { label: 'D16 – D23', y: 130, enY: 124 },
        { label: 'D24 – D31', y: 186, enY: 150 },
      ].map((blk, i) => (
        <g key={blk.label}>
          <polyline
            points={`150,${blk.enY} ${194 + i * 14},${blk.enY} ${194 + i * 14},${blk.y + 18} 290,${blk.y + 18}`}
            fill="none"
            stroke="#dc2626"
            strokeWidth="1.2"
          />
          <polyline
            points={`262,232 262,${blk.y + 32} 290,${blk.y + 32}`}
            fill="none"
            stroke="#059669"
            strokeWidth="1.2"
          />
          <rect x={290} y={blk.y} width={116} height={44} rx={4} fill="#eff6ff" stroke="#1e3a8a" strokeWidth="1.5" />
          <WireLabel x={300} y={blk.y + 21} text="EN" anchor="start" size={8.5} color="#dc2626" />
          <WireLabel x={358} y={blk.y + 26} text={`3:8 #${i + 1}`} size={10} color="#1e3a8a" />
          <line x1={406} y1={blk.y + 22} x2={446} y2={blk.y + 22} stroke="#1d4ed8" strokeWidth="1.6" markerEnd="url(#diag-arrow-blue)" />
          <WireLabel x={456} y={blk.y + 26} text={blk.label} anchor="start" size={10} color="#1d4ed8" />
        </g>
      ))}
    </SvgFrame>
  );
}

/** dld23-q9:9(a) & pyq24-q10:10(a) — 3-Bit Synchronous Down Counter State Diagram */
export function Dld3BitDownStateDiagram() {
  const states = ['111', '110', '101', '100', '011', '010', '001', '000'];
  const cx = 230;
  const cy = 128;
  const r = 92;
  const nodeR = 21;

  return (
    <SvgFrame
      title="3-Bit Synchronous Down Counter — State Diagram"
      caption="Single cyclic ring traversing 7 → 6 → 5 → 4 → 3 → 2 → 1 → 0 → 7 on each clock edge."
      width={460}
      height={260}
    >
      {states.map((st, i) => {
        const a1 = -Math.PI / 2 + (i * 2 * Math.PI) / 8;
        const a2 = -Math.PI / 2 + ((i + 1) * 2 * Math.PI) / 8;
        const x1 = cx + r * Math.cos(a1);
        const y1 = cy + r * Math.sin(a1);
        const x2 = cx + r * Math.cos(a2);
        const y2 = cy + r * Math.sin(a2);
        const dx = x2 - x1;
        const dy = y2 - y1;
        const len = Math.hypot(dx, dy);
        const ux = dx / len;
        const uy = dy / len;
        return (
          <line
            key={`edge-${st}`}
            x1={x1 + ux * (nodeR + 2)}
            y1={y1 + uy * (nodeR + 2)}
            x2={x2 - ux * (nodeR + 4)}
            y2={y2 - uy * (nodeR + 4)}
            stroke="#1d4ed8"
            strokeWidth="1.6"
            markerEnd="url(#diag-arrow-blue)"
          />
        );
      })}
      {states.map((st, i) => {
        const a = -Math.PI / 2 + (i * 2 * Math.PI) / 8;
        const x = cx + r * Math.cos(a);
        const y = cy + r * Math.sin(a);
        return (
          <g key={st}>
            <circle cx={x} cy={y} r={nodeR} fill="#eff6ff" stroke="#1e3a8a" strokeWidth="1.8" />
            <WireLabel x={x} y={y + 4} text={st} size={10.5} color="#1e3a8a" />
          </g>
        );
      })}
      <WireLabel x={cx} y={cy - 4} text="MOD-8" size={11} color="#475569" />
      <WireLabel x={cx} y={cy + 12} text="Down Counter" size={9.5} color="#64748b" />
    </SvgFrame>
  );
}

/** dld23-q9:9(c) — 3-bit Synchronous Down Counter Logic Diagram (D FFs) */
export function Dld23Q9cSyncDownD() {
  return (
    <SvgFrame
      title="3-Bit Synchronous Down Counter (D Flip-Flops)"
      caption="D0 = Q0', D1 = (Q1 ⊕ Q0)' (XNOR), D2 = Q2 ⊕ (Q1'Q0'). All FFs share a common clock."
      width={580}
      height={195}
    >
      {/* FF0 */}
      <FlipFlopBox x={34} y={48} title="FF0" leftTop="D0" rightTop="Q0" rightBot="Q0'" h={66} />
      <polyline points="98,100 116,100 116,26 16,26 16,74 34,74" fill="none" stroke="#475569" strokeWidth="1.3" />

      {/* XNOR -> FF1 */}
      <XnorGate x={150} y={66} size="sm" />
      <line x1={98} y1={74} x2={132} y2={74} stroke="#1d4ed8" strokeWidth="1.3" />
      <polyline points="132,74 132,58 148,58" fill="none" stroke="#1d4ed8" strokeWidth="1.3" />
      <polyline points="185,66 202,66 202,74 218,74" fill="none" stroke="#0f172a" strokeWidth="1.4" />
      <FlipFlopBox x={218} y={48} title="FF1" leftTop="D1" rightTop="Q1" rightBot="Q1'" h={66} />
      <polyline points="282,74 294,74 294,20 128,20 128,74 148,74" fill="none" stroke="#059669" strokeWidth="1.2" strokeDasharray="3 2" />

      {/* AND(Q1', Q0') -> XOR with Q2 -> FF2 */}
      <AndGate x={326} y={102} size="sm" />
      <polyline points="98,100 310,100 310,94 326,94" fill="none" stroke="#475569" strokeWidth="1.2" />
      <polyline points="282,100 326,110" fill="none" stroke="#475569" strokeWidth="1.2" />
      <XorGate x={386} y={76} size="sm" />
      <polyline points="353,102 372,102 372,84 384,84" fill="none" stroke="#0f172a" strokeWidth="1.3" />
      <polyline points="415,76 436,76 436,74 452,74" fill="none" stroke="#0f172a" strokeWidth="1.4" />

      <FlipFlopBox x={452} y={48} title="FF2" leftTop="D2" rightTop="Q2" rightBot="Q2'" h={66} />
      <line x1={516} y1={74} x2={554} y2={74} stroke="#1d4ed8" strokeWidth="1.8" markerEnd="url(#diag-arrow-blue)" />
      <Dot x={534} y={74} color="#1d4ed8" />
      <polyline points="534,74 534,14 370,14 370,68 384,68" fill="none" stroke="#1d4ed8" strokeWidth="1.2" strokeDasharray="3 2" />
      <WireLabel x={568} y={78} text="Q2" color="#1d4ed8" size={11} />

      {/* Common clock */}
      <WireLabel x={22} y={168} text="CLK" anchor="end" size={10} color="#dc2626" />
      <line x1={26} y1={164} x2={440} y2={164} stroke="#dc2626" strokeWidth="1.4" />
      {[34, 218, 452].map((x) => (
        <g key={x}>
          <polyline points={`${x - 10},164 ${x - 10},81 ${x},81`} fill="none" stroke="#dc2626" strokeWidth="1.3" />
          <Dot x={x - 10} y={164} color="#dc2626" />
        </g>
      ))}
    </SvgFrame>
  );
}

/** pyq19a-q10:10(c) — 3-bit Synchronous Up Counter using T Flip-Flops */
export function Dld3BitSyncUpT() {
  return (
    <SvgFrame
      title="3-Bit Synchronous Up Counter (T Flip-Flops)"
      caption="T0 = 1, T1 = Q0, T2 = Q1·Q0. Common CLK toggles all flip-flops synchronously."
      width={540}
      height={175}
    >
      <WireLabel x={48} y={66} text="'1'" anchor="end" size={10} color="#059669" />
      <line x1={52} y1={62} x2={76} y2={62} stroke="#059669" strokeWidth="1.6" />
      <FlipFlopBox x={76} y={36} title="FF0" leftTop="T0" rightTop="Q0" h={62} />

      <polyline points="140,62 222,62" fill="none" stroke="#1d4ed8" strokeWidth="1.5" />
      <Dot x={182} y={62} color="#1d4ed8" />
      <FlipFlopBox x={222} y={36} title="FF1" leftTop="T1" rightTop="Q1" h={62} />

      <AndGate x={320} y={56} size="sm" />
      <polyline points="182,62 182,22 308,22 308,48 320,48" fill="none" stroke="#1d4ed8" strokeWidth="1.3" />
      <polyline points="286,62 320,62" fill="none" stroke="#059669" strokeWidth="1.4" />
      <line x1={349} y1={56} x2={384} y2={56} stroke="#0f172a" strokeWidth="1.5" />
      <polyline points="384,56 384,62 396,62" fill="none" stroke="#0f172a" strokeWidth="1.5" />

      <FlipFlopBox x={396} y={36} title="FF2" leftTop="T2" rightTop="Q2" h={62} />
      <line x1={460} y1={62} x2={504} y2={62} stroke="#059669" strokeWidth="1.8" markerEnd="url(#diag-arrow-green)" />
      <WireLabel x={520} y={66} text="Q2" color="#059669" size={11} />

      <WireLabel x={52} y={146} text="CLK" anchor="end" size={10} color="#dc2626" />
      <line x1={58} y1={142} x2={384} y2={142} stroke="#dc2626" strokeWidth="1.4" />
      {[76, 222, 396].map((x) => (
        <g key={x}>
          <polyline points={`${x - 10},142 ${x - 10},67 ${x},67`} fill="none" stroke="#dc2626" strokeWidth="1.3" />
          <Dot x={x - 10} y={142} color="#dc2626" />
        </g>
      ))}
    </SvgFrame>
  );
}
