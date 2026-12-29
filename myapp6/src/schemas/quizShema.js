import { z } from "zod";

export const LIMITS = { minQuestions: 3, maxQuestions: 20 };

const text = (name, min, max) =>
  z
    .string()
    .trim()
    .min(min, `${name} must be at least ${min} characters`)
    .max(max, `${name} must be at most ${max} characters`);

const hasDuplicates = (list) =>
  new Set(list.map((s) => s.toLowerCase())).size !== list.length;

export const questionSchema = z
  .object({
    text: text("Question", 10, 300),
    options: z.array(text("Option", 1, 100)).length(4),
    answer: z.number().int().min(0, "Choose the correct answer").max(3),
    explanation: z.string().trim().max(300, "Explanation is too long"),
  })
  .superRefine((q, ctx) => {
    if (hasDuplicates(q.options)) {
      ctx.addIssue({ code: "custom", path: ["options"], message: "Options must be different" });
    }
  });

export const quizSchema = z
  .object({
    title: text("Title", 3, 50),
    questions: z
      .array(questionSchema)
      .min(LIMITS.minQuestions, `Add at least ${LIMITS.minQuestions} questions`)
      .max(LIMITS.maxQuestions, `Maximum ${LIMITS.maxQuestions} questions`),
  })
  .superRefine((quiz, ctx) => {
    if (hasDuplicates(quiz.questions.map((q) => q.text))) {
      ctx.addIssue({ code: "custom", path: ["questions"], message: "Questions must be different" });
    }
  });