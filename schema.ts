import { z } from "zod";

// Lesson and Chapter Schema
export const lessonSchema = z.object({
  id: z.string(),
  chapterId: z.number(),
  title: z.string(),
  content: z.string(), // French text
  imageUrl: z.string().optional(),
  youtubeUrl: z.string().optional(),
  order: z.number(),
});

export const chapterSchema = z.object({
  id: z.number(),
  number: z.number(),
  title: z.string(),
  lessons: z.array(lessonSchema),
});

// Quiz and Question Schema
export const questionSchema = z.object({
  id: z.string(),
  chapterId: z.number(),
  type: z.enum(["true-false", "multiple-choice"]),
  question: z.string(),
  imageUrl: z.string().optional(),
  options: z.array(z.string()),
  correctAnswers: z.array(z.number()), // Indices of correct answers
  explanation: z.string(),
  relatedLessonId: z.string().optional(),
});

// Translation Schema
export const translationSchema = z.object({
  french: z.string(),
  italian: z.string().optional(),
  arabic: z.string().optional(),
});

// Progress Tracking Schema
export const quizAttemptSchema = z.object({
  id: z.string(),
  chapterId: z.number().optional(),
  type: z.enum(["chapter-quiz", "full-exam"]),
  date: z.string(),
  totalQuestions: z.number(),
  correctAnswers: z.number(),
  score: z.number(), // Percentage
  timeSpent: z.number().optional(), // In seconds
  questionResults: z.array(z.object({
    questionId: z.string(),
    correct: z.boolean(),
  })),
});

export const progressSchema = z.object({
  attempts: z.array(quizAttemptSchema),
  weakTopics: z.array(z.number()), // Chapter IDs
  overallScore: z.number().optional(),
});

// Types
export type Lesson = z.infer<typeof lessonSchema>;
export type Chapter = z.infer<typeof chapterSchema>;
export type Question = z.infer<typeof questionSchema>;
export type Translation = z.infer<typeof translationSchema>;
export type QuizAttempt = z.infer<typeof quizAttemptSchema>;
export type Progress = z.infer<typeof progressSchema>;

// Language type
export type Language = "fr" | "it" | "ar";
