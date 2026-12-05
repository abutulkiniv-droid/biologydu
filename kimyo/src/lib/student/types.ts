import type { Localized } from "@/i18n/types";

export interface QuizQuestionResult {
  id: string;
  correctIndex: number;
  explanation: Localized;
}

export interface QuizSubmitResult {
  ok: boolean;
  error?: "auth" | "notFound" | "invalid" | "unknown";
  score?: number;
  total?: number;
  saved?: boolean;
  results?: QuizQuestionResult[];
}

export interface SimpleActionResult {
  ok: boolean;
  error?: "auth" | "notFound" | "invalid" | "unknown";
  saved?: boolean;
}

export interface DashboardAttempt {
  id: string;
  quizSlug: string;
  quizTitle: Localized;
  score: number;
  total: number;
  createdAt: string;
}

export interface DashboardBookmark {
  slug: string;
  title: Localized;
  grade: number;
  status: string;
  palette: string;
  createdAt: string;
}

export interface DashboardLessonProgress {
  slug: string;
  title: Localized;
  grade: number;
  status: "in_progress" | "completed";
  updatedAt: string;
}

export interface DashboardNotification {
  id: string;
  title: Localized;
  body: Localized;
  link: string | null;
  read: boolean;
  createdAt: string;
}

export interface DashboardReadingItem {
  slug: string;
  title: Localized;
  grade: number;
  percent: number;
  updatedAt: string;
}

export interface DashboardData {
  completedLessons: number;
  totalGradeLessons: number;
  quizAttempts: number;
  averageScore: number | null;
  bookmarks: DashboardBookmark[];
  bookmarkCount: number;
  lessonProgress: DashboardLessonProgress[];
  reading: DashboardReadingItem[];
  attempts: DashboardAttempt[];
  notifications: DashboardNotification[];
  milestones: { firstLesson: boolean; firstQuiz: boolean; fiveBookmarks: boolean };
}
