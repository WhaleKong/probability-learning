# Probability Learning Website for Quant Traders — Spec

## 1. Overview

เว็บไซต์เรียนรู้ความน่าจะเป็น (Probability) สำหรับ Quant Trader ตั้งแต่ระดับเริ่มต้นถึงขั้นสูง เนื้อหาเป็นภาษาไทย โดยศัพท์เทคนิคใน quant/probability/finance ใช้ภาษาอังกฤษตามมาตรฐานสากล

**เป้าหมาย:** static site ที่อ่านบทความ + ทำ multiple-choice quiz ท้ายบท + track progress ใน localStorage

**Target audience:** ผู้สนใจ quant trading ที่ต้องการพื้นฐานคณิตศาสตร์ ตั้งแต่ beginner ไปจนถึงคนที่อยากเข้าใจ stochastic processes

---

## 2. Tech Stack

- **Build tool:** Vite 5 (พร้อม `@vitejs/plugin-react`) — output เป็น static SPA ใน `dist/`
- **UI:** React 18 + TypeScript (strict mode)
- **Routing:** React Router v6 (`react-router-dom`) — BrowserRouter, routes ทั้งหมด generate มาจาก `lib/curriculum.ts`
- **Styling:** Tailwind CSS
- **Theme:** custom hook `useTheme` ใช้ `localStorage` + class on `<html>` (ไม่ต้องใช้ next-themes — ของเขา tied กับ Next.js)
- **Content:** MDX ผ่าน `@mdx-js/rollup` + `remark-frontmatter` + `remark-mdx-frontmatter` — frontmatter export เป็น named export `frontmatter` จาก MDX module
- **MDX loading:** ใช้ `import.meta.glob('./content/**/*.mdx', { eager: true })` ใน `lib/content.ts` เพื่อรวบรวมทุกบทตอน build time
- **Math rendering:** KaTeX (`remark-math` + `rehype-katex`) — รองรับทั้ง inline `$...$` และ block `$$...$$`
- **Fonts:** Inter (body) + JetBrains Mono (code) โหลดผ่าน `@fontsource/inter` + `@fontsource/jetbrains-mono`
- **Deploy target:** static host ใดๆ ก็ได้ — Netlify, Vercel, GitHub Pages, Cloudflare Pages, S3 (ผลลัพธ์เป็นไฟล์ HTML/CSS/JS ใน `dist/`)
- **Node version:** 20.x ขึ้นไป
- **Package manager:** npm (lockfile = `package-lock.json`)

ห้ามเพิ่ม backend, database, server-side rendering, หรือ user authentication ใดๆ — โปรเจกต์นี้เป็น pure SPA

---

## 3. Project Structure

```
probability_learning_website/
├── index.html                      # Vite entry HTML
├── src/
│   ├── main.tsx                    # ReactDOM.createRoot + RouterProvider
│   ├── App.tsx                     # Root layout (nav + outlet + footer)
│   ├── routes.tsx                  # React Router route table (generate จาก curriculum)
│   ├── index.css                   # Tailwind directives + KaTeX CSS import + font-face
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── SectionPage.tsx         # ใช้ร่วมทั้ง 3 sections, อ่าน section จาก URL param
│   │   ├── LessonPage.tsx          # ใช้ร่วมทุกบท, dynamic import MDX จาก slug
│   │   ├── SettingsPage.tsx
│   │   └── NotFoundPage.tsx
│   ├── components/
│   │   ├── Quiz.tsx
│   │   ├── LessonNav.tsx
│   │   ├── ProgressBar.tsx
│   │   ├── SectionCard.tsx
│   │   ├── LessonListItem.tsx
│   │   ├── TopNav.tsx
│   │   ├── ThemeToggle.tsx
│   │   └── ResetProgressButton.tsx
│   ├── lib/
│   │   ├── curriculum.ts           # Single source of truth ของ lesson list
│   │   ├── content.ts              # MDX loading via import.meta.glob
│   │   ├── progress.ts             # localStorage helpers
│   │   ├── theme.ts                # theme apply/read helpers
│   │   └── types.ts                # Shared TypeScript types
│   ├── hooks/
│   │   ├── useProgress.ts
│   │   └── useTheme.ts
│   └── content/
│       ├── foundations/
│       │   ├── 01-sample-space-and-events.mdx
│       │   └── 02-conditional-probability.mdx
│       ├── trading/
│       │   ├── 01-edge-and-expected-value.mdx
│       │   └── 02-kelly-criterion.mdx
│       └── stochastic/
│           └── 01-random-walks.mdx
├── public/
│   └── (images, ถ้ามี)
├── vite.config.ts                  # Vite + React + MDX plugin + KaTeX
├── tailwind.config.ts
├── postcss.config.js
├── tsconfig.json
├── tsconfig.node.json
├── package.json
└── README.md
```

