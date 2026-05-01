import type { CurriculumEntry, Section } from "./types";

export const SECTION_META: Record<Section, { title: string; shortTitle: string; description: string }> = {
  foundations: {
    title: "Foundations",
    shortTitle: "พื้นฐานความน่าจะเป็น",
    description:
      "วางพื้นฐาน Probability ตั้งแต่ sample space, conditional probability, random variables ไปจนถึง CLT เพื่ออ่านโมเดล quant ได้มั่นใจขึ้น",
  },
  trading: {
    title: "Applied to Trading",
    shortTitle: "ประยุกต์กับการเทรด",
    description:
      "เชื่อม Probability เข้ากับ edge, Expected Value, position sizing, drawdown และ risk metric ที่ใช้ประเมิน strategy จริง",
  },
  stochastic: {
    title: "Stochastic Processes",
    shortTitle: "กระบวนการสุ่ม",
    description:
      "เรียน intuition ของ Random Walk, Markov Chain, Martingale และ Brownian Motion ที่เป็นฐานของ price modeling",
  },
};

export const SECTION_ORDER: Section[] = ["foundations", "trading", "stochastic"];

export const CURRICULUM: CurriculumEntry[] = [
  {
    slug: "01-sample-space-and-events",
    title: "Sample Space and Events",
    description: "ทำความเข้าใจ sample space, event และ probability axioms ผ่านตัวอย่าง dice และ cards",
    section: "foundations",
    order: 1,
    estimatedMinutes: 12,
    status: "available",
  },
  {
    slug: "02-conditional-probability",
    title: "Conditional Probability and Bayes' Theorem",
    description: "เรียน $P(A|B)$, independence และ Bayes' theorem พร้อม intuition สำหรับ market regime",
    section: "foundations",
    order: 2,
    estimatedMinutes: 15,
    status: "available",
    prerequisites: ["01-sample-space-and-events"],
  },
  {
    slug: "03-random-variables",
    title: "Random Variables",
    description: "นิยาม discrete และ continuous random variables พร้อมการแปลง outcome เป็นตัวเลข",
    section: "foundations",
    order: 3,
    estimatedMinutes: 14,
    status: "coming-soon",
    prerequisites: ["02-conditional-probability"],
  },
  {
    slug: "04-common-distributions",
    title: "Common Distributions",
    description: "ภาพรวม Bernoulli, Binomial, Normal, Lognormal และ Poisson ที่พบบ่อยในงาน quant",
    section: "foundations",
    order: 4,
    estimatedMinutes: 18,
    status: "coming-soon",
    prerequisites: ["03-random-variables"],
  },
  {
    slug: "05-expected-value-and-variance",
    title: "Expected Value and Variance",
    description: "วัดค่าเฉลี่ยระยะยาวและการกระจายของ random variable ด้วย EV และ variance",
    section: "foundations",
    order: 5,
    estimatedMinutes: 16,
    status: "coming-soon",
    prerequisites: ["03-random-variables"],
  },
  {
    slug: "06-covariance-and-correlation",
    title: "Covariance and Correlation",
    description: "อ่านความสัมพันธ์ระหว่าง returns และเข้าใจข้อจำกัดของ correlation",
    section: "foundations",
    order: 6,
    estimatedMinutes: 16,
    status: "coming-soon",
    prerequisites: ["05-expected-value-and-variance"],
  },
  {
    slug: "07-law-of-large-numbers",
    title: "Law of Large Numbers",
    description: "ทำไมค่าเฉลี่ยจาก sample ใหญ่จึงเข้าใกล้ expected value และเกี่ยวกับ backtest อย่างไร",
    section: "foundations",
    order: 7,
    estimatedMinutes: 13,
    status: "coming-soon",
    prerequisites: ["05-expected-value-and-variance"],
  },
  {
    slug: "08-central-limit-theorem",
    title: "Central Limit Theorem",
    description: "intuition ของ CLT และเหตุผลที่ Normal approximation ปรากฏบ่อยในงานสถิติ",
    section: "foundations",
    order: 8,
    estimatedMinutes: 16,
    status: "coming-soon",
    prerequisites: ["07-law-of-large-numbers"],
  },
  {
    slug: "01-edge-and-expected-value",
    title: "Edge and Expected Value",
    description: "แปล Expected Value เป็น edge ของ trader และเข้าใจว่าทำไม short-term PnL ยังผันผวนได้",
    section: "trading",
    order: 1,
    estimatedMinutes: 14,
    status: "available",
    prerequisites: ["05-expected-value-and-variance"],
  },
  {
    slug: "02-kelly-criterion",
    title: "Kelly Criterion",
    description: "คำนวณ fraction ที่ maximize log growth และเหตุผลที่ควรใช้ fractional Kelly",
    section: "trading",
    order: 2,
    estimatedMinutes: 15,
    status: "available",
    prerequisites: ["01-edge-and-expected-value"],
  },
  {
    slug: "03-risk-of-ruin",
    title: "Risk of Ruin",
    description: "ประเมินโอกาสที่ capital จะลดจนหยุดเล่นไม่ได้ แม้ strategy มี edge",
    section: "trading",
    order: 3,
    estimatedMinutes: 14,
    status: "coming-soon",
    prerequisites: ["02-kelly-criterion"],
  },
  {
    slug: "04-sharpe-sortino-calmar",
    title: "Sharpe, Sortino, Calmar Ratios",
    description: "เปรียบเทียบ risk-adjusted performance ด้วย metric ที่เน้น volatility และ drawdown ต่างกัน",
    section: "trading",
    order: 4,
    estimatedMinutes: 17,
    status: "coming-soon",
    prerequisites: ["01-edge-and-expected-value"],
  },
  {
    slug: "05-monte-carlo-simulation",
    title: "Monte Carlo Simulation for Strategy Evaluation",
    description: "ใช้ simulation เพื่อดู distribution ของผลลัพธ์ ไม่ใช่ดู backtest path เดียว",
    section: "trading",
    order: 5,
    estimatedMinutes: 20,
    status: "coming-soon",
    prerequisites: ["01-edge-and-expected-value"],
  },
  {
    slug: "06-position-sizing",
    title: "Position Sizing",
    description: "ออกแบบ position size ให้สัมพันธ์กับ volatility, confidence และ risk budget",
    section: "trading",
    order: 6,
    estimatedMinutes: 16,
    status: "coming-soon",
    prerequisites: ["02-kelly-criterion"],
  },
  {
    slug: "07-drawdown-analysis",
    title: "Drawdown Analysis",
    description: "วิเคราะห์ depth, duration และ recovery ของ drawdown เพื่อประเมินความทนทานของ strategy",
    section: "trading",
    order: 7,
    estimatedMinutes: 16,
    status: "coming-soon",
    prerequisites: ["06-position-sizing"],
  },
  {
    slug: "01-random-walks",
    title: "Random Walks",
    description: "เข้าใจ symmetric และ biased Random Walk พร้อม scaling ของ variance และ intuition สู่ Brownian Motion",
    section: "stochastic",
    order: 1,
    estimatedMinutes: 16,
    status: "available",
    prerequisites: ["02-conditional-probability"],
  },
  {
    slug: "02-markov-chains",
    title: "Markov Chains",
    description: "โมเดล state transition ที่อนาคตขึ้นกับ state ปัจจุบัน ไม่ต้องจำ path ทั้งหมด",
    section: "stochastic",
    order: 2,
    estimatedMinutes: 18,
    status: "coming-soon",
    prerequisites: ["01-random-walks"],
  },
  {
    slug: "03-martingales",
    title: "Martingales",
    description: "กระบวนการที่ expected future value เท่ากับค่าปัจจุบัน และ intuition ของ optional stopping",
    section: "stochastic",
    order: 3,
    estimatedMinutes: 19,
    status: "coming-soon",
    prerequisites: ["01-random-walks"],
  },
  {
    slug: "04-brownian-motion",
    title: "Brownian Motion / Wiener Process",
    description: "continuous-time limit ของ Random Walk ที่เป็นแกนหลักของโมเดลราคาใน finance",
    section: "stochastic",
    order: 4,
    estimatedMinutes: 20,
    status: "coming-soon",
    prerequisites: ["01-random-walks"],
  },
  {
    slug: "05-geometric-brownian-motion",
    title: "Geometric Brownian Motion",
    description: "โมเดลราคาแบบ lognormal ที่ใช้ drift และ volatility เพื่ออธิบาย price path",
    section: "stochastic",
    order: 5,
    estimatedMinutes: 20,
    status: "coming-soon",
    prerequisites: ["04-brownian-motion"],
  },
  {
    slug: "06-itos-lemma",
    title: "Ito's Lemma",
    description: "intuition ของ calculus สำหรับ stochastic process และบทบาทใน derivative pricing",
    section: "stochastic",
    order: 6,
    estimatedMinutes: 22,
    status: "coming-soon",
    prerequisites: ["04-brownian-motion"],
  },
  {
    slug: "07-black-scholes-intuition",
    title: "Black-Scholes Intuition",
    description: "เข้าใจแนวคิด replication, no-arbitrage และ risk-neutral pricing โดยไม่ลงรายละเอียด proof เต็ม",
    section: "stochastic",
    order: 7,
    estimatedMinutes: 20,
    status: "coming-soon",
    prerequisites: ["06-itos-lemma"],
  },
];

