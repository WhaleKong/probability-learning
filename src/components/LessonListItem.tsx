import clsx from "clsx";
import { Link } from "react-router-dom";
import type { CurriculumEntry } from "../lib/types";

type LessonListItemProps = {
  lesson: CurriculumEntry;
  status: "not-started" | "in-progress" | "completed";
};

export default function LessonListItem({ lesson, status }: LessonListItemProps) {
  const icon = status === "completed" ? "✓" : status === "in-progress" ? "…" : "";
  const content = (
    <article
      className={clsx(
        "rounded-lg border p-4 transition",
        lesson.status === "available"
          ? "border-slate-200 bg-white hover:border-signal-500 dark:border-slate-800 dark:bg-ink-900"
          : "cursor-not-allowed border-slate-200 bg-slate-100 opacity-70 dark:border-slate-800 dark:bg-ink-800",
      )}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex gap-3">
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded border border-slate-300 text-sm font-bold text-signal-600 dark:border-slate-700">
            {icon}
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-semibold text-slate-950 dark:text-white">
                บทที่ {lesson.order}: {lesson.title}
              </h3>
              {lesson.status === "coming-soon" ? (
                <span className="rounded-full bg-slate-200 px-2 py-0.5 text-xs font-medium text-slate-600 dark:bg-slate-700 dark:text-slate-200">
                  Coming soon
                </span>
              ) : null}
            </div>
            <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{lesson.description}</p>
            {lesson.prerequisites?.length ? (
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                Prerequisites: {lesson.prerequisites.join(", ")}
              </p>
            ) : null}
          </div>
        </div>
        <span className="shrink-0 text-sm text-slate-500 dark:text-slate-400">{lesson.estimatedMinutes} นาที</span>
      </div>
    </article>
  );

  if (lesson.status !== "available") return content;

  return (
    <Link to={`/${lesson.section}/${lesson.slug}`} className="focus-ring block rounded-lg">
      {content}
    </Link>
  );
}
