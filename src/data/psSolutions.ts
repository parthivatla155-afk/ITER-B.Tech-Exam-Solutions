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
        question: 'Calculate the sample mean and variance of the sample data: `8, 8, 15, 12, 10, 14`.',
        answerMarkdown: [
          '- $n = 6$, $\\sum x_i = 8+8+15+12+10+14 = 67$, $\\sum x_i^2 = 64+64+225+144+100+196 = 793$.',
          '- **Sample Mean:** $\\bar{x} = \\frac{67}{6} \\approx \\mathbf{11.167}$.',
          '- **Sample Variance:** $s^2 = \\frac{\\sum x_i^2 - (\\sum x_i)^2/n}{n-1} = \\frac{793 - 4489/6}{5} = \\frac{44.8333}{5} = \\mathbf{8.967}$.',
        ].join('\n\n'),
      },
      {
        label: '1(b)',
        marks: 2,
        question: 'From the 200-adult table (`M: 38, 28, 22; F: 45, 50, 17` for Elementary, Secondary, College), find $P(\\text{Male} \\mid \\text{Secondary})$.',
        answerMarkdown: [
          '- Total Secondary adults $= 28 + 50 = 78$; Male & Secondary $= 28$.',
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
        label: '2(a)',
        marks: 2,
        question: 'Machines $B_1, B_2, B_3$ make $30\\%, 30\\%, 40\\%$ of products with $3\\%, 5\\%, 2\\%$ defectives. Find $P(\\text{Defective})$.',
        answerMarkdown: [
          '- By Law of Total Probability:',
          '$$P(D) = 0.30(0.03) + 0.30(0.05) + 0.40(0.02) = 0.009 + 0.015 + 0.008 = \\mathbf{0.032}$$',
        ].join('\n\n'),
      },
      {
        label: '2(b)',
        marks: 2,
        question: 'With reference to 2(a), if a product is found defective, find $P(\\text{made by } B_1)$.',
        answerMarkdown: [
          '- By Bayes’ Theorem:',
          '$$P(B_1 \\mid D) = \\frac{P(B_1)P(D\\mid B_1)}{P(D)} = \\frac{0.009}{0.032} = \\frac{9}{32} = \\mathbf{0.28125}$$',
        ].join('\n\n'),
      },
      {
        label: '2(c)',
        marks: 2,
        question: 'Find $k$ so that $f(x) = k x^{-4}$ for $x > 1$ ($0$ otherwise) is a valid PDF.',
        answerMarkdown: [
          '$$\\int_1^{\\infty} k x^{-4}\\,dx = k\\left[\\frac{x^{-3}}{-3}\\right]_1^{\\infty} = \\frac{k}{3} = 1 \\implies \\mathbf{k = 3}$$',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'ps25-q3',
    number: 'Q3',
    title: 'Marginal Density, Joint Expectations & Conditional Probability',
    topic: 'Joint Distributions',
    totalMarks: 6,
    parts: [
      {
        label: '3(a)',
        marks: 2,
        question: 'Find the marginal density of $X$ for $f(x,y) = 10xy^2,\\ 0 < x < y < 1$.',
        answerMarkdown: [
          '$$f_X(x) = \\int_x^1 10 x y^2\\,dy = 10x \\left[\\frac{y^3}{3}\\right]_x^1 = \\mathbf{\\frac{10}{3} x(1 - x^3)}, \\quad 0 < x < 1$$',
        ].join('\n\n'),
      },
      {
        label: '3(b)',
        marks: 2,
        question: 'From the discrete joint table (`x in {2,4}`, `y in {1,3,5}`), evaluate $E(X)$ and $E(Y)$.',
        answerMarkdown: [
          '- Marginals for $X$: $P(X=2) = 0.10+0.20+0.10 = 0.40$, $P(X=4) = 0.15+0.30+0.15 = 0.60$.',
          '  $$E(X) = 2(0.40) + 4(0.60) = \\mathbf{3.2}$$',
          '- Marginals for $Y$: $P(Y=1)=0.25,\\ P(Y=3)=0.50,\\ P(Y=5)=0.25$.',
          '  $$E(Y) = 1(0.25) + 3(0.50) + 5(0.25) = \\mathbf{3.0}$$',
        ].join('\n\n'),
      },
      {
        label: '3(c)',
        marks: 2,
        question: 'With reference to 3(b), evaluate $P(Y \\le 3 \\mid X = 2)$.',
        answerMarkdown: [
          '$$P(Y \\le 3 \\mid X=2) = \\frac{P(X=2, Y=1) + P(X=2, Y=3)}{P(X=2)} = \\frac{0.10 + 0.20}{0.40} = \\mathbf{0.75}$$',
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
        label: '4(a)',
        marks: 2,
        question: 'For $x \\in \\{1, 3, 5\\}$ with $f(x) = \\{0.3, 0.2, 0.5\\}$, find $E(g(X))$ where $g(X) = 2X + 5$.',
        answerMarkdown: [
          '- $E(X) = 1(0.3) + 3(0.2) + 5(0.5) = 0.3 + 0.6 + 2.5 = 3.4$.',
          '$$E(2X+5) = 2E(X) + 5 = 2(3.4) + 5 = \\mathbf{11.8}$$',
        ].join('\n\n'),
      },
      {
        label: '4(b)',
        marks: 2,
        question: '$X, Y$ independent with $E(X)=5, E(Y)=20, \\sigma_X=2, \\sigma_Y=3$. Find mean and variance of $Z = 2X - Y$.',
        answerMarkdown: [
          '- **Mean:** $E(Z) = 2E(X) - E(Y) = 2(5) - 20 = \\mathbf{-10}$.',
          '- **Variance (by independence):** $\\text{Var}(Z) = 2^2\\sigma_X^2 + (-1)^2\\sigma_Y^2 = 4(4) + 1(9) = \\mathbf{25}$.',
        ].join('\n\n'),
      },
      {
        label: '4(c)',
        marks: 2,
        question: '$X$ has mean $\\mu = 10$ and $\\sigma^2 = 4$. Using Chebyshev’s theorem, find $P(5 < X < 15)$.',
        answerMarkdown: [
          '- Standard deviation $\\sigma = 2$. Event $5 < X < 15$ is $|X - 10| < 5 = k\\sigma$ with $k = 5/2 = 2.5$.',
          '$$P(5 < X < 15) \\ge 1 - \\frac{1}{k^2} = 1 - \\frac{1}{2.5^2} = 1 - 0.16 = \\mathbf{0.84}$$',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'ps25-q5',
    number: 'Q5',
    title: 'Poisson Typos, Binomial Defectives & Multinomial Delegates',
    topic: 'Discrete Distributions',
    totalMarks: 6,
    parts: [
      {
        label: '5(a)',
        marks: 2,
        question: 'Author makes 2 typing errors/page on average. Find probability of at most 4 errors on the next page.',
        answerMarkdown: [
          '- Let $X \\sim \\text{Poisson}(\\lambda = 2)$:',
          '$$P(X \\le 4) = e^{-2}\\left(1 + 2 + \\frac{2^2}{2!} + \\frac{2^3}{3!} + \\frac{2^4}{4!}\\right) = 7e^{-2} \\approx \\mathbf{0.9473}$$',
        ].join('\n\n'),
      },
      {
        label: '5(b)',
        marks: 2,
        question: 'Defective rate is $5\\%$. Inspector picks 10 items. Find probability of at least 3 defective items.',
        answerMarkdown: [
          '- Let $X \\sim \\text{Binomial}(n=10, p=0.05)$:',
          '$$P(X \\ge 3) = 1 - \\sum_{k=0}^2 \\binom{10}{k}(0.05)^k(0.95)^{10-k} \\approx 1 - (0.5987 + 0.3151 + 0.0746) = \\mathbf{0.0115}$$',
        ].join('\n\n'),
      },
      {
        label: '5(c)',
        marks: 2,
        question: 'Travel probabilities: air $0.5$, bus $0.3$, train $0.2$. Among 10 delegates, find $P(3\\text{ air},\\ 5\\text{ bus},\\ 2\\text{ train})$.',
        answerMarkdown: [
          '- By Multinomial distribution:',
          '$$P = \\frac{10!}{3!\\,5!\\,2!}(0.5)^3(0.3)^5(0.2)^2 = 2520(0.125)(0.00243)(0.04) \\approx \\mathbf{0.0306}$$',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'ps25-q6',
    number: 'Q6',
    title: 'Geometric First Defective, Normal Median & Normal Approx to Dice Rolls',
    topic: 'Geometric & Normal Distributions',
    totalMarks: 6,
    parts: [
      {
        label: '6(a)',
        marks: 2,
        question: 'On average 2 in every 10 items are defective. Find probability that the 3rd item inspected is the 1st defective found.',
        answerMarkdown: [
          '- Let $X \\sim \\text{Geometric}(p = 0.2)$:',
          '$$P(X = 3) = (1 - p)^2 p = (0.8)^2(0.2) = \\mathbf{0.128}$$',
        ].join('\n\n'),
      },
      {
        label: '6(b)',
        marks: 2,
        question: 'Normal RV $X$ has mean $20$ and SD $4$. Find $c$ having $50\\%$ of the normal curve area to the right.',
        answerMarkdown: [
          '- A normal distribution is symmetric about its mean $\\mu$, so $P(X > \\mu) = 0.50$.',
          '- Thus $\\mathbf{c = \\mu = 20}$.',
        ].join('\n\n'),
      },
      {
        label: '6(c)',
        marks: 2,
        question: 'A pair of dice is rolled 180 times. Use normal approximation to find $P(\\text{sum } 12 \\text{ occurs } \\ge 25\\text{ times})$.',
        answerMarkdown: [
          '- Probability of sum $12$ is $p = 1/36$. Here $\\mu = np = 5$, $\\sigma = \\sqrt{180(1/36)(35/36)} \\approx 2.205$.',
          '- With continuity correction: $z = \\frac{24.5 - 5}{2.205} \\approx \\mathbf{8.84} \\implies P(X \\ge 25) = 1 - \\Phi(8.84) \\approx \\mathbf{0}$ ($\\approx 4.8 \\times 10^{-19}$).',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'ps25-q7',
    number: 'Q7',
    title: 'Conditional Uniform, Gamma Waiting Time & Change of Variable PDF',
    topic: 'Continuous Distributions & Transformations',
    totalMarks: 6,
    parts: [
      {
        label: '7(a)',
        marks: 2,
        question: '$X \\sim \\text{Uniform}(0, 5)$. Determine $P(X \\le 4 \\mid X \\ge 2)$.',
        answerMarkdown: [
          '$$P(X \\le 4 \\mid X \\ge 2) = \\frac{P(2 \\le X \\le 4)}{P(X \\ge 2)} = \\frac{(4-2)/5}{(5-2)/5} = \\mathbf{\\frac{2}{3}}$$',
        ].join('\n\n'),
      },
      {
        label: '7(b)',
        marks: 2,
        question: 'Daily power consumption $X \\sim \\text{Gamma}$ with mean $6$ and variance $12$. Find $P(X < 10)$.',
        answerMarkdown: [
          '- $\\alpha\\beta = 6,\\ \\alpha\\beta^2 = 12 \\implies \\beta = 2,\\ \\alpha = 3$ (integer $\\alpha$, Erlang-3 with rate $\\lambda = 1/2$).',
          '$$P(X < 10) = 1 - e^{-10/2}\\sum_{k=0}^2 \\frac{5^k}{k!} = 1 - e^{-5}(1 + 5 + 12.5) = 1 - 18.5e^{-5} \\approx \\mathbf{0.8753}$$',
        ].join('\n\n'),
      },
      {
        label: '7(c)',
        marks: 2,
        question: 'Let $f(x) = 2x$ for $0 < x < 1$ ($0$ elsewhere). Compute the PDF of $Y = 4X^2$.',
        answerMarkdown: [
          '- Inverse: $x = \\frac{\\sqrt{y}}{2}$ ($0 < y < 4$), Jacobian $\\left|\\frac{dx}{dy}\\right| = \\frac{1}{4\\sqrt{y}}$.',
          '$$f_Y(y) = f_X\\!\\left(\\frac{\\sqrt{y}}{2}\\right)\\left|\\frac{dx}{dy}\\right| = 2\\left(\\frac{\\sqrt{y}}{2}\\right)\\frac{1}{4\\sqrt{y}} = \\mathbf{\\frac{1}{4}}, \\quad 0 < y < 4\\ (\\text{0 elsewhere})$$',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'ps25-q8',
    number: 'Q8',
    title: 'Poisson MGF Derivation, Binomial MLE & 96% Confidence Interval',
    topic: 'MGF, MLE & Estimation',
    totalMarks: 6,
    parts: [
      {
        label: '8(a)',
        marks: 2,
        question: 'Derive the moment generating function (MGF) of a Poisson random variable $X$.',
        answerMarkdown: [
          '$$M_X(t) = E(e^{tX}) = \\sum_{x=0}^{\\infty} e^{tx} \\frac{e^{-\\lambda}\\lambda^x}{x!} = e^{-\\lambda}\\sum_{x=0}^{\\infty} \\frac{(\\lambda e^t)^x}{x!} = e^{-\\lambda} e^{\\lambda e^t} = \\mathbf{e^{\\lambda(e^t - 1)}}$$',
        ].join('\n\n'),
      },
      {
        label: '8(b)',
        marks: 2,
        question: 'Compute the MLE for $p$ of a Binomial($n,p$) distribution from sample $x_1, x_2, \\dots, x_k$.',
        answerMarkdown: [
          '- Likelihood: $L(p) = \\prod_{i=1}^k \\binom{n}{x_i} p^{x_i}(1-p)^{n-x_i}$; $\\ln L(p) = C + (\\sum_{i=1}^k x_i)\\ln p + (kn - \\sum_{i=1}^k x_i)\\ln(1-p)$.',
          '- Setting $\\frac{d\\ln L}{dp} = \\frac{\\sum x_i}{p} - \\frac{kn - \\sum x_i}{1-p} = 0$ yields:',
          '$$\\mathbf{\\hat{p} = \\frac{\\sum_{i=1}^k x_i}{kn}}$$',
        ].join('\n\n'),
      },
      {
        label: '8(c)',
        marks: 2,
        question: 'Bulb life normal with $\\sigma = 40$ hrs; sample $n = 30$ has $\\bar{x} = 780$ hrs. Estimate a $96\\%$ CI for $\\mu$.',
        answerMarkdown: [
          '- For $96\\%$ CI, $\\alpha/2 = 0.02 \\implies z_{0.02} = 2.054$.',
          '$$\\text{CI} = 780 \\pm 2.054\\frac{40}{\\sqrt{30}} = 780 \\pm 15.00 = \\mathbf{(765.00,\\ 795.00)\\text{ hours}}$$',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'ps25-q9',
    number: 'Q9',
    title: '98% Variance CI, 95% $t$-Interval for $\\mu$ & Mean Hypothesis Test',
    topic: 'Confidence Intervals & Hypothesis Tests',
    totalMarks: 6,
    parts: [
      {
        label: '9(a)',
        marks: 2,
        question: 'Sample $n = 20$ gives mean $72$ and variance $s^2 = 16$. Construct a $98\\%$ CI for $\\sigma^2$.',
        answerMarkdown: [
          '- With $df = 19$, $\\chi^2_{0.01,19} = 36.191$ and $\\chi^2_{0.99,19} = 7.633$:',
          '$$\\left(\\frac{(n-1)s^2}{\\chi^2_{0.01}},\\ \\frac{(n-1)s^2}{\\chi^2_{0.99}}\\right) = \\left(\\frac{19 \\times 16}{36.191},\\ \\frac{19 \\times 16}{7.633}\\right) = \\mathbf{(8.40,\\ 39.83)}$$',
        ].join('\n\n'),
      },
      {
        label: '9(b)',
        marks: 2,
        question: 'Sulfuric acid containers: `9.8, 10.2, 10.4, 9.8, 10.0, 10.2, 9.6`. Find a $95\\%$ CI for mean contents.',
        answerMarkdown: [
          '- $n = 7\\ (df = 6)$: $\\bar{x} = 10.00$, $s = \\sqrt{0.48/6} = 0.2828$, $t_{0.025,6} = 2.447$.',
          '$$10.00 \\pm 2.447\\frac{0.2828}{\\sqrt{7}} = 10.00 \\pm 0.262 = \\mathbf{(9.738,\\ 10.262)\\text{ liters}}$$',
        ].join('\n\n'),
      },
      {
        label: '9(c)',
        marks: 2,
        question: 'Sample $n = 64$ popcorn bags has $\\bar{x} = 5.23$ oz, $s = 0.24$ oz. Test $H_0: \\mu = 5.5$ vs $H_1: \\mu < 5.5$ at $\\alpha = 0.05$.',
        answerMarkdown: [
          '- Test statistic: $z = \\frac{5.23 - 5.5}{0.24/\\sqrt{64}} = \\frac{-0.27}{0.03} = \\mathbf{-9.00}$.',
          '- Left-tailed critical value at $\\alpha = 0.05$: $-z_{0.05} = -1.645$ (or $-t_{0.05,63} = -1.67$). Since $-9.00 < -1.645$, **Reject $H_0$**.',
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
        label: '10(a)',
        marks: 2,
        question: 'Calculate correlation coefficient for `x=[77,50,71,72,81,94,96]`, `y=[82,66,78,34,47,85,99]`.',
        answerMarkdown: [
          '- $\\sum x = 541\\ (\\bar{x} = 77.286)$, $\\sum y = 491\\ (\\bar{y} = 70.143)$, $\\sum x^2 = 43267$, $\\sum y^2 = 37555$, $\\sum xy = 38901$.',
          '- $S_{xx} = 1455.43,\\ S_{yy} = 3114.86,\\ S_{xy} = 953.71$.',
          '$$r = \\frac{953.71}{\\sqrt{1455.43 \\times 3114.86}} = \\frac{953.71}{2129.19} = \\mathbf{0.448}$$',
        ].join('\n\n'),
      },
      {
        label: '10(b)',
        marks: 2,
        question: 'Estimate the regression line of $Y$ on $X$ from 10(a).',
        answerMarkdown: [
          '- Slope $b_1 = \\frac{S_{xy}}{S_{xx}} = \\frac{953.714}{1455.429} = 0.6553$; Intercept $b_0 = \\bar{y} - b_1\\bar{x} = 70.143 - 0.6553(77.286) = 19.50$.',
          '$$\\mathbf{\\hat{y} = 19.50 + 0.6553x}$$',
        ].join('\n\n'),
      },
      {
        label: '10(c)',
        marks: 2,
        question: 'Estimate the final examination grade for a student with midterm grade $x = 85$.',
        answerMarkdown: [
          '$$\\hat{y}(85) = 19.50 + 0.6553(85) = 19.50 + 55.70 = \\mathbf{75.20}$$',
        ].join('\n\n'),
      },
    ],
  },
];

const ps2019Questions: QuestionSolution[] = [
  {
    id: 'ps19-q1',
    number: 'Q1',
    title: 'Sample Space Tree, Book Selection Probability & Conditional Probability',
    topic: 'Probability & Counting',
    totalMarks: 6,
    parts: [
      {
        label: '1(a)',
        marks: 2,
        question: 'Picking 3 balls from a bag with 10 red and 10 black balls. Draw the tree diagram and list sample space elements by color.',
        answerMarkdown: [
          '- 3 stages branching `R` / `B` at each pick give $2^3 = 8$ sample points:',
          '```text',
          'Start -- R -- R -- (R,B) -> RRR, RRB',
          '      |    \\- B -- (R,B) -> RBR, RBB',
          '      \\- B -- R -- (R,B) -> BRR, BRB',
          '           \\- B -- (R,B) -> BBR, BBB',
          '```',
          '- **Sample Space:** $S = \\{\\text{RRR, RRB, RBR, RBB, BRR, BRB, BBR, BBB}\\}$.',
        ].join('\n\n'),
      },
      {
        label: '1(b)',
        marks: 2,
        question: '4 books are picked from 7 math, 3 physics, 2 chemistry books. Find probability that 2 math books are selected.',
        answerMarkdown: [
          '$$P(\\text{2 Math}) = \\frac{\\binom{7}{2}\\binom{5}{2}}{\\binom{12}{4}} = \\frac{21 \\times 10}{495} = \\frac{210}{495} = \\mathbf{\\frac{14}{33} \\approx 0.4242}$$',
        ].join('\n\n'),
      },
      {
        label: '1(c)',
        marks: 2,
        question: '$P(\\text{Oil})=0.25$, $P(\\text{Filter})=0.40$, $P(\\text{Oil}\\cap \\text{Filter})=0.14$. If oil must be changed, find $P(\\text{Filter}\\mid \\text{Oil})$.',
        answerMarkdown: [
          '$$P(\\text{Filter} \\mid \\text{Oil}) = \\frac{P(\\text{Oil} \\cap \\text{Filter})}{P(\\text{Oil})} = \\frac{0.14}{0.25} = \\mathbf{0.56}$$',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'ps19-q2',
    number: 'Q2',
    title: 'Total Probability, Bayes’ Theorem (Radar Traps) & Discrete CDF',
    topic: 'Bayes Rule & Discrete RV',
    totalMarks: 6,
    parts: [
      {
        label: '2(a)',
        marks: 2,
        question: 'Radar traps $L_1..L_4$ active $40\\%,30\\%,20\\%,30\\%$ of time; passage probs $0.2, 0.1, 0.5, 0.2$. Find $P(\\text{ticket})$.',
        answerMarkdown: [
          '$$P(T) = 0.2(0.4) + 0.1(0.3) + 0.5(0.2) + 0.2(0.3) = 0.08 + 0.03 + 0.10 + 0.06 = \\mathbf{0.27}$$',
        ].join('\n\n'),
      },
      {
        label: '2(b)',
        marks: 2,
        question: 'With reference to 2(a), given a ticket was received, find $P(L_2 \\mid T)$.',
        answerMarkdown: [
          '$$P(L_2 \\mid T) = \\frac{P(L_2)P(T\\mid L_2)}{P(T)} = \\frac{0.03}{0.27} = \\mathbf{\\frac{1}{9} \\approx 0.1111}$$',
        ].join('\n\n'),
      },
      {
        label: '2(c)',
        marks: 2,
        question: 'Construct the CDF $F(x)$ for $f(x) = \\frac{1}{4},\\ x = 0, 1, 2, 3$.',
        answerMarkdown: [
          '$$F(x) = \\begin{cases} 0, & x < 0 \\\\ 0.25, & 0 \\le x < 1 \\\\ 0.50, & 1 \\le x < 2 \\\\ 0.75, & 2 \\le x < 3 \\\\ 1, & x \\ge 3 \\end{cases}$$',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'ps19-q3',
    number: 'Q3',
    title: 'Continuous PDF Constant, CDF-to-PDF & Marginal Joint Density',
    topic: 'Continuous Random Variables',
    totalMarks: 6,
    parts: [
      {
        label: '3(a)',
        marks: 2,
        question: 'Compute $k$ for $f(x) = k\\sqrt{x},\\ 0 < x < 1$ ($0$ elsewhere).',
        answerMarkdown: [
          '$$\\int_0^1 k x^{1/2}\\,dx = k\\left[\\frac{2}{3}x^{3/2}\\right]_0^1 = \\frac{2}{3}k = 1 \\implies \\mathbf{k = \\frac{3}{2}}$$',
        ].join('\n\n'),
      },
      {
        label: '3(b)',
        marks: 2,
        question: 'For $F(x) = 1 - e^{-8x}\\ (x \\ge 0)$ hours, find PDF $f(x)$ and $P(\\text{wait} < 12\\text{ minutes})$.',
        answerMarkdown: [
          '- **PDF:** $f(x) = F\'(x) = \\mathbf{8e^{-8x}},\\ x \\ge 0$ ($0$ otherwise).',
          '- $12\\text{ min} = 0.2\\text{ hr} \\implies P(X < 0.2) = F(0.2) = 1 - e^{-8(0.2)} = 1 - e^{-1.6} \\approx \\mathbf{0.7981}$.',
        ].join('\n\n'),
      },
      {
        label: '3(c)',
        marks: 2,
        question: 'Given $f(x,y) = e^{-(x+y)},\\ x>0, y>0$, calculate marginal density of $X$.',
        answerMarkdown: [
          '$$f_X(x) = \\int_0^{\\infty} e^{-x}e^{-y}\\,dy = e^{-x}\\left[-e^{-y}\\right]_0^{\\infty} = \\mathbf{e^{-x}},\\ x > 0\\ (0\\text{ elsewhere})$$',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'ps19-q4',
    number: 'Q4',
    title: 'Conditional Joint PMF, Continuous Expectation & Discrete Variance',
    topic: 'Expectation & Joint PMF',
    totalMarks: 6,
    parts: [
      {
        label: '4(a)',
        marks: 2,
        question: 'For $f(x,y) = \\frac{x+y}{30},\\ x=0..3,\\ y=0..2$, compute $P(X \\le 2 \\mid Y = 1)$.',
        answerMarkdown: [
          '- $P(Y=1) = \\sum_{x=0}^3 \\frac{x+1}{30} = \\frac{1+2+3+4}{30} = \\frac{10}{30}$.',
          '- $P(X \\le 2, Y=1) = \\frac{1+2+3}{30} = \\frac{6}{30}$.',
          '$$P(X \\le 2 \\mid Y=1) = \\frac{6/30}{10/30} = \\mathbf{0.6}$$',
        ].join('\n\n'),
      },
      {
        label: '4(b)',
        marks: 2,
        question: 'Profit $X$ (in $\\$5000$ units) has PDF $f(x) = 2(1-x),\\ 0 < x < 1$. Find average profit per car.',
        answerMarkdown: [
          '- $E(X) = \\int_0^1 x \\cdot 2(1-x)\\,dx = 2\\left[\\frac{x^2}{2} - \\frac{x^3}{3}\\right]_0^1 = \\frac{1}{3}$.',
          '- **Average Profit:** $\\frac{1}{3} \\times \\$5000 = \\mathbf{\\$1,666.67}$.',
        ].join('\n\n'),
      },
      {
        label: '4(c)',
        marks: 2,
        question: 'Code errors distribution (`X: 2,3,4,5,6`; `f(x): 0.01,0.25,0.4,0.3,0.04`). Calculate $\\text{Var}(X)$.',
        answerMarkdown: [
          '- $E(X) = 2(0.01)+3(0.25)+4(0.4)+5(0.3)+6(0.04) = 4.11$.',
          '- $E(X^2) = 4(0.01)+9(0.25)+16(0.4)+25(0.3)+36(0.04) = 17.63$.',
          '$$\\text{Var}(X) = E(X^2) - [E(X)]^2 = 17.63 - (4.11)^2 = \\mathbf{0.7379}$$',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'ps19-q5',
    number: 'Q5',
    title: 'Chebyshev’s Theorem, Binomial Reliability & Multivariate Hypergeometric',
    topic: 'Inequalities & Discrete Models',
    totalMarks: 6,
    parts: [
      {
        label: '5(a)',
        marks: 2,
        question: 'Using Chebyshev’s theorem for $\\mu = 10,\\ \\sigma^2 = 4$, find lower bound on $P(|X - 10| < 3)$.',
        answerMarkdown: [
          '- $\\sigma = 2$; $3 = k\\sigma \\implies k = 1.5$.',
          '$$P(|X - 10| < 3) \\ge 1 - \\frac{1}{(1.5)^2} = 1 - \\frac{4}{9} = \\mathbf{\\frac{5}{9} \\approx 0.5556}$$',
        ].join('\n\n'),
      },
      {
        label: '5(b)',
        marks: 2,
        question: 'Defective rate $3\\%$, sample $n = 20$. Find probability of at least one defective item.',
        answerMarkdown: [
          '$$P(X \\ge 1) = 1 - P(X = 0) = 1 - (0.97)^{20} \\approx 1 - 0.5438 = \\mathbf{0.4562}$$',
        ].join('\n\n'),
      },
      {
        label: '5(c)',
        marks: 2,
        question: 'Club has 2 Canadians, 3 Japanese, 5 Italians, 2 Germans. Committee of 4 selected at random; find $P(\\text{all 4 nationalities})$. ',
        answerMarkdown: [
          '- Must select exactly 1 member from each nationality:',
          '$$P = \\frac{\\binom{2}{1}\\binom{3}{1}\\binom{5}{1}\\binom{2}{1}}{\\binom{12}{4}} = \\frac{2 \\times 3 \\times 5 \\times 2}{495} = \\frac{60}{495} = \\mathbf{\\frac{4}{33} \\approx 0.1212}$$',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'ps19-q6',
    number: 'Q6',
    title: 'Poisson Field Mice, Conditional Uniform & Normal Commute Time',
    topic: 'Poisson, Uniform & Normal',
    totalMarks: 6,
    parts: [
      {
        label: '6(a)',
        marks: 2,
        question: 'Average field mice per acre in a 5-acre wheat field is $12$. Using Poisson distribution, find $P(\\text{fewer than } 7 \\text{ mice on an acre})$.',
        answerMarkdown: [
          '- Given rate per acre $\\lambda = 12$:',
          '$$P(X < 7) = \\sum_{x=0}^6 e^{-12}\\frac{12^x}{x!} = e^{-12}\\left(1 + 12 + 72 + 288 + 864 + 2073.6 + 4147.2\\right) \\approx \\mathbf{0.0458}$$',
        ].join('\n\n'),
      },
      {
        label: '6(b)',
        marks: 2,
        question: '$X \\sim \\text{Uniform}(1, 5)$. Determine $P(X > 2.5 \\mid X \\le 4)$.',
        answerMarkdown: [
          '$$P(X > 2.5 \\mid X \\le 4) = \\frac{P(2.5 < X \\le 4)}{P(X \\le 4)} = \\frac{(4 - 2.5)/4}{(4 - 1)/4} = \\frac{1.5}{3} = \\mathbf{0.5}$$',
        ].join('\n\n'),
      },
      {
        label: '6(c)',
        marks: 2,
        question: 'Trip time $X \\sim N(24,\\ 3.8^2)$ minutes. Find $P(X \\ge 30)$.',
        answerMarkdown: [
          '- Standardize: $Z = \\frac{30 - 24}{3.8} = \\frac{6}{3.8} \\approx 1.58$.',
          '$$P(X \\ge 30) = 1 - \\Phi(1.58) = 1 - 0.9429 = \\mathbf{0.0571}$$',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'ps19-q7',
    number: 'Q7',
    title: 'Normal Approx to Binomial, Exponential Switches & Discrete Uniform MGF',
    topic: 'Limit Approximations & MGF',
    totalMarks: 6,
    parts: [
      {
        label: '7(a)',
        marks: 2,
        question: 'Coin tossed 400 times. Use normal approximation to find $P(185 \\le X \\le 210)$.',
        answerMarkdown: [
          '- $\\mu = 400(0.5) = 200$, $\\sigma = \\sqrt{400(0.5)(0.5)} = 10$.',
          '- Continuity correction $184.5$ to $210.5$: $z_1 = -1.55$, $z_2 = 1.05$.',
          '$$P = \\Phi(1.05) - \\Phi(-1.55) = 0.8531 - 0.0606 = \\mathbf{0.7925}$$',
        ].join('\n\n'),
      },
      {
        label: '7(b)',
        marks: 2,
        question: 'Switch life Exponential with $\\beta = 2$ yrs. Out of 100 switches, find $P(\\text{at most } 30 \\text{ fail in 1st year})$.',
        answerMarkdown: [
          '- Failure prob in 1 year: $p = 1 - e^{-1/2} \\approx 0.3935$.',
          '- Binomial approx: $\\mu = 100(0.3935) = 39.35$, $\\sigma = \\sqrt{100(0.3935)(0.6065)} \\approx 4.885$.',
          '- With continuity correction: $z = \\frac{30.5 - 39.35}{4.885} = -1.81 \\implies \\Phi(-1.81) \\approx \\mathbf{0.0351}$.',
        ].join('\n\n'),
      },
      {
        label: '7(c)',
        marks: 2,
        question: 'Show MGF of Discrete Uniform $f(x;k) = \\frac{1}{k}\\ (x=1..k)$ is $M_X(t) = \\frac{e^t(1 - e^{kt})}{k(1 - e^t)}$.',
        answerMarkdown: [
          '- Finite geometric series with first term $e^t$ and ratio $e^t$:',
          '$$M_X(t) = E(e^{tX}) = \\frac{1}{k}\\sum_{x=1}^k (e^t)^x = \\mathbf{\\frac{e^t(1 - e^{kt})}{k(1 - e^t)}}$$',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'ps19-q8',
    number: 'Q8',
    title: 'Negative Binomial, Mean Hypothesis Test ($z$) & 98% Height CI',
    topic: 'Negative Binomial & Inference',
    totalMarks: 6,
    parts: [
      {
        label: '8(a)',
        marks: 2,
        question: 'Smartphone ownership $p = 0.8$. Find probability that 7th student interviewed is the 5th owner.',
        answerMarkdown: [
          '- Negative Binomial ($k=5, x=7, p=0.8$):',
          '$$P(X = 7) = \\binom{7-1}{5-1}(0.8)^5(0.2)^{7-5} = \\binom{6}{4}(0.8)^5(0.2)^2 = 15(0.32768)(0.04) = \\mathbf{0.1966}$$',
        ].join('\n\n'),
      },
      {
        label: '8(b)',
        marks: 2,
        question: 'Sample $n = 100$ deaths gives $\\bar{x} = 71.8$, $\\sigma = 8.9$. Test if mean life span $> 70$ yrs at $\\alpha = 0.05$.',
        answerMarkdown: [
          '- $H_0: \\mu = 70$ vs $H_1: \\mu > 70$.',
          '- $z = \\frac{71.8 - 70}{8.9/\\sqrt{100}} = \\frac{1.8}{0.89} = \\mathbf{2.022}$. Critical $z_{0.05} = 1.645$.',
          '- Since $2.022 > 1.645$, **Reject $H_0$** (mean lifespan is significantly $> 70$ years).',
        ].join('\n\n'),
      },
      {
        label: '8(c)',
        marks: 2,
        question: 'Sample $n = 50$ students gives $\\bar{x} = 174.5\\text{ cm}, s = 6.9\\text{ cm}$. Construct a $98\\%$ CI for mean height.',
        answerMarkdown: [
          '- Using $z_{0.01} = 2.326$ (large sample):',
          '$$\\text{CI} = 174.5 \\pm 2.326\\frac{6.9}{\\sqrt{50}} = 174.5 \\pm 2.27 = \\mathbf{(172.23,\\ 176.77)\\text{ cm}}$$',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'ps19-q9',
    number: 'Q9',
    title: 'Variance Hypothesis Test, $\\chi^2$ Goodness-of-Fit & Poisson MLE',
    topic: 'Chi-Square Tests & MLE',
    totalMarks: 6,
    parts: [
      {
        label: '9(a)',
        marks: 2,
        question: 'Test $H_0: \\sigma^2 = 36$ vs $H_1: \\sigma^2 < 36$ for $n = 20,\\ s = 4.51$ at $\\alpha = 0.05$.',
        answerMarkdown: [
          '- Test statistic ($df = 19$): $\\chi^2 = \\frac{(n-1)s^2}{\\sigma_0^2} = \\frac{19(4.51)^2}{36} = \\mathbf{10.735}$.',
          '- Left-tail critical value $\\chi^2_{0.95, 19} = 10.117$. Since $10.735 > 10.117$, **Fail to Reject $H_0$**.',
        ].join('\n\n'),
      },
      {
        label: '9(b)',
        marks: 2,
        question: 'Grades `A:24, B:18, C:32, D:26`. Test if grades are uniformly distributed at $\\alpha = 0.05$.',
        answerMarkdown: [
          '- Total $= 100 \\implies E_i = 25$ per grade ($df = 4 - 1 = 3$).',
          '- $\\chi^2 = \\frac{(24-25)^2 + (18-25)^2 + (32-25)^2 + (26-25)^2}{25} = \\frac{1+49+49+1}{25} = \\mathbf{4.00}$.',
          '- Critical $\\chi^2_{0.05, 3} = 7.815$. Since $4.00 < 7.815$, **Fail to Reject $H_0$** (grades match uniform distribution).',
        ].join('\n\n'),
      },
      {
        label: '9(c)',
        marks: 2,
        question: 'Evaluate the maximum likelihood estimate (MLE) of $\\mu$ for a Poisson($\\mu$) sample $x_1, \\dots, x_n$.',
        answerMarkdown: [
          '- Log-likelihood: $\\ln L(\\mu) = -n\\mu + (\\sum_{i=1}^n x_i)\\ln \\mu - \\sum \\ln(x_i!)$.',
          '- Setting $\\frac{d\\ln L}{d\\mu} = -n + \\frac{\\sum x_i}{\\mu} = 0$ yields:',
          '$$\\mathbf{\\hat{\\mu} = \\bar{x} = \\frac{1}{n}\\sum_{i=1}^n x_i}$$',
        ].join('\n\n'),
      },
    ],
  },
  {
    id: 'ps19-q10',
    number: 'Q10',
    title: 'Rainfall vs Particulate Correlation & Linear Regression ($n=6$)',
    topic: 'Correlation & Regression',
    totalMarks: 6,
    parts: [
      {
        label: '10(a)',
        marks: 2,
        question: 'Rainfall $x = [4.3, 4.5, 5.9, 5.6, 6.1, 3.8]$, Particulate $y = [126, 121, 116, 118, 114, 132]$. Calculate $r$.',
        answerMarkdown: [
          '- $\\bar{x} = 5.033,\\ \\bar{y} = 121.167$; $S_{xx} = 4.5533,\\ S_{yy} = 228.8333,\\ S_{xy} = -30.7333$.',
          '$$r = \\frac{-30.7333}{\\sqrt{4.5533 \\times 228.8333}} = \\mathbf{-0.952}$$',
        ].join('\n\n'),
      },
      {
        label: '10(b)',
        marks: 2,
        question: 'Deduce the regression line of $Y$ on $X$ for data in 10(a).',
        answerMarkdown: [
          '- Slope $b_1 = \\frac{S_{xy}}{S_{xx}} = \\frac{-30.7333}{4.5533} = -6.750$; Intercept $b_0 = 121.167 - (-6.750)(5.033) = 155.14$.',
          '$$\\mathbf{\\hat{y} = 155.14 - 6.750x}$$',
        ].join('\n\n'),
      },
      {
        label: '10(c)',
        marks: 2,
        question: 'Using the regression line, estimate particulate removed when daily rainfall is $4.8$ units.',
        answerMarkdown: [
          '$$\\hat{y}(4.8) = 155.14 - 6.750(4.8) = 155.14 - 32.40 = \\mathbf{122.74\\ \\mu\\text{g/m}^3}$$',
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
    coverageSummary: 'All 30 sub-parts Q1(a)–Q10(c) complete (Bayes, Joint PDFs, Erlang-3, MLE, CIs, Hypothesis Tests & Q10 verified r = 0.448)',
    sections: [
      {
        id: 'ps25-all',
        label: 'Complete Paper (Q1–Q10 · All 30 Parts)',
        subtitle: 'End-Semester Examination, January 2025 · 60 Marks (30 × 2M)',
        questions: ps2025Questions,
      },
    ],
    solverPresets: [
      {
        id: 'ps25-p1',
        label: 'Full Summation Table for Q10 Regression',
        prompt: 'Show the complete row-by-row table of $x, y, x^2, y^2, xy$ and normal equations for Q10.',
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
    coverageSummary: 'All 30 sub-parts Q1(a)–Q10(c) complete (Radar Bayes, Poisson mice λ=12, Discrete Uniform MGF, Negative Binomial, Chi-Square & Regression)',
    sections: [
      {
        id: 'ps19-all',
        label: 'Complete Paper (Q1–Q10 · All 30 Parts)',
        subtitle: 'Odd Semester Examination, December 2019 · 60 Marks (30 × 2M)',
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
