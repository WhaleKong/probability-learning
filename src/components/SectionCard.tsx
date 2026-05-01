import { Link } from "react-router-dom";
import { getSectionLessons, SECTION_META } from "../lib/curriculum";
import type { Section } from "../lib/types";
import ProgressBar from "./ProgressBar";

type SectionCardProps = {
  section: Section;
  completed: number;
  total: number;
};

export default function SectionCard({ section, completed, total }: SectionCardProps) {
  const lessons = getSectionLessons(section);

  return (
    <Link
      to={`/${section}`}
      className="surface focus-ring group rounded-lg p-5 transition hover:-translate-y-0.5 hover:border-signal-500"
    >
      <div className="mb-5">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-signal-600 dark:text-signal-500">
          {SECTION_META[section].title}
        </p>
        <h2 className="text-xl font-bold text-slate-950 dark:text-white">
          {SECTION_META[section].shortTitle}
        </h2>
        <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
          {SECTION_META[section].description}
        </p>
      </div>
      <ProgressBar completed={completed} total={total} label={`${lessons.length} บท`} />
    </Link>
  );
}
