import LessonListItem from "../components/LessonListItem";
import ProgressBar from "../components/ProgressBar";
import { useProgress } from "../hooks/useProgress";
import { getSectionLessons, SECTION_META } from "../lib/curriculum";
import type { Section } from "../lib/types";

type SectionPageProps = {
  section: Section;
};

export default function SectionPage({ section }: SectionPageProps) {
  const lessons = getSectionLessons(section);
  const { getLessonStatus, getSectionProgress } = useProgress();
  const progress = getSectionProgress(section);

  return (
    <div className="px-4 py-10">
      <div className="mx-auto max-w-4xl">
        <header className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-signal-600 dark:text-signal-500">
            {SECTION_META[section].title}
          </p>
          <h1 className="text-3xl font-bold text-slate-950 dark:text-white">{SECTION_META[section].shortTitle}</h1>
          <p className="mt-4 max-w-3xl leading-8 text-slate-600 dark:text-slate-300">
            {SECTION_META[section].description}
          </p>
        </header>

        <div className="surface mb-6 rounded-lg p-5">
          <ProgressBar completed={progress.completed} total={progress.total} label="เรียนเสร็จแล้ว" />
        </div>

        <div className="space-y-3">
          {lessons.map((lesson) => (
            <LessonListItem key={lesson.slug} lesson={lesson} status={getLessonStatus(lesson.slug)} />
          ))}
        </div>
      </div>
    </div>
  );
}