**Routing convention** (สร้างใน `src/routes.tsx`):

| Path | Component |
|---|---|
| `/` | `HomePage` |
| `/foundations` | `SectionPage` (section="foundations") |
| `/foundations/:slug` | `LessonPage` (section="foundations") |
| `/trading` | `SectionPage` (section="trading") |
| `/trading/:slug` | `LessonPage` (section="trading") |
| `/stochastic` | `SectionPage` (section="stochastic") |
| `/stochastic/:slug` | `LessonPage` (section="stochastic") |
| `/settings` | `SettingsPage` |
| `*` | `NotFoundPage` |

---

## 4. Curriculum Structure

3 sections เรียงตาม learning path:

### 4.1 Foundations (พื้นฐานความน่าจะเป็น)
1. Sample space and events
2. Conditional probability and Bayes' theorem
3. Random variables (discrete and continuous)
4. Common distributions (Bernoulli, Binomial, Normal, Lognormal, Poisson)
5. Expected value and variance
6. Covariance and correlation
7. Law of large numbers
8. Central Limit Theorem

### 4.2 Applied to Trading (ประยุกต์กับการเทรด)
1. Edge and expected value
2. Kelly Criterion (full + fractional)
3. Risk of ruin
4. Sharpe, Sortino, Calmar ratios
5. Monte Carlo simulation for strategy evaluation
6. Position sizing
7. Drawdown analysis

### 4.3 Stochastic Processes (กระบวนการสุ่ม)
1. Random walks (symmetric and biased)
2. Markov chains
3. Martingales (รวม optional stopping theorem)
4. Brownian motion / Wiener process
5. Geometric Brownian Motion (price modeling)
6. Itô's lemma (intuition)
7. Black-Scholes intuition

**MVP เนื้อหาที่ต้องเขียนจริง 5 บท** (ที่เหลือเป็น `status: "coming-soon"` ใน curriculum):
- `foundations/01-sample-space-and-events`
- `foundations/02-conditional-probability`
- `trading/01-edge-and-expected-value`
- `trading/02-kelly-criterion`
- `stochastic/01-random-walks`

ทุกบทใน curriculum ต้องมี entry ใน `lib/curriculum.ts` พร้อม metadata เต็ม (รวมบทที่ยัง coming-soon)

---

## 5. Data Model

### 5.1 `lib/types.ts`

```ts
export type Section = "foundations" | "trading" | "stochastic";

export type LessonStatus = "available" | "coming-soon";

export type CurriculumEntry = {
  slug: string;                      // unique ใน section, เช่น "kelly-criterion"
  title: string;                     // เช่น "Kelly Criterion"
  description: string;               // 1-2 ประโยค
  section: Section;
  order: number;                     // เริ่มที่ 1, unique ใน section
  estimatedMinutes: number;
  status: LessonStatus;
  prerequisites?: string[];          // slug ของบทอื่น (optional, แสดงเป็น hint)
};

export type Question = {
  id: string;                        // unique ภายในบท เช่น "q1"
  question: string;                  // รองรับ KaTeX ผ่าน $...$
  choices: string[];                 // 2-6 ตัวเลือก
  answerIndex: number;               // 0-based index
  explanation: string;               // แสดงหลังตอบ (ทั้งถูกและผิด)
};

export type LessonFrontmatter = {
  slug: string;
  title: string;
  description: string;
  section: Section;
  order: number;
  estimatedMinutes: number;
  prerequisites?: string[];
};
```