export function getLesson(section: Section, slug: string): CurriculumEntry | undefined {
  return CURRICULUM.find((lesson) => lesson.section === section && lesson.slug === slug);
}

export function getSectionLessons(section: Section): CurriculumEntry[] {
  return CURRICULUM.filter((lesson) => lesson.section === section).sort((a, b) => a.order - b.order);
}

export function getNextLesson(section: Section, slug: string): CurriculumEntry | undefined {
  const lessons = getSectionLessons(section).filter((lesson) => lesson.status === "available");
  const index = lessons.findIndex((lesson) => lesson.slug === slug);
  return index >= 0 ? lessons[index + 1] : undefined;
}

export function getPrevLesson(section: Section, slug: string): CurriculumEntry | undefined {
  const lessons = getSectionLessons(section).filter((lesson) => lesson.status === "available");
  const index = lessons.findIndex((lesson) => lesson.slug === slug);
  return index > 0 ? lessons[index - 1] : undefined;
}

export function getAllAvailableLessons(): CurriculumEntry[] {
  return CURRICULUM.filter((lesson) => lesson.status === "available").sort((a, b) => {
    const sectionOrder = SECTION_ORDER.indexOf(a.section) - SECTION_ORDER.indexOf(b.section);
    return sectionOrder || a.order - b.order;
  });
}
