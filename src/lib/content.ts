import type { LessonFrontmatter, LessonModule, Section } from "./types";
import type { ComponentType } from "react";

type RawLessonModule = {
  default: ComponentType;
  frontmatter: LessonFrontmatter;
};

const modules = import.meta.glob<RawLessonModule>("../content/**/*.mdx", { eager: true });

const lessonModules = new Map<string, LessonModule>();

for (const [path, mod] of Object.entries(modules)) {
  const match = path.match(/\.\.\/content\/([^/]+)\/(.+)\.mdx$/);
  if (!match) continue;

  const section = match[1] as Section;
  const slug = match[2];
  lessonModules.set(`${section}/${slug}`, {
    Component: mod.default,
    frontmatter: mod.frontmatter,
  });
}

export function getLessonModule(section: Section, slug: string): LessonModule | undefined {
  return lessonModules.get(`${section}/${slug}`);
}

export function getAllLessonSlugs(): { section: Section; slug: string }[] {
  return Array.from(lessonModules.entries()).map(([key]) => {
    const [section, slug] = key.split("/") as [Section, string];
    return { section, slug };
  });
}