### 5.2 `lib/curriculum.ts`

Export array `CURRICULUM: CurriculumEntry[]` ที่มีทุกบท (ทั้ง available และ coming-soon)

Helper functions:
- `getLesson(section, slug): CurriculumEntry | undefined`
- `getSectionLessons(section): CurriculumEntry[]` (sorted by `order`)
- `getNextLesson(section, slug): CurriculumEntry | undefined`
- `getPrevLesson(section, slug): CurriculumEntry | undefined`
- `getAllAvailableLessons(): CurriculumEntry[]`

### 5.3 localStorage schema

Key: `prob-learn-progress-v1`

```ts
type Progress = {
  version: 1;
  lessons: {
    [lessonSlug: string]: {
      completed: boolean;
      completedAt?: string;          // ISO 8601
      quizResults: {
        [questionId: string]: {
          correct: boolean;
          attempts: number;
          lastChoice: number;
        };
      };
      bestScore: number;             // จำนวนข้อตอบถูกครั้งล่าสุด
    };
  };
};
```

`completed = true` เมื่อ user ตอบครบทุกข้อใน quiz ของบทนั้น (ไม่จำเป็นต้องถูกหมด)

---

## 6. Core Modules

### 6.1 `lib/progress.ts`

Pure functions ที่ทำงานกับ localStorage โดยตรง ทุก function guard ด้วย `try/catch` (เผื่อ localStorage ใช้ไม่ได้/full) และ return safe default ถ้า parse fail

API:
- `getProgress(): Progress`
- `markQuestionAnswered(slug: string, qid: string, choiceIndex: number, isCorrect: boolean): void`
- `markLessonComplete(slug: string, score: number): void`
- `getLessonStatus(slug: string): "not-started" | "in-progress" | "completed"`
- `getSectionProgress(section: Section): { completed: number; total: number }`
- `resetProgress(): void`

หลังจาก mutation ทุกครั้ง dispatch custom event `window.dispatchEvent(new Event("prob-learn-progress-changed"))` เพื่อให้ hook subscribe ได้

### 6.2 `hooks/useProgress.ts`

React hook ที่:
- Subscribe `storage` event (cross-tab) + custom event `prob-learn-progress-changed` (same tab)
- Return `{ progress, getLessonStatus, getSectionProgress }`
- Re-render component เมื่อ progress เปลี่ยน
- ใช้ `useSyncExternalStore` ถ้าเหมาะ (เพราะเป็น external store จริงๆ)

### 6.4 `hooks/useTheme.ts` + `lib/theme.ts`

- รองรับ 3 mode: `"light" | "dark" | "system"`
- เก็บ preference ใน localStorage key `prob-learn-theme-v1`
- Apply โดย toggle class `dark` บน `<html>` (Tailwind dark mode)
- ตอน app startup (ใน `index.html` หรือ `main.tsx` ก่อน React mount) ให้ inline script อ่าน preference + apply class ก่อน เพื่อกัน FOUC

### 6.3 `lib/content.ts`

ใช้ Vite's `import.meta.glob` เพื่อ collect MDX modules ทั้งหมดตอน build

```ts
// pseudo-code
const modules = import.meta.glob<{
  default: React.ComponentType;
  frontmatter: LessonFrontmatter;
}>('../content/**/*.mdx', { eager: true });

// build map: { "foundations/01-sample-space-and-events": { Component, frontmatter } }
```

API:
- `getLessonModule(section, slug): { Component: React.ComponentType, frontmatter: LessonFrontmatter } | undefined`
- `getAllLessonSlugs(): { section: Section, slug: string }[]` (ใช้สำหรับ generate route table หรือ validate กับ curriculum)

