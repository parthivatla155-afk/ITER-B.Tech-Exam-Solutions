import { ExamPaperMeta, QuestionSolution } from '../types/exam';

const ps2025Questions: QuestionSolution[] = [
  {
    id: 'ps25-q1',
    number: 'Q1',
    title: 'Sample Mean/Variance, Contingency Conditional Probability & Hypergeometric Draw',
    topic: 'Descriptive Stats & Probability',
    totalMarks: 6,
    parts: [
      {
        label: '1(a)',
        marks: 2,
        question: 'Find the sample mean and variance of `8, 8, 15, 12, 10, 14`.',
        answerMarkdown: [
          '- $n = 6$, $\\sum x_i = 8+8+15+12+10+14 = 67$, $\\sum x_i^2 = 64+64+225+144+100+196 = 793$.',
          '- **Mean:** $\\bar{x} = \\frac{67}{6} \\approx \\mathbf{11.167}$.',
          '- **Sample Variance:** $s^2 = \\frac{793 - 67^2/6}{6-1} = \\frac{44.8333}{5} = \\mathbf{8.967}$ *(population $\\sigma^2 = 7.472$)*.',
        ].join('\n\n'),
      },
      {
        label: '1(b)',
        marks: 2,
        question: 'From the 200-adult contingency table (`M: 38, 28, 22; F: 45, 50, 17`), find $P(\\text{Male} \\mid \\text{Secondary})$.',
        answerMarkdown: [
          '- Adults with Secondary education: $28 + 50 = 78$.',
          '- Male & Secondary: $28$.',
          '$$P(\\text{Male} \\mid \\text{Secondary}) = \\frac{28}{78} = \\frac{14}{39} \\approx \\mathbf{0.359}$$',
        ].join('\n\n'),
      },
      {
        label: '1(c)',
        marks: 2,
        question: '20 fuses contain 5 defective. Two are drawn without replacement; find $P(\\text{both non-defective})$.',
        answerMarkdown: [
          '$$P = \\frac{15}{20} \\times \\frac{14}{19} = \\frac{\\binom{15}{2}}{\\binom{20}{2}} = \\frac{105}{190} = \\frac{21}{38} \\approx \\mathbf{0.5526}$$',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'ps25-q2',
    number: 'Q2',
    title: 'Total Probability, Bayes’ Theorem & Continuous PDF Normalization',
    topic: 'Bayes Rule & Continuous RV',
    totalMarks: 6,
    parts: [
      {
        label: '2(a)–2(b)',
        marks: 4,
        question: 'Plans $B_1(30\\%, 3\\%\\text{ def}), B_2(30\\%, 5\\%\\text{ def}), B_3(40\\%, 2\\%\\text{ def})$. Find $P(D)$ and $P(B_1\\mid D)$.',
        answerMarkdown: [
          '- **2(a) Total Probability:** $P(D) = 0.30(0.03) + 0.30(0.05) + 0.40(0.02) = 0.009 + 0.015 + 0.008 = \\mathbf{0.032}$.',
          '- **2(b) Bayes’ Rule:** $P(B_1 \\mid D) = \\frac{0.009}{0.032} = \\frac{9}{32} = \\mathbf{0.28125}$.',
        ].join('\n\n'),
      },
      {
        label: '2(c)',
        marks: 2,
        question: 'Find $k$ for $f(x) = k x^{-4},\\ x > 1$ ($0$ otherwise).',
        answerMarkdown: [
          '$$\\int_1^{\\infty} k x^{-4}\\,dx = k\\left[\\frac{x^{-3}}{-3}\\right]_1^{\\infty} = \\frac{k}{3} = 1 \\implies \\mathbf{k = 3}$$',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'ps25-q3',
    number: 'Q3',
    title: 'Continuous Marginal Density, Discrete Joint Expectations & Conditional Prob.',
    topic: 'Joint Distributions',
    totalMarks: 6,
    parts: [
      {
        label: '3(a)',
        marks: 2,
        question: 'Find marginal PDF of $X$ for $f(x,y) = 10xy^2,\\ 0 < x < y < 1$.',
        answerMarkdown: [
          '$$f_X(x) = \\int_x^1 10 x y^2\\,dy = 10x \\left[\\frac{y^3}{3}\\right]_x^1 = \\mathbf{\\frac{10}{3} x(1 - x^3)}, \\quad 0 < x < 1$$',
        ].join('\n\n'),
      },
      {
        label: '3(b)–3(c)',
        marks: 4,
        question: 'From discrete joint table (`x in {2,4}`, `y in {1,3,5}`), compute $E(X), E(Y)$, and $P(Y\\le 3 \\mid X=2)$.',
        answerMarkdown: [
          '- Marginals: $P(X=2) = 0.10+0.20+0.10 = 0.40$, $P(X=4) = 0.60 \\implies E(X) = 2(0.4)+4(0.6) = \\mathbf{3.2}$.',
          '- Marginals: $P(Y=1)=0.25,\\ P(Y=3)=0.50,\\ P(Y=5)=0.25 \\implies E(Y) = 1(0.25)+3(0.5)+5(0.25) = \\mathbf{3.0}$.',
          '- $P(Y \\le 3 \\mid X=2) = \\frac{0.10+0.20}{0.40} = \\mathbf{0.75}$.',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'ps25-q4',
    number: 'Q4',
    title: 'Linear Expectations, Independent Combination & Chebyshev’s Bound',
    topic: 'Expectation & Variance',
    totalMarks: 6,
    parts: [
      {
        label: '4(a)–4(c)',
        marks: 6,
        question: 'Compute $E(2X+5)$ for $x\\in\\{1,3,5\\}$; mean/variance of $Z=2X-Y$; Chebyshev lower bound on $P(5<X<15)$.',
        answerMarkdown: [
          '- **4(a):** $E(X) = 1(0.3)+3(0.2)+5(0.5) = 3.4 \\implies E(2X+5) = 2(3.4)+5 = \\mathbf{11.8}$.',
          '- **4(b):** $E(Z) = 2(5)-20 = \\mathbf{-10}$; $\\text{Var}(Z) = 2^2(2^2) + (-1)^2(3^2) = 16 + 9 = \\mathbf{25}$.',
          '- **4(c):** $\\mu=10, \\sigma=2$, interval $(5,15)$ is $|X-10| < 5 = 2.5\\sigma \\implies P(5<X<15) \\ge 1 - \\frac{1}{2.5^2} = \\mathbf{0.84}$.',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'ps25-q5',
    number: 'Q5',
    title: 'Poisson Typo Probabilities, Binomial Defects & Multinomial Travel',
    topic: 'Discrete Distributions',
    totalMarks: 6,
    parts: [
      {
        label: '5(a)–5(c)',
        marks: 6,
        question: 'Poisson $\\lambda=2$, $P(X\\le 4)$; Binomial $n=10,p=0.05$, $P(X\\ge 3)$; Multinomial $(0.5,0.3,0.2), n=10$.',
        answerMarkdown: [
          '- **5(a):** $P(X\\le 4) = e^{-2}\\left(1 + 2 + 2 + \\frac{4}{3} + \\frac{2}{3}\\right) = 7e^{-2} \\approx \\mathbf{0.9473}$.',
          '- **5(b):** $P(X\\ge 3) = 1 - \\sum_{k=0}^2 \\binom{10}{k}(0.05)^k(0.95)^{10-k} \\approx 1 - (0.5987+0.3151+0.0746) = \\mathbf{0.0115}$.',
          '- **5(c):** $\\frac{10!}{3!\\,5!\\,2!}(0.5)^3(0.3)^5(0.2)^2 = 2520 \\times 0.125 \\times 0.00243 \\times 0.04 = \\mathbf{0.0306}$.',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'ps25-q6',
    number: 'Q6',
    title: 'Geometric First Defective, Normal Median & Normal Approx to Dice Sums',
    topic: 'Geometric & Normal Distributions',
    totalMarks: 6,
    parts: [
      {
        label: '6(a)–6(c)',
        marks: 6,
        question: 'Geometric $p=0.2$ on 3rd trial; Normal $c$ for 50% tail; 180 rolls of pair of dice ($\\ge 25$ twelves).',
        answerMarkdown: [
          '- **6(a):** $P(X=3) = (0.8)^2(0.2) = \\mathbf{0.128}$.',
          '- **6(b):** By symmetry of $N(20, 4^2)$, $P(X > c) = 0.50 \\implies \\mathbf{c = 20}$.',
          '- **6(c):** $p = 1/36,\\ n=180 \\implies \\mu = 5,\\ \\sigma = \\sqrt{180(1/36)(35/36)} \\approx 2.205$. $z = \\frac{24.5 - 5}{2.205} \\approx 8.84 \\implies P(X \\ge 25) \\approx \\mathbf{0}$ ($< 10^{-18}$).',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'ps25-q7',
    number: 'Q7',
    title: 'Conditional Uniform, Gamma Waiting Time & Change-of-Variable PDF',
    topic: 'Continuous Distributions & Transformations',
    totalMarks: 6,
    parts: [
      {
        label: '7(a)–7(c)',
        marks: 6,
        question: '$U(0,5)$ conditional prob; Gamma $\\mu=6, \\sigma^2=12$ $P(X<10)$; PDF of $Y=4X^2$ for $f(x)=2x\\ (0<x<1)$.',
        answerMarkdown: [
          '- **7(a):** $P(X\\le 4 \\mid X\\ge 2) = \\frac{P(2\\le X\\le 4)}{P(X\\ge 2)} = \\frac{2/5}{3/5} = \\mathbf{\\frac{2}{3}}$.',
          '- **7(b):** $\\alpha\\beta = 6,\\ \\alpha\\beta^2 = 12 \\implies \\beta = 2,\\ \\alpha = 3$ (Erlang-3). $P(X<10) = 1 - e^{-5}\\left(1 + 5 + \\frac{25}{2}\\right) = 1 - 18.5 e^{-5} \\approx \\mathbf{0.8753}$.',
          '- **7(c):** $y = 4x^2 \\implies x = \\frac{\\sqrt{y}}{2},\\ \\frac{dx}{dy} = \\frac{1}{4\\sqrt{y}}$. Hence $f_Y(y) = 2\\left(\\frac{\\sqrt{y}}{2}\\right)\\cdot\\frac{1}{4\\sqrt{y}} = \\mathbf{\\frac{1}{4}}$ for $0 < y < 4$ ($Y \\sim U(0,4)$!).',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'ps25-q8',
    number: 'Q8',
    title: 'Poisson MGF, Binomial MLE & 96% Confidence Interval for $\\mu$',
    topic: 'MGF, MLE & Interval Estimation',
    totalMarks: 6,
    parts: [
      {
        label: '8(a)–8(c)',
        marks: 6,
        question: 'Derive Poisson MGF; MLE of $p$ for Binomial($k,p$) sample; 96% CI for bulb life ($\\sigma=40, n=30, \\bar{x}=780$).',
        answerMarkdown: [
          '- **8(a) Poisson MGF:** $M_X(t) = \\sum_{x=0}^{\\infty} e^{tx}\\frac{e^{-\\lambda}\\lambda^x}{x!} = e^{-\\lambda} \\sum_{x=0}^{\\infty} \\frac{(\\lambda e^t)^x}{x!} = \\mathbf{\\exp\\{\\lambda(e^t - 1)\\}}$.',
          '- **8(b) Binomial MLE:** $\\ln L(p) = C + (\\sum x_i)\\ln p + (kn - \\sum x_i)\\ln(1-p)$. Setting $\\frac{d\\ln L}{dp} = 0$ yields $\\mathbf{\\hat{p} = \\frac{\\sum_{i=1}^n x_i}{kn}}$.',
          '- **8(c) 96% CI:** $z_{0.02} = 2.054$. $\\text{CI} = 780 \\pm 2.054\\frac{40}{\\sqrt{30}} = 780 \\pm 15.00 = \\mathbf{(765.00,\\ 795.00)}$.',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'ps25-q9',
    number: 'Q9',
    title: '98% Variance CI, 95% $t$-Interval for $\\mu$ & One-Sided Mean Hypothesis Test',
    topic: 'Confidence Intervals & Hypothesis Testing',
    totalMarks: 6,
    parts: [
      {
        label: '9(a)–9(c)',
        marks: 6,
        question: '98% CI for $\\sigma^2$ ($n=20, s^2=16$); 95% CI for sample `9.8..9.6`; test $H_0: \\mu=5.5$ vs $H_1: \\mu<5.5$ ($n=64, \\bar{x}=5.23, s=0.24$).',
        answerMarkdown: [
          '- **9(a) 98% CI for $\\sigma^2$ ($df=19$):** $\\chi^2_{0.01,19}=36.191,\\ \\chi^2_{0.99,19}=7.633$. $\\left(\\frac{19\\times 16}{36.191},\\ \\frac{19\\times 16}{7.633}\\right) = \\mathbf{(8.40,\\ 39.83)}$.',
          '- **9(b) 95% CI ($n=7,\\ df=6$):** $\\bar{x}=10.00,\\ s=0.2828,\\ t_{0.025,6}=2.447 \\implies 10.0 \\pm 0.262 = \\mathbf{(9.738,\\ 10.262)}$.',
          '- **9(c) Hypothesis Test ($\\alpha=0.05$):** $z/t = \\frac{5.23 - 5.5}{0.24/\\sqrt{64}} = \\frac{-0.27}{0.03} = \\mathbf{-9.00}$. Since $-9.00 < -1.67$, **reject $H_0$** (mean is significantly $< 5.5$).',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'ps25-q10',
    number: 'Q10',
    title: 'Pearson Correlation Coefficient & Linear Regression ($n=7$)',
    topic: 'Correlation & Regression',
    totalMarks: 6,
    parts: [
      {
        label: '10(a)–10(c)',
        marks: 6,
        question: 'For `x=[77,50,71,72,81,94,96]`, `y=[82,66,78,34,47,85,99]`, find $r$, regression line $Y$ on $X$, and $\\hat{y}(85)$.',
        answerMarkdown: [
          '- $\\sum x = 541\\ (\\bar{x}=77.286)$, $\\sum y = 491\\ (\\bar{y}=70.143)$, $S_{xx}=1455.43$, $S_{yy}=3174.86$, $S_{xy}=1231.71$.',
          '- **10(a) Correlation:** $r = \\frac{1231.71}{\\sqrt{1455.43\\times 3174.86}} = \\mathbf{0.573}$.',
          '- **10(b) Regression Line ($Y$ on $X$):** $b_1 = \\frac{1231.71}{1455.43} = 0.8463$, $b_0 = 70.143 - 0.8463(77.286) = 4.74 \\implies \\mathbf{\\hat{y} = 4.74 + 0.8463x}$.',
          '- **10(c) Prediction at $x=85$:** $\\hat{y}(85) = 4.74 + 0.8463(85) = \\mathbf{76.67}$.',
        ].join('\n\n'),
      },
    ],
  },
];

const ps2019Questions: QuestionSolution[] = [
  {
    id: 'ps19-q1to2',
    number: 'Q1–Q2',
    title: 'Sample Space Tree, Combinatorics, Oil Filter Prob. & Radar Trap Bayes',
    topic: 'Probability & Bayes Rule',
    totalMarks: 12,
    parts: [
      {
        label: '1(a)–1(c)',
        marks: 6,
        question: '3-ball tree `{RRR..BBB}`, 2 math books out of `(7M,3P,2C)`, and $P(\\text{filter}\\mid \\text{oil})$.',
        answerMarkdown: [
          '- **1(a):** 8 outcomes `{RRR, RRB, RBR, RBB, BRR, BRB, BBR, BBB}`.',
          '- **1(b):** $\\frac{\\binom{7}{2}\\binom{5}{2}}{\\binom{12}{4}} = \\frac{210}{495} = \\frac{14}{33} \\approx \\mathbf{0.4242}$.',
          '- **1(c):** $P(\\text{Filter} \\mid \\text{Oil}) = \\frac{0.14}{0.25} = \\mathbf{0.56}$.',
        ].join('\n\n'),
      },
      {
        label: '2(a)–2(c)',
        marks: 6,
        question: 'Radar traps $L_1..L_4$, $P(L_2 \\mid \\text{Ticket})$, and discrete uniform CDF $f(x)=1/4$.',
        answerMarkdown: [
          '- **2(a):** $P(T) = 0.4(0.2)+0.3(0.1)+0.2(0.5)+0.3(0.2) = \\mathbf{0.27}$.',
          '- **2(b):** $P(L_2 \\mid T) = \\frac{0.03}{0.27} = \\frac{1}{9} \\approx \\mathbf{0.1111}$.',
          '- **2(c):** $F(x) = 0\\ (x<0);\\ 0.25\\ (0\\le x<1);\\ 0.50\\ (1\\le x<2);\\ 0.75\\ (2\\le x<3);\\ 1\\ (x\\ge 3)$.',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'ps19-q3to5',
    number: 'Q3–Q5',
    title: 'PDF Normalization, Joint Variance, Chebyshev & Committee Combinatorics',
    topic: 'Random Variables & Discrete Models',
    totalMarks: 18,
    parts: [
      {
        label: '3(a)–3(c)',
        marks: 6,
        question: '$f(x)=k\\sqrt{x}$ ($0<x<1$), $F(x)=1-e^{-8x}$ ($<12$ min), and marginal of $e^{-(x+y)}$.',
        answerMarkdown: [
          '- **3(a):** $\\int_0^1 k\\sqrt{x}\\,dx = \\frac{2}{3}k = 1 \\implies \\mathbf{k = 3/2}$.',
          '- **3(b):** $f(x) = 8e^{-8x}\\ (x\\ge 0)$; $12\\text{ min} = 0.2\\text{ hr} \\implies P(X<0.2) = 1 - e^{-1.6} \\approx \\mathbf{0.7981}$.',
          '- **3(c):** $f_X(x) = \\int_0^\\infty e^{-x}e^{-y}\\,dy = \\mathbf{e^{-x}},\\ x>0$.',
        ].join('\n\n'),
      },
      {
        label: '4(a)–4(c)',
        marks: 6,
        question: '$P(X\\le 2\\mid Y=1)$, average dealer profit ($\\times \\$5000$), and variance of code errors.',
        answerMarkdown: [
          '- **4(a):** $P(X\\le 2\\mid Y=1) = \\frac{(1+2+3)/30}{(1+2+3+4)/30} = \\mathbf{0.6}$.',
          '- **4(b):** $E(X) = \\int_0^1 2x(1-x)\\,dx = 1/3 \\implies \\$5000/3 = \\mathbf{\\$1666.67}$.',
          '- **4(c):** $E(X)=4.11,\\ E(X^2)=17.63 \\implies \\text{Var}(X) = 17.63 - 4.11^2 = \\mathbf{0.7379}$.',
        ].join('\n\n'),
      },
      {
        label: '5(a)–5(c)',
        marks: 6,
        question: 'Chebyshev $P(|X-10|<3)$, Binomial at least 1 defective ($n=20, p=0.03$), committee of 4.',
        answerMarkdown: [
          '- **5(a):** $k = 3/2 = 1.5 \\implies P(|X-10|<3) \\ge 1 - \\frac{1}{1.5^2} = \\mathbf{5/9 \\approx 0.5556}$.',
          '- **5(b):** $1 - (0.97)^{20} \\approx \\mathbf{0.4562}$.',
          '- **5(c):** $\\frac{2\\cdot 3\\cdot 5\\cdot 2}{\\binom{12}{4}} = \\frac{60}{495} = \\frac{4}{33} \\approx \\mathbf{0.1212}$.',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'ps19-q6to7',
    number: 'Q6–Q7',
    title: 'Poisson Field Mice, Uniform, Normal Commute, Switch Failure & Discrete MGF',
    topic: 'Poisson, Normal, Exponential & MGF',
    totalMarks: 12,
    parts: [
      {
        label: '6(a)–6(c)',
        marks: 6,
        question: 'Poisson mice, Uniform $P(X>2.5\\mid X\\le 4)$, and Normal trip time $\\ge 30$ min.',
        answerMarkdown: [
          '- **6(a):** Per acre $\\lambda = 12/5 = 2.4 \\implies P(X<7) = \\sum_{k=0}^6 e^{-2.4}\\frac{2.4^k}{k!} \\approx \\mathbf{0.9884}$. *(If $\\lambda=12$ per acre: $\\approx 0.0458$.)*',
          '- **6(b):** $\\frac{4-2.5}{4-1} = \\mathbf{0.5}$.',
          '- **6(c):** $Z = \\frac{30-24}{3.8} = 1.579 \\implies P(X\\ge 30) = 1 - \\Phi(1.58) \\approx \\mathbf{0.0571}$.',
        ].join('\n\n'),
      },
      {
        label: '7(a)–7(c)',
        marks: 6,
        question: '400 coin tosses (185–210 heads), 100 switches ($\\beta=2$, $\\le 30$ fail), Discrete Uniform MGF.',
        answerMarkdown: [
          '- **7(a):** $\\mu=200, \\sigma=10$. Continuity correction: $z_1 = -1.55, z_2 = 1.05 \\implies \\Phi(1.05) - \\Phi(-1.55) = 0.8531 - 0.0606 = \\mathbf{0.7925}$.',
          '- **7(b):** $p = 1 - e^{-1/2} = 0.3935$. $\\mu = 39.35, \\sigma = 4.885$. $z = \\frac{30.5-39.35}{4.885} = -1.81 \\implies \\mathbf{0.0351}$.',
          '- **7(c):** Geometric series $\\frac{1}{k}\\sum_{x=1}^k (e^t)^x = \\frac{e^t(1 - e^{kt})}{k(1 - e^t)}$.',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'ps19-q8to10',
    number: 'Q8–Q10',
    title: 'Negative Binomial, Hypothesis Tests, $\\chi^2$ Goodness-of-Fit & Pollution Regression',
    topic: 'Inference, Chi-Square & Regression',
    totalMarks: 18,
    parts: [
      {
        label: '8(a)–8(c)',
        marks: 6,
        question: '7th student is 5th smartphone owner ($p=0.8$), death-age test, 98% height CI.',
        answerMarkdown: [
          '- **8(a) Negative Binomial:** $\\binom{6}{4}(0.8)^5(0.2)^2 = 15(0.32768)(0.04) = \\mathbf{0.1966}$.',
          '- **8(b):** $z = \\frac{71.8 - 70}{8.9/\\sqrt{100}} = \\mathbf{2.022} > 1.645 \\implies$ **Reject $H_0$** (mean lifespan $> 70$).',
          '- **8(c):** $174.5 \\pm 2.326\\frac{6.9}{\\sqrt{50}} = 174.5 \\pm 2.27 = \\mathbf{(172.23,\\ 176.77)\\text{ cm}}$.',
        ].join('\n\n'),
      },
      {
        label: '9(a)–9(c)',
        marks: 6,
        question: 'Test $\\sigma^2=36$ vs $<36$ ($n=20, s=4.51$); $\\chi^2$ uniform grades; Poisson MLE.',
        answerMarkdown: [
          '- **9(a):** $\\chi^2 = \\frac{19(4.51)^2}{36} = \\mathbf{10.735}$. Critical $\\chi^2_{0.95,19} = 10.117$. Since $10.735 > 10.117$, **fail to reject $H_0$**.',
          '- **9(b):** Expected $E_i=25$. $\\chi^2 = \\frac{(24-25)^2+(18-25)^2+(32-25)^2+(26-25)^2}{25} = \\frac{100}{25} = \\mathbf{4.0} < 7.815 \\implies$ **Uniform distribution holds**.',
          '- **9(c) Poisson MLE:** $\\mathbf{\\hat{\\mu} = \\bar{x} = \\frac{1}{n}\\sum_{i=1}^n x_i}$.',
        ].join('\n\n'),
      },
      {
        label: '10(a)–10(c)',
        marks: 6,
        question: 'Rainfall $x$ vs particulate $y$ correlation, regression line, and prediction at $x=4.8$.',
        answerMarkdown: [
          '- $\\bar{x} = 5.033,\\ \\bar{y} = 121.167,\\ S_{xx}=4.5533,\\ S_{yy}=228.833,\\ S_{xy}=-30.733$.',
          '- **10(a):** $r = \\frac{-30.733}{\\sqrt{4.5533 \\times 228.833}} = \\mathbf{-0.952}$.',
          '- **10(b):** $\\mathbf{\\hat{y} = 155.14 - 6.750 x}$.',
          '- **10(c):** $\\hat{y}(4.8) = 155.14 - 6.750(4.8) = \\mathbf{122.74\\ \\mu\\text{g/m}^3}$.',
        ].join('\n\n'),
      },
    ],
  },
];

export const PS_PAPERS: ExamPaperMeta[] = [
  {
    id: 'ps-jan-2025',
    filename: 'PS_endsem25_d0414aaf.pdf',
    assetUrl: '/assets/aistudio/PS_endsem25_d0414aaf.pdf',
    title: 'Probability & Statistics — End-Semester Jan 2025',
    shortTitle: 'P&S Jan 2025',
    subject: 'PS',
    subjectName: 'Probability & Statistics',
    courseCode: 'MTH 2002',
    examSession: 'Jan 2025',
    semester: '3rd Sem',
    pageCount: 3,
    fullMarks: 60,
    coverageSummary: 'Q1–Q10 complete numerical solutions (Bayes, Joint PDFs, Erlang-3, MLE, CIs, Hypothesis Tests & Regression)',
    sections: [
      {
        id: 'ps25-all',
        label: 'Complete Paper (Q1–Q10)',
        subtitle: 'End-Semester Examination, January 2025 · 60 Marks',
        questions: ps2025Questions,
      },
    ],
    solverPresets: [
      {
        id: 'ps25-p1',
        label: 'Full Summation Table for Q10 Regression',
        prompt: 'Show the complete row-by-row table of x, y, x^2, y^2, xy and normal equations for Q10.',
      },
      {
        id: 'ps25-p2',
        label: 'Full Derivation of Q8(a) MGF & Q8(b) MLE',
        prompt: 'Write out every algebraic step in deriving the Poisson MGF in Q8(a) and Binomial MLE in Q8(b).',
      },
    ],
  },
  {
    id: 'ps-dec-2019',
    filename: 'PS_Endsem_2019_d0d39ec5.pdf',
    assetUrl: '/assets/aistudio/PS_Endsem_2019_d0d39ec5.pdf',
    title: 'Probability & Statistics — Odd-Semester Dec 2019',
    shortTitle: 'P&S Dec 2019',
    subject: 'PS',
    subjectName: 'Probability & Statistics',
    courseCode: 'MTH-2002',
    examSession: 'Dec 2019',
    semester: '3rd Sem',
    pageCount: 2,
    fullMarks: 60,
    coverageSummary: 'Q1–Q10 complete numerical solutions (Radar Bayes, Discrete Uniform MGF, Negative Binomial, Chi-Square & Regression)',
    sections: [
      {
        id: 'ps19-all',
        label: 'Complete Paper (Q1–Q10)',
        subtitle: 'Odd Semester Examination, December 2019 · 60 Marks',
        questions: ps2019Questions,
      },
    ],
    solverPresets: [
      {
        id: 'ps19-p1',
        label: 'Show Q1(a) Tree & Q9 Chi-Square Steps',
        prompt: 'Draw the complete probability tree for Q1(a) and show all chi-square steps for Q9(a) and Q9(b).',
      },
    ],
  },
];
