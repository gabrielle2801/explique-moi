import fs from "fs";
import path from "path";
import { pathToFileURL } from "url";

const CHUNKS_DIR = path.resolve(__dirname, "../src/data/questions/chunks");
const OUTPUT_FILE = path.resolve(__dirname, "../questions.csv");

type QuestionItem = {
  id: string;
  question: string;
};

function csvEscape(value: string): string {
  return `"${String(value).replace(/"/g, '""')}"`;
}

function isQuestionArray(value: unknown): value is QuestionItem[] {
  return (
    Array.isArray(value) &&
    value.every(
      (item) =>
        item &&
        typeof item === "object" &&
        "id" in item &&
        "question" in item &&
        typeof (item as any).id === "string" &&
        typeof (item as any).question === "string"
    )
  );
}

function getCategoryTsFiles(chunksDir: string): string[] {
  const entries = fs.readdirSync(chunksDir, { withFileTypes: true });
  const files: string[] = [];

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;

    const categoryDir = path.join(chunksDir, entry.name);
    const categoryEntries = fs.readdirSync(categoryDir, { withFileTypes: true });

    for (const subEntry of categoryEntries) {
      if (
        subEntry.isFile() &&
        subEntry.name.endsWith(".ts") &&
        subEntry.name !== "_imports.ts"
      ) {
        files.push(path.join(categoryDir, subEntry.name));
      }
    }
  }

  return files.sort((a, b) => a.localeCompare(b, "fr"));
}

async function main() {
  if (!fs.existsSync(CHUNKS_DIR)) {
    throw new Error(`Dossier introuvable : ${CHUNKS_DIR}`);
  }

  const files = getCategoryTsFiles(CHUNKS_DIR);
  const rows: string[] = [];
  const idMap = new Map<string, { question: string; file: string }>();
  const perFileCounts: Array<{ file: string; count: number }> = [];
  const perCategoryCounts = new Map<string, number>();

  rows.push("id,texte");

  console.log(`📁 Dossier analysé : ${CHUNKS_DIR}`);
  console.log(`📄 Nombre de fichiers .ts trouvés : ${files.length}\n`);

  for (const file of files) {
    const module = await import(pathToFileURL(file).href);

    const exportedArrays = Object.values(module).filter(isQuestionArray) as QuestionItem[][];

    if (exportedArrays.length === 0) {
      console.warn(`⚠️ Aucun tableau de questions trouvé dans : ${file}`);
      continue;
    }

    if (exportedArrays.length > 1) {
      console.warn(`⚠️ Plusieurs tableaux de questions trouvés dans : ${file} (${exportedArrays.length})`);
    }

    const exportedArray = exportedArrays[0];
    perFileCounts.push({ file, count: exportedArray.length });

    const relativePath = path.relative(CHUNKS_DIR, file);
    const category = relativePath.split(path.sep)[0];
    perCategoryCounts.set(category, (perCategoryCounts.get(category) ?? 0) + exportedArray.length);

    console.log(`${exportedArray.length.toString().padStart(3, " ")}  |  ${relativePath}`);

    for (const q of exportedArray) {
      if (idMap.has(q.id)) {
        const existing = idMap.get(q.id)!;

        console.error("\n❌ ERREUR CRITIQUE : ID dupliqué détecté\n");
        console.error(`👉 ID : ${q.id}\n`);

        console.error("📍 Première occurrence :");
        console.error(`   Fichier : ${existing.file}`);
        console.error(`   Question : ${existing.question}\n`);

        console.error("📍 Doublon détecté :");
        console.error(`   Fichier : ${file}`);
        console.error(`   Question : ${q.question}\n`);

        process.exit(1);
      }

      idMap.set(q.id, {
        question: q.question,
        file,
      });

      rows.push(`${csvEscape(q.id)},${csvEscape(q.question)}`);
    }
  }

  const BOM = "\uFEFF";
  fs.writeFileSync(OUTPUT_FILE, BOM + rows.join("\r\n"), "utf8");

  console.log("\n====================");
  console.log("📊 TOTAL PAR CATÉGORIE");
  console.log("====================");

  const sortedCategories = [...perCategoryCounts.entries()].sort((a, b) =>
    a[0].localeCompare(b[0], "fr")
  );

  for (const [category, count] of sortedCategories) {
    console.log(`${count.toString().padStart(3, " ")}  |  ${category}`);
  }

  console.log("\n====================");
  console.log("📊 RÉSUMÉ FINAL");
  console.log("====================");
  console.log(`✅ Questions exportées : ${idMap.size}`);
  console.log(`✅ Lignes CSV : ${idMap.size + 1}`);
  console.log(`📄 Fichier : ${OUTPUT_FILE}`);

  const suspiciousFiles = perFileCounts.filter((x) => x.count !== 20);
  if (suspiciousFiles.length > 0) {
    console.log("\n====================");
    console.log("⚠️ FICHIERS SUSPECTS (≠ 20 questions)");
    console.log("====================");
    for (const item of suspiciousFiles) {
      console.log(`${item.count.toString().padStart(3, " ")}  |  ${path.relative(CHUNKS_DIR, item.file)}`);
    }
  }
}

main().catch((err) => {
  console.error("❌ Erreur pendant la génération du CSV :", err);
  process.exit(1);
});