`frontmatter` named export มาจาก `remark-mdx-frontmatter` plugin (ตั้งค่าใน `vite.config.ts`)

---

## 7. UI / Pages

### 7.1 Root layout (`src/App.tsx`)

- Wrap children ด้วย `<Outlet />` จาก react-router
- Mount `useTheme` hook ที่ root เพื่อ apply class ตอน mode เปลี่ยน
- Top nav (`<TopNav>`, sticky): ลิงก์ Logo (homepage) | Foundations | Trading | Stochastic | Settings + ThemeToggle
- Mobile: hamburger menu (collapsible)
- Footer: สั้นๆ เช่น "© 2026 — Built for learning"
- Import `katex/dist/katex.min.css` ใน `src/index.css`
- Import font CSS จาก `@fontsource/*` ใน `src/main.tsx`

### 7.2 Homepage (`/`)

- Hero section: ชื่อเว็บ + tagline 1 ประโยค + CTA "เริ่มเรียน" → `/foundations/01-sample-space-and-events`
- 3 SectionCard เรียงเป็น grid (responsive: 3 cols desktop, 1 col mobile)
- แต่ละ card แสดง: ชื่อ section, คำอธิบายสั้น, จำนวนบท (`8 บท`), progress bar (`3/8 บทเสร็จแล้ว`)
- Section: "เกี่ยวกับเว็บนี้" — ย่อหน้าสั้นๆ อธิบายเป้าหมาย

### 7.3 Section landing (`/foundations`, `/trading`, `/stochastic`)

- Header: ชื่อ section + คำอธิบาย 1 ย่อหน้า
- Progress summary: `เรียนเสร็จแล้ว X/Y บท`
- List ของบทเรียน:
  - บทที่ `available`: clickable → `/<section>/<slug>` แสดง icon `[ ]` หรือ `[✓]` + title + estimated time + description
  - บทที่ `coming-soon`: disabled (สีเทา, cursor not-allowed) แสดง badge "Coming soon"

### 7.4 Lesson page (`/<section>/<slug>`)

- อ่าน `section` (จาก parent route config) + `slug` (จาก `useParams`) → lookup จาก `getLessonModule(section, slug)`
- ถ้าไม่เจอ MDX module หรือ entry ใน curriculum เป็น `coming-soon` → `<Navigate to="/404" />` หรือ render `<NotFoundPage />`
- Sticky top bar (ใต้ root nav): section name + breadcrumb + lesson title + ตำแหน่ง (`บทที่ 3 / 10`)
- Content area: render `<Component />` จาก MDX module, max-width ~720px, line-height สบายตา, prose styling (`prose dark:prose-invert`)
- Quiz block อยู่ท้าย MDX (เขียนใน MDX เอง)
- LessonNav ล่างสุด: ปุ่ม "← ก่อนหน้า" และ "ถัดไป →" (disabled ถ้าไม่มีบทถัดไป/ก่อนหน้า)
- เมื่อเปลี่ยน lesson (slug เปลี่ยน) → scroll ไปบนสุด (`window.scrollTo(0, 0)` ใน `useEffect`)

### 7.5 Settings (`/settings`)

- หัวข้อ: "การตั้งค่า"
- Theme toggle (Dark / Light / System)
- Overall progress: `เรียนเสร็จแล้ว X/Y บท ทั้งหมด`
- Per-section progress bars
- Reset button: "ลบ progress ทั้งหมด" — มี confirm dialog (browser `confirm()` ก็พอ) — เคลียร์ key `prob-learn-progress-v1`

---

## 8. Quiz Component (`components/Quiz.tsx`)

**Props:**
```ts
type QuizProps = {
  lessonSlug: string;       // ส่งจาก lesson page ผ่าน MDX components ก็ได้, หรือ MDX ใส่เอง
  questions: Question[];
};
```

