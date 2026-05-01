import clsx from "clsx";
import katex from "katex";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { CURRICULUM, getNextLesson } from "../lib/curriculum";
import { getProgress, markLessonComplete, markQuestionAnswered } from "../lib/progress";
import type { Question } from "../lib/types";

export type QuizProps = {
  lessonSlug: string;
  questions: Question[];
};

type AnswerState = Record<string, { selected?: number; answered: boolean; correct?: boolean }>;

function getInitialAnswers(lessonSlug: string, questions: Question[]): AnswerState {
  const stored = getProgress().lessons[lessonSlug]?.quizResults ?? {};
  return Object.fromEntries(
    questions.map((question) => {
      const result = stored[question.id];
      return [
        question.id,
        result
          ? { selected: result.lastChoice, answered: true, correct: result.correct }
          : { answered: false },
      ];
    }),
  );
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function renderText(value: string): string {
  return value
    .split(/(\$[^$]+\$)/g)
    .map((part) => {
      if (part.startsWith("$") && part.endsWith("$")) {
        try {
          return katex.renderToString(part.slice(1, -1), { throwOnError: false });
        } catch {
          return escapeHtml(part);
        }
      }

      return escapeHtml(part)
        .replace(/`([^`]+)`/g, "<code>$1</code>")
        .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
        .replace(/\*([^*]+)\*/g, "<em>$1</em>");
    })
    .join("");
}

function RichText({ children, className }: { children: string; className?: string }) {
  return <span className={className} dangerouslySetInnerHTML={{ __html: renderText(children) }} />;
}

export default function Quiz({ lessonSlug, questions }: QuizProps) {
  const questionSignature = questions.map((question) => question.id).join("|");
  const [answers, setAnswers] = useState<AnswerState>(() => getInitialAnswers(lessonSlug, questions));
  const completedOnce = useRef(false);

  const answeredCount = questions.filter((question) => answers[question.id]?.answered).length;
  const score = questions.filter((question) => answers[question.id]?.correct).length;
  const lesson = useMemo(() => CURRICULUM.find((entry) => entry.slug === lessonSlug), [lessonSlug]);
  const nextLesson = lesson ? getNextLesson(lesson.section, lesson.slug) : undefined;

  useEffect(() => {
    setAnswers(getInitialAnswers(lessonSlug, questions));
    completedOnce.current = false;
  }, [lessonSlug, questionSignature]);

  useEffect(() => {
    if (questions.length === 0 || answeredCount !== questions.length || completedOnce.current) return;
    completedOnce.current = true;
    markLessonComplete(lessonSlug, score);
  }, [answeredCount, lessonSlug, questions.length, score]);

  return (
    <section className="not-prose mt-12 space-y-5" aria-labelledby="quiz-heading">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-signal-600 dark:text-signal-500">
          Quiz
        </p>
        <h2 id="quiz-heading" className="mt-1 text-2xl font-bold text-slate-950 dark:text-white">
          ทดสอบความเข้าใจ
        </h2>
      </div>

      {questions.map((question, index) => {
        const state = answers[question.id] ?? { answered: false };

        return (
          <article key={question.id} className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-ink-900">
            <h3 className="text-base font-semibold text-slate-950 dark:text-white">
              {index + 1}. <RichText>{question.question}</RichText>
            </h3>
            <div className="mt-4 space-y-3">
              {question.choices.map((choice, choiceIndex) => {
                const selected = state.selected === choiceIndex;
                const correct = question.answerIndex === choiceIndex;
                const showResult = state.answered;

                return (
                  <label
                    key={choice}
                    className={clsx(
                      "flex cursor-pointer items-start gap-3 rounded-lg border p-3 text-sm transition",
                      showResult && correct && "border-green-400 bg-green-100 dark:border-green-700 dark:bg-green-900/50",
                      showResult && selected && !correct && "border-red-400 bg-red-100 dark:border-red-700 dark:bg-red-900/50",
                      !showResult && selected && "border-signal-500 bg-signal-500/10",
                      !showResult && !selected && "border-slate-200 hover:border-signal-500 dark:border-slate-700",
                    )}
                  >
                    <input
                      type="radio"
                      name={`${lessonSlug}-${question.id}`}
                      className="mt-1"
                      checked={selected}
                      disabled={showResult}
                      onChange={() =>
                        setAnswers((current) => ({
                          ...current,
                          [question.id]: { ...current[question.id], selected: choiceIndex, answered: false },
                        }))
                      }
                    />
                    <span className="text-slate-800 dark:text-slate-100">
                      <RichText>{choice}</RichText>
                    </span>
                  </label>
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                className="focus-ring rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-50 dark:bg-white dark:text-ink-950"
                disabled={state.selected === undefined || state.answered}
                onClick={() => {
                  if (state.selected === undefined) return;
                  const isCorrect = state.selected === question.answerIndex;
                  setAnswers((current) => ({
                    ...current,
                    [question.id]: { selected: state.selected, answered: true, correct: isCorrect },
                  }));
                  markQuestionAnswered(lessonSlug, question.id, state.selected, isCorrect);
                }}
              >
                ตรวจคำตอบ
              </button>
              {state.answered ? (
                <button
                  type="button"
                  className="focus-ring rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-signal-500 dark:border-slate-700 dark:text-slate-100"
                  onClick={() =>
                    setAnswers((current) => ({
                      ...current,
                      [question.id]: { answered: false },
                    }))
                  }
                >
                  ลองอีกครั้ง
                </button>
              ) : null}
            </div>

            {state.answered ? (
              <div className="mt-4 border-l-4 border-signal-500 bg-slate-100 p-4 text-sm leading-6 text-slate-700 dark:bg-ink-800 dark:text-slate-200">
                <RichText>{question.explanation}</RichText>
              </div>
            ) : null}
          </article>
        );
      })}

      {answeredCount === questions.length ? (
        <div className="rounded-lg border border-signal-500 bg-signal-500/10 p-5">
          <p className="text-lg font-bold text-slate-950 dark:text-white">
            ตอบถูก {score} / {questions.length} ข้อ
          </p>
          {nextLesson ? (
            <Link
              to={`/${nextLesson.section}/${nextLesson.slug}`}
              className="focus-ring mt-4 inline-flex rounded-lg bg-signal-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-signal-600"
            >
              ไปบทถัดไป
            </Link>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
