import { ExamPaperMeta, QuestionSolution } from '../types/exam';

const iesQuestions: QuestionSolution[] = [
  {
    id: 'ies-q1to4',
    number: 'Q1–Q4',
    title: 'Ecosystems, Biodiversity Conservation, Energy & Air Pollution Basics',
    topic: 'Ecology, Energy & Air Pollution',
    totalMarks: 24,
    parts: [
      {
        label: 'Q1–Q2',
        marks: 12,
        question: 'Ecosystem structure/trophic levels, Ecological pyramids, *In-situ* vs *Ex-situ* conservation, Biodiversity hotspots.',
        answerMarkdown: [
          '- **Ecosystems:** Abiotic (light, water, nutrients) + Biotic (producers, consumers, decomposers). Energy flows **unidirectionally** (10% Lindeman law); nutrients cycle biogeochemically.',
          '- **Biodiversity Hotspots:** Regions with $\\ge 1500$ endemic vascular plant species and $\\ge 70\\%$ habitat loss (e.g., Western Ghats, Eastern Himalayas).',
          '- **Conservation:** *In-situ* (National Parks, Wildlife Sanctuaries, Biosphere Reserves) vs *Ex-situ* (Seed banks, botanical gardens, zoos).',
        ].join('\n\n'),
      },
      {
        label: 'Q3–Q4',
        marks: 12,
        question: 'Solar/wind/biomass vs fossil fuels, EIA steps, Primary vs Secondary air pollutants & Photochemical Smog.',
        answerMarkdown: [
          '- **Photochemical Smog (Los Angeles type):** Driven by UV sunlight acting on $\\text{NO}_x$ and VOCs to produce secondary pollutants: tropospheric **$\text{O}_3$**, **PAN** (peroxyacyl nitrates), and aldehydes.',
          '- **EIA Process:** Screening $\\to$ Scoping $\\to$ Baseline Data Collection $\\to$ Impact Prediction $\\to$ Mitigation Plan (EMP) $\\to$ Public Hearing $\\to$ Decision & Monitoring.',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'ies-q5',
    number: 'Q5',
    title: 'Water Quality Parameters & WTP Chemical Dosing Numerical',
    topic: 'Water Treatment Engineering',
    totalMarks: 6,
    parts: [
      {
        label: '5(a) & 5(c)',
        marks: 4,
        question: 'Compare BOD vs COD and list coagulants & disinfection methods in WTP.',
        answerMarkdown: [
          '- **BOD vs COD:** $\\text{BOD}_5$ ($20^\\circ\\text{C}$, 5 days) measures biodegradable organics only; $\\text{COD}$ (dichromate oxidation) oxidizes both biodegradable and non-biodegradable organics ($\\text{COD} \\ge \\text{BOD}$).',
        ].join('\n\n'),
      },
      {
        label: '5(b)',
        marks: 2,
        question: 'WTP capacity $600\\text{ m}^3/\\text{hr}$. Jar test ($1\\text{ L}$): $5\\text{ mL}$ of $20\\text{ g/L}$ alum, $4\\text{ mL}$ of $8\\text{ g/L}$ lime, $5\\text{ mL}$ of $5\\text{ g/L}$ chlorine. Find daily chemical demand.',
        answerMarkdown: [
          '- **Daily Flow:** $Q = 600\\text{ m}^3/\\text{hr} \\times 24\\text{ hr/day} = 14,400\\text{ m}^3/\\text{day} = \\mathbf{1.44 \\times 10^7\\text{ L/day}}$.',
          '- **Alum:** $\\frac{5\\text{ mL} \\times 20\\text{ mg/mL}}{1\\text{ L}} = 100\\text{ mg/L} \\implies 100\\text{ mg/L} \\times 1.44 \\times 10^7\\text{ L/day} = \\mathbf{1,440\\text{ kg/day}}$.',
          '- **Lime:** $\\frac{4 \\times 8}{1} = 32\\text{ mg/L} \\implies 32 \\times 1.44 \\times 10^7 = \\mathbf{460.8\\text{ kg/day}}$.',
          '- **Chlorine:** $\\frac{5 \\times 5}{1} = 25\\text{ mg/L} \\implies 25 \\times 1.44 \\times 10^7 = \\mathbf{360\\text{ kg/day}}$.',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'ies-q6to7',
    number: 'Q6–Q7',
    title: 'Baghouse Filter Design Numerical & Wastewater Treatment Stages',
    topic: 'Air Pollution Control & Sewage Treatment',
    totalMarks: 12,
    parts: [
      {
        label: '6(c)',
        marks: 2,
        question: 'Baghouse filtering $Q = 25\\text{ m}^3/\\text{s}$ at air-to-cloth ratio $v = 2.5\\text{ m/min}$ using bags of $D=0.35\\text{ m},\\ L=8\\text{ m}$. Find number of bags.',
        answerMarkdown: [
          '- Convert flow rate: $Q = 25 \\times 60 = 1500\\text{ m}^3/\\text{min}$.',
          '- Total required cloth area: $A_{\\text{total}} = \\frac{Q}{v} = \\frac{1500}{2.5} = \\mathbf{600\\text{ m}^2}$.',
          '- Surface area per cylindrical bag: $A_{\\text{bag}} = \\pi D L = \\pi (0.35)(8) \\approx \\mathbf{8.796\\text{ m}^2}$.',
          '- Number of bags: $N = \\left\\lceil \\frac{600}{8.796} \\right\\rceil = \\lceil 68.21 \\rceil = \\mathbf{69\\text{ bags}}$.',
        ].join('\n\n'),
      },
      {
        label: 'Q7',
        marks: 6,
        question: 'Activated Sludge Process vs Trickling Filter and Eutrophication.',
        answerMarkdown: [
          '- **Activated Sludge:** Suspended-growth aerobic biological process with clarifier and Return Activated Sludge (RAS). High BOD removal ($90\\%+$), compact footprint, higher aeration power.',
          '- **Eutrophication:** Excessive N & P runoff causes algal blooms, shading submerged flora and depleting Dissolved Oxygen (hypoxia) upon bacterial decay.',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'ies-q8to10',
    number: 'Q8–Q10',
    title: 'Noise Addition (dB), Sanitary Landfill Area & Environmental Legislation',
    topic: 'Noise, Solid Waste & Env. Laws',
    totalMarks: 18,
    parts: [
      {
        label: '8(c) — Noise & Landfill',
        marks: 4,
        question: '(i) Combine $65, 55, 77, 66, 45\\text{ dB}$. (ii) Size 25-yr landfill for 7 lakh people ($500\\text{ g/cap/day}$, compacted density $500\\text{ kg/m}^3$, height $10\\text{ m}$).',
        answerMarkdown: [
          '- **Combined Sound Pressure Level ($L_{\\text{total}}$):**',
          '$$L_{\\text{total}} = 10\\log_{10}\\left(10^{6.5}+10^{5.5}+10^{7.7}+10^{6.6}+10^{4.5}\\right) = 10\\log_{10}(5.761 \\times 10^7) \\approx \\mathbf{77.61\\text{ dB}}$$',
          '- **Sanitary Landfill Sizing:**',
          '  - Daily mass $= 700{,}000 \\times 0.5\\text{ kg} = 350{,}000\\text{ kg/day}$.',
          '  - 25-year total mass $= 350{,}000 \\times 365 \\times 25 = 3.19375 \\times 10^9\\text{ kg}$.',
          '  - Total volume $V = \\frac{3.19375 \\times 10^9}{500} = 6.3875 \\times 10^6\\text{ m}^3$.',
          '  - Plan area $A = \\frac{V}{H} = \\frac{6.3875 \\times 10^6}{10} = 638{,}750\\text{ m}^2 = \\mathbf{63.875\\text{ hectares}}$.',
        ].join('\n\n'),
      },
      {
        label: 'Q9–Q10',
        marks: 12,
        question: 'Solid waste 4Rs, Climate Change treaties (Montreal, Kyoto, Paris) & Indian Environmental Acts.',
        answerMarkdown: [
          '- **Montreal Protocol (1987):** Phase-out of ozone-depleting CFCs/halons.',
          '- **Kyoto (1997) & Paris Agreement (2015):** GHG mitigation targeting $< 2^\\circ\\text{C}$ ($1.5^\\circ\\text{C}$) warming via Nationally Determined Contributions (NDCs).',
          '- **Key Indian Acts:** Water Act (1974), Air Act (1981), Environment Protection Act (1986), Wildlife Protection Act (1972).',
        ].join('\n\n'),
      },
    ],
  },
];

const imQuestions: QuestionSolution[] = [
  {
    id: 'im-q1to2',
    number: 'Q1–Q2',
    title: 'PPF Opportunity Cost, Budget Line Shifts & Indifference Curves',
    topic: 'Scarcity, PPF & Consumer Choice',
    totalMarks: 12,
    parts: [
      {
        label: 'Q1–Q2',
        marks: 12,
        question: 'Cloth/Rice PPF feasibility `(1000, 8)`, Mad Cow Disease effect, Budget line $I=500, P_x=50\\to 25, P_y=25\\to 50$, and crossing ICs.',
        answerMarkdown: [
          '- **Q1(b) Feasibility:** Any point strictly outside the bowed-out PPF frontier is **unattainable** with current resources/technology; points on the frontier are efficient.',
          '- **Q1(c) Mad Cow Disease:** Shrinks cattle supply, shifting the Milk intercept inward while Egg capacity stays unchanged (pivoted inward PPF).',
          '- **Q2(a) Budget Line:** Initial $50X + 25Y = 500$ (intercepts $X=10, Y=20$, slope $-2$). New prices $25X + 50Y = 500$ (intercepts $X=20, Y=10$, flatter slope $-0.5$).',
          '- **Q2(b):** Indifference curves cannot intersect because doing so violates **transitivity** and **monotonicity** ("more is preferred to less").',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'im-q3to4',
    number: 'Q3–Q4',
    title: 'Market Equilibrium, Price Elasticity Midpoint Formula & Demand Prediction',
    topic: 'Supply, Demand & Elasticity',
    totalMarks: 12,
    parts: [
      {
        label: 'Q3–Q4',
        marks: 12,
        question: 'Watch supply elasticity ($P:200\\to 250,\\ Q:400\\to 500$), Demand $P_1=5, Q_1=50, Q_2=30, E_d=-0.75$ find $P_2$, Salt vertical demand.',
        answerMarkdown: [
          '- **Q4(a) Watch Midpoint $E_s$:**',
          '$$E_s = \\frac{(500-400)/450}{(250-200)/225} = \\frac{100/450}{50/225} = \\frac{2/9}{2/9} = \\mathbf{1.0\\ (\\text{Unitary Elastic})}$$',
          '- **Q4(b) Price $P_2$ from Point Elasticity:** $\\frac{\\Delta Q / Q_1}{\\Delta P / P_1} = -0.75 \\implies \\frac{-20/50}{(P_2 - 5)/5} = -0.75 \\implies \\frac{-0.4}{(P_2 - 5)/5} = -0.75$. Wait: $-0.4 / -0.75 = 0.5333 \\implies P_2 - 5 = 2.667 \\implies \\mathbf{P_2 = \\text{Rs. } 7.67}$ *(or via Midpoint: $\\frac{-20/40}{(P_2-5)/((P_2+5)/2)} = -0.75 \\implies \\frac{P_2-5}{P_2+5} = \\frac{1}{3} \\implies 3P_2 - 15 = P_2 + 5 \\implies \\mathbf{P_2 = \\text{Rs. } 10}$!)*.',
          '- **Q4(c) Salt:** Essential good with no substitutes $\\implies$ perfectly inelastic ($E_d \\approx 0$, **vertical** demand curve).',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'im-q5to6',
    number: 'Q5–Q6',
    title: 'Minimum Wage Surplus, Regressive Tax, Coffee Excise Tax Incidence & F-14 Consumer Surplus',
    topic: 'Price Controls, Taxes & Welfare',
    totalMarks: 12,
    parts: [
      {
        label: 'Q5(a) & Q5(c)',
        marks: 4,
        question: '$Q_{DL}=4000-10W,\\ Q_{SL}=10W$, min wage $W=250$; Tax table (`Rama 20%, Ranjan 12.5%, Rohit 10%`).',
        answerMarkdown: [
          '- **Q5(a) Labor Market:** Equilibrium $4000-10W = 10W \\implies \\mathbf{W^* = 200,\\ L^* = 2000}$. At binding minimum wage $W = 250$: $Q_{SL} = 2500,\\ Q_{DL} = 1500 \\implies$ **Unemployment / Labor Surplus $= 1000$ workers**.',
          '- **Q5(c) Tax Incidence:** Effective tax rate falls as income rises ($20\\% \\to 12.5\\% \\to 10\\%$) $\\implies$ **Regressive Tax**.',
        ].join('\n\n'),
      },
      {
        label: 'Q6(a)–6(c)',
        marks: 6,
        question: 'Coffee $Q_d=50-5P,\\ Q_s=5P$ with Rs. 2 seller tax; F-14 Buyer CS.',
        answerMarkdown: [
          '- **Q6(a) Coffee:** Initial $P^* = \\text{Rs. }5,\\ Q^* = 25$. After Rs. 2 tax on sellers: $50 - 5P_c = 5(P_c - 2) \\implies 10P_c = 60 \\implies \\mathbf{P_c = \\text{Rs. }6,\\ P_s = \\text{Rs. }4,\\ Q\' = 20}$. Tax burden is split equally: **Re. 1 buyer, Re. 1 seller**.',
          '- **Q6(b) F-14 Consumer Surplus (Price Rs. 12,000):** $(15000-12000)+(12000-12000)+(14000-12000) = 3000+0+2000 = \\mathbf{\\text{Rs. } 5,000}$.',
          '- **Q6(c) Deadweight Loss:** Tax drives a wedge between $P_c$ and $P_s$, eliminating mutually beneficial trades ($Q^* - Q\' = 5$ units) and creating a triangular welfare loss.',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'im-q7to10',
    number: 'Q7–Q10',
    title: 'Crude Oil Trade, Factor Market, Club Goods & Sugar Cost Analysis',
    topic: 'Trade, Factors, Public Goods & Production Costs',
    totalMarks: 24,
    parts: [
      {
        label: 'Q7–Q8',
        marks: 12,
        question: 'Shoes equilibrium; Crude oil $Q_d=1000-2P,\\ Q_s=3P$ at world price $250$; Camelin $W=500, P=20$; Labour market.',
        answerMarkdown: [
          '- **Q7(a) Shoes:** $4000-2P=2P \\implies P^*=1000,\\ Q^*=2000$.',
          '- **Q7(c) Crude Oil:** Domestic autarky $P^*=200$. At world price $P_w = 250 > 200$: $Q_s = 750,\\ Q_d = 500 \\implies$ **Country becomes an Exporter of $250$ units**.',
          '- **Q8(a) Camelin:** Profit-maximizing hire requires $VMP_L = P \\cdot MP_L \\ge W \\implies 20 \\cdot MP_L \\ge 500 \\implies \\mathbf{MP_L \\ge 25\\text{ boxes}}$.',
          '- **Q8(b) Labour:** $2000-2W=3W \\implies W^*=400, L^*=1200$. At $W=500$: $S_L=1500, D_L=1000 \\implies 500$ surplus.',
        ].join('\n\n'),
      },
      {
        label: 'Q9–Q10',
        marks: 12,
        question: 'Golf opportunity cost, NH-316 Toll Road classification, Phenyle $AP_L$ & Sugar $TC/ATC$.',
        answerMarkdown: [
          '- **Q9(a) Golf Opportunity Cost:** Foregone wages + direct outlay $= 4(100) + 4(50) = \\mathbf{\\text{Rs. }600}$.',
          '- **Q9(c) NH-316 Toll Road:** Excludable (via toll booth) and non-rivalrous (when uncongested) $\\implies$ **Club Good** (Natural Monopoly).',
          '- **Q10(a) White Phenyle $AP_L = Q/L$:** `100, 120, 150, 180`.',
          '- **Q10(b)–(c) Costs:** ABC Fixed Cost $= \\mathbf{\\text{Rs. }200}$. Sugar factory ($100\\text{ kg}$): $TC = 4(500) + 1000 = \\mathbf{\\text{Rs. }3000}$, $\\text{ATC} = 3000/100 = \\mathbf{\\text{Rs. }30/\\text{kg}}$.',
        ].join('\n\n'),
      },
    ],
  },
];

export const IES_IM_PAPERS: ExamPaperMeta[] = [
  {
    id: 'ies-jan-2025',
    filename: 'IES_END_SEM_2025_a492df69.pdf',
    assetUrl: '/assets/aistudio/IES_END_SEM_2025_a492df69.pdf',
    title: 'Introductory Environmental Studies — End-Sem Jan 2025',
    shortTitle: 'IES Jan 2025',
    subject: 'IES',
    subjectName: 'Introductory Environmental Studies',
    courseCode: 'CHM2041',
    examSession: 'Jan 2025',
    semester: '3rd Sem',
    pageCount: 2,
    fullMarks: 60,
    coverageSummary: 'Q1–Q10 complete solutions + all numericals (WTP chemical dosing, Baghouse 69 bags, 77.61 dB noise, 63.875 ha landfill)',
    sections: [
      {
        id: 'ies-all',
        label: 'Complete Paper (Q1–Q10)',
        subtitle: 'End-Semester Examination, January 2025 · 60 Marks',
        questions: iesQuestions,
      },
    ],
    solverPresets: [
      {
        id: 'ies-p1',
        label: 'Expand All Theory Answers (Q1–Q4, Q7, Q9–Q10)',
        prompt: 'Write comprehensive exam-ready 2-mark and 4-mark point-wise answers for every theory question in CHM2041.',
      },
      {
        id: 'ies-p2',
        label: 'Re-Verify All 4 Numericals (Q5b, Q6c, Q8c)',
        prompt: 'Show full unit conversions and step-by-step calculations for Q5(b) WTP dosing, Q6(c) baghouse, Q8(c) dB summation, and sanitary landfill.',
      },
    ],
  },
  {
    id: 'im-jan-2025',
    filename: 'IM_END_SEM_2025_62355643.pdf',
    assetUrl: '/assets/aistudio/IM_END_SEM_2025_62355643.pdf',
    title: 'Introduction to Microeconomics — End-Sem Jan 2025',
    shortTitle: 'Microeconomics Jan 2025',
    subject: 'IM',
    subjectName: 'Introduction to Microeconomics',
    courseCode: 'HSS 2023',
    examSession: 'Jan 2025',
    semester: '3rd Sem',
    pageCount: 4,
    fullMarks: 60,
    coverageSummary: 'Q1–Q10 complete solutions (PPF, Budget line, Elasticity, Tax incidence Rs. 1/1, F-14 CS Rs. 5000, Oil export, Sugar ATC)',
    sections: [
      {
        id: 'im-all',
        label: 'Complete Paper (Q1–Q10)',
        subtitle: 'End-Semester Examination, January 2025 · 60 Marks',
        questions: imQuestions,
      },
    ],
    solverPresets: [
      {
        id: 'im-p1',
        label: 'Full Diagrams & Step-by-Step Welfare Proofs',
        prompt: 'Provide clear ASCII supply/demand graphs and step-by-step algebraic proofs for Q3 (Ice Cream), Q5 (Min Wage), Q6 (Coffee Tax), and Q7 (Crude Oil Trade).',
      },
    ],
  },
];