**ทางเลือกในการส่ง `lessonSlug`:**
- วิธีง่าย: MDX เขียน `<Quiz lessonSlug="kelly-criterion" questions={[...]} />` ตรงๆ
- วิธีดีกว่า: lesson page wrap children ด้วย `<MDXProvider components={{ Quiz: ... }}>` ที่ inject `lessonSlug` ผ่าน React Context — เลือกวิธีนี้ถ้าทำได้สะอาด ไม่งั้น fallback ไปวิธีง่าย

**Behavior:**
1. Render คำถามทุกข้อในรูปแบบ list (ไม่ใช่ทีละข้อ — ผู้ใช้เห็นทั้งหมดและตอบเป็นข้อๆ)
2. แต่ละคำถาม:
   - แสดงเลขข้อ + คำถาม (รองรับ KaTeX)
   - Radio buttons สำหรับ choices
   - ปุ่ม "ตรวจคำตอบ" (disabled จนกว่าจะเลือก)
   - หลังตอบ: highlight choice ที่เลือก (เขียว/แดง) + แสดง choice ที่ถูกต้อง (เขียว) + แสดง explanation block
   - ปุ่ม "ลองอีกครั้ง" reset เฉพาะข้อนั้น
3. ทุกครั้งที่ตอบ → เรียก `markQuestionAnswered(lessonSlug, qid, choiceIndex, isCorrect)`
4. เมื่อตอบครบทุกข้อ → แสดง summary "ตอบถูก X / Y ข้อ" + เรียก `markLessonComplete(lessonSlug, score)` + แสดงปุ่มลิงก์ไป next lesson
5. ถ้า user เข้าหน้านี้ใหม่ → restore state จาก localStorage (แสดงคำตอบเดิม + explanation ที่เคยเห็น)

**Styling:**
- Card-style แต่ละข้อ
- ใช้สี Tailwind: `bg-green-100/dark:bg-green-900` สำหรับถูก, `bg-red-100/dark:bg-red-900` สำหรับผิด
- Explanation block: bg neutral, border ซ้ายเข้ม
- รองรับ markdown ใน explanation (อย่างน้อย bold/italic/code) — ใช้ `react-markdown` หรือ render simple ก็ได้

---

## 9. MDX Lesson Convention

ทุก lesson MDX ต้องมี:

**Frontmatter:**
```yaml
---
slug: kelly-criterion
title: "Kelly Criterion"
description: "วิธีคำนวณขนาด position ที่เหมาะสมเพื่อ maximize log growth ในระยะยาว"
section: trading
order: 2
estimatedMinutes: 15
prerequisites: ["edge-and-expected-value"]
---
```

**Body sections (แนะนำให้ครบ):**
- `## บทนำ` — concept คืออะไร, ทำไมต้องเรียน
- `## หลักการ` — เนื้อหาหลัก พร้อมสูตร
- `## ตัวอย่าง` — worked example 1-2 ตัวอย่าง
- `## ประยุกต์กับการเทรด` — เฉพาะบทใน foundations/stochastic (เชื่อมไปการใช้งานจริง)
- `## สรุป` — bullet 3-5 ข้อ key takeaways
- `<Quiz ... />` — quiz block ท้ายบท (อย่างน้อย 3 ข้อ)

