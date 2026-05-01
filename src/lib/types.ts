import type { ComponentType } from "react";

export type Section = "foundations" | "trading" | "stochastic";

export type LessonStatus = "available" | "coming-soon";

export type CurriculumEntry = {
  slug: string;
  title: string;
  description: string;
  section: Section;
  order: number;
  estimatedMinutes: number;
  status: LessonStatus;
  prerequisites?: string[];
};

export type Question = {
  id: string;
  question: string;
  choices: string[];
  answerIndex: number;
  explanation: string;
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

export type LessonModule = {
  Component: ComponentType;
  frontmatter: LessonFrontmatter;
};

export type QuizResult = {
  correct: boolean;
  attempts: number;
  lastChoice: number;
};

export type LessonProgress = {
  completed: boolean;
  completedAt?: string;
  quizResults: Record<string, QuizResult>;
  bestScore: number;
};

export type Progress = {
  version: 1;
  lessons: Record<string, LessonProgress>;
};

export type ThemeMode = "light" | "dark" | "system";
