import type { QuestionItem, Age } from "../../data/questions/types";

export function getAnswer(item: QuestionItem, age: Age | string | number): string {
  if (!item || !item.answers) return "Désolé, je n'ai pas d'explication pour cet âge.";
  
  const normalizedAge = Number(age);
  const key = `age_${normalizedAge}` as keyof typeof item.answers;
  
  const a = item.answers[key];
  const fallback = item.answers["age_7"];
  
  if (typeof a === "string" && a.trim()) return a;
  if (typeof fallback === "string" && fallback.trim()) return fallback;
  
  const anyAnswer = Object.values(item.answers).find(val => typeof val === "string" && val.trim());
  if (anyAnswer) return anyAnswer;
  
  return "Désolé, je n'ai pas d'explication pour cet âge.";
}