**กฎ:**
- ใช้ภาษาไทยเป็นหลัก
- ศัพท์เทคนิค quant/probability/finance ใช้ภาษาอังกฤษ (เช่น Kelly Criterion, Expected Value, Sharpe Ratio, Random Walk, Brownian Motion, Bayes' Theorem)
- สูตรทุกตัวห่อด้วย `$...$` (inline) หรือ `$$...$$` (block)
- รูป (ถ้ามี) อยู่ใน `public/images/<section>/<slug>/`

---

## 10. Sample Lesson Content (ที่ codex ต้องเขียน)

ทั้ง 5 บทต่อไปนี้ต้องเขียนให้ครบ เนื้อหาควรถูกต้องตามหลักวิชา ภาษาไทยอ่านลื่น มี quiz ≥ 3 ข้อพร้อม explanation:

### 10.1 `foundations/01-sample-space-and-events.mdx`
- Sample space ($\Omega$), event, probability axioms (Kolmogorov)
- Union/intersection/complement
- ตัวอย่าง: dice, card draws

### 10.2 `foundations/02-conditional-probability.mdx`
- Conditional probability $P(A|B)$
- Independence
- Bayes' theorem พร้อม intuition (prior/likelihood/posterior)
- ตัวอย่าง: medical test, market regime detection

### 10.3 `trading/01-edge-and-expected-value.mdx`
- EV formula, edge ในมุมมอง trader
- ตัวอย่าง: coin flip with payoff, mean reversion trade
- ทำไม positive EV ระยะสั้นไม่ใช่กำไรรับประกัน

### 10.4 `trading/02-kelly-criterion.mdx`
- สูตร Kelly: $f^* = \frac{bp - q}{b}$
- Continuous version (สั้นๆ): $f^* = \mu / \sigma^2$
- ทำไมต้อง fractional Kelly (volatility, model risk)
- ตัวอย่างคำนวณ pos size

### 10.5 `stochastic/01-random-walks.mdx`
- Symmetric random walk, biased walk
- Expected position, variance scaling ($\sqrt{n}$)
- เชื่อมไปราคาหุ้น (intuition สำหรับ Brownian motion)
- ตัวอย่างคำนวณ probability การถึงระดับ X

---

## 11. Configuration Details

### 11.1 `vite.config.ts`

```ts
// pseudo-config
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import mdx from "@mdx-js/rollup";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import remarkFrontmatter from "remark-frontmatter";
import remarkMdxFrontmatter from "remark-mdx-frontmatter";

export default defineConfig({
  plugins: [
    {
      enforce: "pre",
      ...mdx({
        remarkPlugins: [
          remarkFrontmatter,
          [remarkMdxFrontmatter, { name: "frontmatter" }],
          remarkMath,
        ],
        rehypePlugins: [rehypeKatex],
        providerImportSource: "@mdx-js/react",
      }),
    },
    react({ include: /\.(mdx|tsx|ts|jsx|js)$/ }),
  ],
});
```

### 11.2 `tailwind.config.ts`

- `darkMode: "class"`
- Content paths: `./index.html`, `./src/**/*.{ts,tsx}`, `./src/content/**/*.mdx`
- Plugin: `@tailwindcss/typography`

### 11.3 `index.html`

ใน `<head>` ใส่ inline script เพื่อ apply theme ก่อน React mount (กัน FOUC):

```html
<script>
  (function() {
    try {
      var pref = localStorage.getItem("prob-learn-theme-v1");
      var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      var dark = pref === "dark" || (!pref && prefersDark) || (pref === "system" && prefersDark);
      // default = dark ถ้าไม่มี preference
      if (!pref) dark = true;
      if (dark) document.documentElement.classList.add("dark");
    } catch (e) {}
  })();
</script>
```

### 11.4 Dependencies (npm packages)

**Runtime:**
- `react`, `react-dom`
- `react-router-dom`
- `@mdx-js/react`
- `katex`
- `@fontsource/inter`, `@fontsource/jetbrains-mono`
- `clsx`

**Dev:**
- `vite`, `@vitejs/plugin-react`
- `typescript`, `@types/react`, `@types/react-dom`
- `tailwindcss`, `postcss`, `autoprefixer`, `@tailwindcss/typography`
- `@mdx-js/rollup`, `@types/mdx`
- `remark-math`, `rehype-katex`
- `remark-frontmatter`, `remark-mdx-frontmatter`

ห้ามเพิ่ม dependencies เกินจำเป็น

### 11.5 npm scripts

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc --noEmit && vite build",
    "preview": "vite preview",
    "typecheck": "tsc --noEmit"
  }
}
```

---

## 12. Acceptance Criteria

โปรเจกต์ถือว่าเสร็จเมื่อ:

1. รัน `npm install && npm run dev` ขึ้นได้ที่ `http://localhost:5173` ไม่มี error
2. รัน `npm run build` ผ่าน, เกิด folder `dist/` ที่ deploy ได้ทันที (test ด้วย `npm run preview`)
3. Homepage โหลดและแสดง 3 section cards พร้อม progress (เริ่มต้น 0/N)
4. Navigation ไป section landing → lesson ทำงาน
5. ทั้ง 5 lesson MDX render ได้ครบ พร้อมสูตร KaTeX
6. Quiz ใช้งานได้: เลือก → ตรวจ → เห็น explanation → ตอบครบ → score ถูกบันทึกใน localStorage
7. กลับมาหน้าเดิม → quiz state restore ถูกต้อง
8. Section landing แสดง progress สอดคล้องกับ localStorage (เช่น "1/8 บทเสร็จแล้ว")
9. Settings page: toggle theme ทำงาน, reset progress เคลียร์ทั้งหมด, มี confirm
10. บทที่ `coming-soon` แสดง disabled ใน section landing, click ไม่ได้
11. Mobile responsive: ทุกหน้าใช้งานได้บนหน้าจอ 375px
12. Dark mode default + toggle ได้
13. ไม่มี TypeScript error (`tsc --noEmit` ผ่าน)
14. ไม่มี console error/warning ที่ runtime
15. README มีคำสั่งรัน, deploy, และวิธีเพิ่มบทใหม่ (สร้าง MDX + เพิ่ม entry ใน curriculum.ts)

