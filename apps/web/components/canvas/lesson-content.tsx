"use client";

import type { MDXContent } from "mdx/types";
import { use } from "react";

const lessons = new Map<string, Promise<{ default: MDXContent }>>();

const loadLesson = (moduleSlug: string, lessonSlug: string) => {
  const key = `${moduleSlug}/${lessonSlug}`;
  const lesson =
    lessons.get(key) ?? import(`@/content/${moduleSlug}/${lessonSlug}.mdx`);
  lessons.set(key, lesson);
  return lesson;
};

interface LessonContentProps {
  moduleSlug: string;
  lessonSlug: string;
}

/**
 * A lesson that renders on the server and hydrates with its own chunk. A client
 * component because importing the MDX from the page puts the demos of all 65
 * lessons in one bundle.
 */
export const LessonContent = ({
  moduleSlug,
  lessonSlug,
}: LessonContentProps) => {
  const { default: Content } = use(loadLesson(moduleSlug, lessonSlug));
  return <Content />;
};
