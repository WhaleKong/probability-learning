import ProgressBar from "../components/ProgressBar";
import ResetProgressButton from "../components/ResetProgressButton";
import ThemeToggle from "../components/ThemeToggle";
import { useProgress } from "../hooks/useProgress";
import { SECTION_META, SECTION_ORDER } from "../lib/curriculum";
import { getOverallProgress } from "../lib/progress";

export default function SettingsPage() {
  const { getSectionProgress } = useProgress();
  const overall = getOverallProgress();

  return (
    <div className="px-4 py-10">
      <div className="mx-auto max-w-3xl">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-slate-950 dark:text-white">การตั้งค่า</h1>
          <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">
            Theme และ progress ถูกเก็บไว้ใน localStorage ของ browser นี้
          </p>
        </header>

        <section className="surface rounded-lg p-5">
          <h2 className="text-lg font-semibold text-slate-950 dark:text-white">Theme</h2>
          <div className="mt-4">
            <ThemeToggle />
          </div>
        </section>

        <section className="surface mt-5 rounded-lg p-5">
          <h2 className="text-lg font-semibold text-slate-950 dark:text-white">Overall progress</h2>
          <div className="mt-4">
            <ProgressBar completed={overall.completed} total={overall.total} label="เรียนเสร็จแล้วทั้งหมด" />
          </div>
          <div className="mt-6 space-y-4">
            {SECTION_ORDER.map((section) => {
              const progress = getSectionProgress(section);
              return (
                <ProgressBar
                  key={section}
                  completed={progress.completed}
                  total={progress.total}
                  label={SECTION_META[section].title}
                />
              );
            })}
          </div>
        </section>

        <section className="surface mt-5 rounded-lg p-5">
          <h2 className="text-lg font-semibold text-slate-950 dark:text-white">Reset</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
            ล้างคำตอบ quiz และสถานะเรียนจบทั้งหมดในเครื่องนี้
          </p>
          <div className="mt-4">
            <ResetProgressButton />
          </div>
        </section>
      </div>
    </div>
  );
}