---

## 13. Out of Scope (อย่าทำ)

- Backend / database / API routes
- User accounts / authentication / cloud progress sync
- Interactive simulations (Monte Carlo widget, distribution visualizer) — เก็บไว้ทำเฟสถัดไป
- Search functionality
- i18n / language switcher
- Comments / discussion features
- Analytics
- บทเรียน 25 บทที่เหลือ (เขียนเฉพาะ 5 บทตามรายการในข้อ 10, ที่เหลือ mark `coming-soon` ใน curriculum)
- Numeric input quiz / coding exercise quiz — เฉพาะ multiple choice เท่านั้น
- Animations เกินจำเป็น (transition พื้นฐานพอ)

---

## 14. Notes for Implementer

- **YAGNI:** อย่าสร้าง abstraction ที่ยังไม่ใช้ (เช่น i18n layer, plugin system, complex state management) — ใช้ React state + localStorage ตรงๆ พอ
- **Pure SPA:** ไม่มี SSR, ไม่ต้องกังวล hydration — render localStorage state ได้ทันทีใน `useEffect` หรือ initial state
- **Curriculum เป็น source of truth:** หน้า landing, navigation, progress, route table ทั้งหมดอ่านจาก `lib/curriculum.ts` — อย่า hardcode lesson list ที่อื่น
- **MDX module map vs curriculum:** บทใน curriculum ที่ `status: "available"` ต้องมี MDX file ที่ตรงกัน (validate ใน `getAllLessonSlugs` หรือ assert ตอน build)
- **ภาษา:** เนื้อหา + UI label เป็นภาษาไทย, ศัพท์เทคนิค quant/probability/finance ใช้อังกฤษ (อย่าแปลคำเช่น "Kelly Criterion" หรือ "Expected Value" เป็นไทย)
- **Quiz state restore:** localStorage ต้อง survive page reload — ทดสอบโดย refresh หน้า lesson หลังตอบ quiz แล้วเช็คว่าคำตอบและ explanation ยังอยู่
- **Accessibility:** ใช้ semantic HTML, label ครบ, keyboard navigable (โดยเฉพาะ quiz radio buttons)
- **Routing for static hosts:** ตั้ง host ให้ fallback ทุก unknown route → `index.html` (SPA fallback) — ใส่ `_redirects` (Netlify) หรือ `vercel.json` rewrite ถ้าจำเป็น แต่ไม่ต้อง config อะไรในโปรเจกต์ถ้า host ผ่าน Vercel/Cloudflare Pages auto-detect Vite
