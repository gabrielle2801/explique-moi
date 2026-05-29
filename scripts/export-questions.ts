import fs from "fs";
import path from "path";
import { pathToFileURL } from "url";

const CHUNKS_DIR = path.resolve("src/data/questions/chunks");

type QuestionItem = {
  id: string;
  question: string;
  category: string;
  subTheme: string;
  keywords?: string[];
  answers?: Record<string, string>;
};

function walk(dir: string): string[] {
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  return entries.flatMap((entry) => {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      return walk(fullPath);
    }

    if (entry.name.endsWith(".ts")) {
      return [fullPath];
    }

    return [];
  });
}

async function main() {
  const files = walk(CHUNKS_DIR);

  const questions: QuestionItem[] = [];

  for (const file of files) {
    const module = await import(pathToFileURL(file).href);

    const exported = Object.values(module)[0];

    if (Array.isArray(exported)) {
      questions.push(...exported);
    }
  }

  fs.writeFileSync(
    "questions-export.json",
    JSON.stringify(questions, null, 2),
    "utf8"
  );

  console.log(`✅ ${questions.length} questions exportées`);
}

main();