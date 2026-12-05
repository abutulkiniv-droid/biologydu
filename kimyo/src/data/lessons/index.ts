import { lessonsGrade7to8 } from "@/data/lessons/grade7-8";
import { lessonsGrade9to10 } from "@/data/lessons/grade9-10";
import { lessonsGrade11 } from "@/data/lessons/grade11";

export const lessons = [...lessonsGrade7to8, ...lessonsGrade9to10, ...lessonsGrade11];

export function getLessonBySlug(slug: string) {
  return lessons.find((lesson) => lesson.slug === slug);
}

export function getLessonsForGrade(grade: number) {
  return lessons.filter((lesson) => lesson.grade === grade).sort((a, b) => a.order - b.order);
}

export function getLessonsByGrade(): Map<number, typeof lessons> {
  const map = new Map<number, typeof lessons>();
  for (const lesson of [...lessons].sort((a, b) => a.grade - b.grade || a.order - b.order)) {
    const list = map.get(lesson.grade) ?? [];
    list.push(lesson);
    map.set(lesson.grade, list);
  }
  return map;
}