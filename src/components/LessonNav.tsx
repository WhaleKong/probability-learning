import clsx from "clsx";
import { Link } from "react-router-dom";
import type { CurriculumEntry } from "../lib/types";

type LessonNavProps = {
  prev?: CurriculumEntry;
  next?: CurriculumEntry;
};

function NavButton({ lesson, direction }: { lesson?: CurriculumEntry; direction: "prev" | "next" }) {
  const label = direction === "prev" ? "← ก่อนหน้า" : "ถัดไป →";
  if (!lesson) {
    return (
      <span className="rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-400 dark:border-slate-800">
        {label}
      </span>
    );
  }

  return (
    <Link
      to={`/${lesson.section}/${lesson.slug}`}
      className={clsx(
        "focus-ring rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-800 transition hover:border-signal-500 dark:border-slate-800 dark:bg-ink-900 dark:text-slate-100",
        direction === "next" && "text-right",
      )}
    >
      <span className="block">{label}</span>
      <span className="block text-xs font-normal text-slate-500 dark:text-slate-400">{lesson.title}</span>
    </Link>
  );
}

export default function LessonNav({ prev, next }: LessonNavProps) {
  return (
    <nav className="mt-10 grid gap-3 sm:grid-cols-2" aria-label="Lesson navigation">
      <NavButton lesson={prev} direction="prev" />
      <NavButton lesson={next} direction="next" />
    </nav>
  );
}
