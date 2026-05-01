import { Link } from "react-router-dom";
import ProgressBar from "../components/ProgressBar";
import SectionCard from "../components/SectionCard";
import { useProgress } from "../hooks/useProgress";
import { getOverallProgress } from "../lib/progress";
import { SECTION_ORDER } from "../lib/curriculum";

export default function HomePage() {
  const { getSectionProgress } = useProgress();
  const overall = getOverallProgress();

  return (
    <div className="px-4 py-10 sm:py-14">
      <div className="mx-auto max-w-6xl">
        <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-signal-600 dark:text-signal-500">
              Probability for Quant Traders
            </p>
            <h1 className="max-w-3xl text-4xl font-bold leading-tight text-slate-950 sm:text-5xl dark:text-white">
              เรียน Probability ให้ใช้กับ Quant Trading ได้จริง
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
              บทเรียนภาษาไทยที่คงศัพท์เทคนิคสากลไว้ครบ พร้อม quiz ท้ายบทและ progress ในเครื่องของคุณ
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/foundations/01-sample-space-and-events"
                className="focus-ring rounded-lg bg-signal-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-signal-600"
              >
                เริ่มเรียน
              </Link>
              <Link
                to="/settings"
                className="focus-ring rounded-lg border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-signal-500 dark:border-slate-800 dark:bg-ink-900 dark:text-slate-100"
              >
                ดู progress
              </Link>
            </div>
          </div>
          <div className="surface rounded-lg p-5">
            <p className="mb-4 text-sm font-semibold text-slate-700 dark:text-slate-200">ภาพรวมทั้งหมด</p>
            <ProgressBar completed={overall.completed} total={overall.total} label="เรียนเสร็จแล้ว" />
            <dl className="mt-6 grid grid-cols-3 gap-3 text-center">
              <div className="rounded-lg bg-slate-100 p-3 dark:bg-ink-800">
                <dt className="text-xs text-slate-500 dark:text-slate-400">Sections</dt>
                <dd className="mt-1 text-xl font-bold text-slate-950 dark:text-white">3</dd>
              </div>
              <div className="rounded-lg bg-slate-100 p-3 dark:bg-ink-800">
                <dt className="text-xs text-slate-500 dark:text-slate-400">Available</dt>
                <dd className="mt-1 text-xl font-bold text-slate-950 dark:text-white">5</dd>
              </div>
              <div className="rounded-lg bg-slate-100 p-3 dark:bg-ink-800">
                <dt className="text-xs text-slate-500 dark:text-slate-400">Total</dt>
                <dd className="mt-1 text-xl font-bold text-slate-950 dark:text-white">{overall.total}</dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="mt-12 grid gap-4 md:grid-cols-3">
          {SECTION_ORDER.map((section) => {
            const progress = getSectionProgress(section);
            return <SectionCard key={section} section={section} completed={progress.completed} total={progress.total} />;
          })}
        </section>

        <section className="mt-12 max-w-3xl">
          <h2 className="text-2xl font-bold text-slate-950 dark:text-white">เกี่ยวกับเว็บนี้</h2>
          <p className="mt-3 leading-8 text-slate-600 dark:text-slate-300">
            เว็บนี้ออกแบบเป็น static SPA สำหรับคนที่อยากเชื่อมคณิตศาสตร์ Probability เข้ากับการตัดสินใจแบบ Quant
            Trading ตั้งแต่พื้นฐาน event และ Bayes ไปจนถึง Random Walk และ stochastic intuition โดยไม่ต้องมีบัญชีผู้ใช้หรือ backend
          </p>
        </section>
      </div>
    </div>
  );
}
