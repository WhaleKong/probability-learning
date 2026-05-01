import { MDXProvider } from "@mdx-js/react";
import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import LessonNav from "../components/LessonNav";
import Quiz, { type QuizProps } from "../components/Quiz";
import { getLesson, getNextLesson, getPrevLesson, getSectionLessons, SECTION_META } from "../lib/curriculum";
import { getLessonModule } from "../lib/content";
import type { Section } from "../lib/types";
import NotFoundPage from "./NotFoundPage";

type LessonPageProps = {
  section: Section;
};

export default function LessonPage({ section }: LessonPageProps) {
  const { slug = "" } = useParams();
  const lesson = getLesson(section, slug);
  const module = getLessonModule(section, slug);
  const sectionLessons = getSectionLessons(section);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!lesson || lesson.status !== "available" || !module) {
    return <NotFoundPage />;
  }

  const { Component } = module;
  const prev = getPrevLesson(section, slug);
  const next = getNextLesson(section, slug);

  const mdxComponents = {
    Quiz: (props: Omit<QuizProps, "lessonSlug">) => <Quiz {...props} lessonSlug={slug} />,
  };

  return (
    <div>
      <div className="sticky top-[65px] z-30 border-b border-slate-200 bg-white/90 px-4 py-3 backdrop-blur dark:border-slate-800 dark:bg-ink-950/90">
        <div className="mx-auto flex max-w-5xl flex-col gap-1 text-sm sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <Link to={`/${section}`} className="font-medium text-signal-600 hover:underline dark:text-signal-500">
              {SECTION_META[section].title}
            </Link>
            <span className="mx-2 text-slate-400">/</span>
            <span className="text-slate-700 dark:text-slate-200">{lesson.title}</span>
          </div>
          <span className="shrink-0 text-slate-500 dark:text-slate-400">
            บทที่ {lesson.order} / {sectionLessons.length}
          </span>
        </div>
      </div>

      <article className="mx-auto max-w-3xl px-4 py-10">
        <header className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-signal-600 dark:text-signal-500">
            {SECTION_META[section].shortTitle}
          </p>
          <h1 className="text-3xl font-bold leading-tight text-slate-950 dark:text-white">{lesson.title}</h1>
          <p className="mt-4 leading-8 text-slate-600 dark:text-slate-300">{lesson.description}</p>
        </header>

        <div className="prose prose-slate max-w-none dark:prose-invert prose-headings:scroll-mt-28 prose-a:text-signal-600 dark:prose-a:text-signal-500">
          <MDXProvider components={mdxComponents}>
            <Component />
          </MDXProvider>
        </div>

        <LessonNav prev={prev} next={next} />
      </article>
    </div>
  );
}
