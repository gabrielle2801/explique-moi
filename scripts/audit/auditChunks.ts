// scripts/audit/auditChunks.ts
/* eslint-disable no-console */
import fs from "node:fs/promises";
import path from "node:path";
import process from "node:process";

import {
  auditOneSourceFile,
  buildReport,
  reportToMarkdown,
  suggestionsToMarkdown,
  type FileResult,
  type Finding,
} from "./auditEngine";
import { rulesForMode, type AuditMode } from "./auditRules";

const DEFAULT_DIR = "src/data/questions/chunks";

function getArg(name: string): string | undefined {
  const idx = process.argv.findIndex((a) => a === `--${name}`);
  if (idx === -1) return undefined;
  return process.argv[idx + 1];
}

async function listTsFiles(rootDir: string): Promise<string[]> {
  const out: string[] = [];
  async function walk(dir: string) {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    for (const e of entries) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) await walk(p);
      else if (e.isFile() && p.endsWith(".ts")) out.push(p);
    }
  }
  await walk(rootDir);
  return out;
}

function shouldIgnoreFile(absPath: string, rootDir: string, rulesMode: ReturnType<typeof rulesForMode>): boolean {
  const base = path.basename(absPath);
  if (rulesMode.ignoreFilePrefixUnderscore && base.startsWith("_")) return true;
  if (rulesMode.ignoreFileBasenames.includes(base)) return true;

  // Extra: ignore declaration-ish/utility if you want (optionnel)
  // if (base.endsWith(".d.ts")) return true;

  // Ignore anything outside rootDir (safety)
  const rel = path.relative(rootDir, absPath);
  if (rel.startsWith("..")) return true;

  return false;
}

function categoryFromFile(relFromCwd: string): string {
  // relFromCwd: src/data/questions/chunks/<category>/file.ts
  const parts = relFromCwd.replace(/\\/g, "/").split("/");
  const idx = parts.indexOf("chunks");
  if (idx !== -1 && parts.length > idx + 1) return parts[idx + 1];
  return "(root)";
}

function tallyCodes(findings: Finding[]): Record<string, number> {
  const map: Record<string, number> = {};
  for (const f of findings) {
    const key = `${f.severity}:${f.code}`;
    map[key] = (map[key] ?? 0) + 1;
  }
  return map;
}

function topN(map: Record<string, number>, n: number): Array<[string, number]> {
  return Object.entries(map).sort((a, b) => b[1] - a[1]).slice(0, n);
}

type CategorySummary = {
  category: string;
  files: number;
  ok: number;
  errors: number;
  warnings: number;
  scoreAverage: number;
  scoreMin: number;
  topCodes: Array<[string, number]>;
};

async function main() {
  const dir = getArg("dir") ?? DEFAULT_DIR;
  const mode = (getArg("mode") as AuditMode | undefined) ?? "structure";
  const rootDir = path.resolve(process.cwd(), dir);

  const rules = rulesForMode(mode);

  const allFiles = await listTsFiles(rootDir);
  const files = allFiles.filter((abs) => !shouldIgnoreFile(abs, rootDir, rules));

  const results: FileResult[] = [];
  const allSuggestions = [];

  for (const abs of files) {
    const rel = path.relative(process.cwd(), abs).replace(/\\/g, "/");
    const code = await fs.readFile(abs, "utf8");

    const { exportsFound, findings, suggestions, score } = auditOneSourceFile(rel, code, rules);
    const ok = findings.every((f) => f.severity !== "error");
    const scoreLabel =
      score >= rules.score.minimumUltraPremium ? "Ultra Premium" : score >= rules.score.minimumPremium ? "Premium" : "Needs work";

    results.push({ file: rel, ok, exportsFound, findings, suggestions, score, scoreLabel });
    allSuggestions.push(...suggestions);
  }

  const report = buildReport(rootDir, results, rules);

  // Existing outputs
  await fs.writeFile("audit-report.json", JSON.stringify(report, null, 2), "utf8");
  await fs.writeFile("audit-report.md", reportToMarkdown(report), "utf8");
  await fs.writeFile("audit-suggestions.md", suggestionsToMarkdown(allSuggestions), "utf8");

  // New: summary by category
  const byCategory = new Map<string, FileResult[]>();
  for (const r of results) {
    const cat = categoryFromFile(r.file);
    byCategory.set(cat, [...(byCategory.get(cat) ?? []), r]);
  }

  const categorySummaries: CategorySummary[] = [];
  const globalCodeTally: Record<string, number> = {};

  for (const [category, list] of byCategory.entries()) {
    let errors = 0;
    let warnings = 0;
    let okCount = 0;
    let scoreSum = 0;
    let scoreMin = Infinity;

    const catTally: Record<string, number> = {};

    for (const r of list) {
      if (r.ok) okCount++;
      scoreSum += r.score;
      scoreMin = Math.min(scoreMin, r.score);

      for (const f of r.findings) {
        if (f.severity === "error") errors++;
        else warnings++;

        const key = `${f.severity}:${f.code}`;
        catTally[key] = (catTally[key] ?? 0) + 1;
        globalCodeTally[key] = (globalCodeTally[key] ?? 0) + 1;
      }
    }

    categorySummaries.push({
      category,
      files: list.length,
      ok: okCount,
      errors,
      warnings,
      scoreAverage: Number((scoreSum / Math.max(1, list.length)).toFixed(2)),
      scoreMin: Number((scoreMin === Infinity ? 0 : scoreMin).toFixed(2)),
      topCodes: topN(catTally, 8),
    });
  }

  categorySummaries.sort((a, b) => a.category.localeCompare(b.category));

  const summary = {
    generatedAt: new Date().toISOString(),
    mode,
    rootDir: report.rootDir,
    totals: report.totals,
    categories: categorySummaries,
    globalTopCodes: topN(globalCodeTally, 15),
  };

  await fs.writeFile("audit-summary.json", JSON.stringify(summary, null, 2), "utf8");

  // Console output (actionnable)
  console.log(`=== AUDIT CHUNKS — ${rules.standardName} ===`);
  console.log(`Mode: ${mode}`);
  console.log(`Root: ${report.rootDir}`);
  console.log(`Files: ${report.totals.files} | OK: ${report.totals.filesOk}`);
  console.log(`Errors: ${report.totals.errors} | Warnings: ${report.totals.warnings}`);
  console.log(`Score avg: ${report.totals.scoreAverage} | Score min: ${report.totals.scoreMin}`);
  console.log(`Reports: audit-report.json, audit-report.md, audit-suggestions.md, audit-summary.json`);
  console.log("");

  console.log("Top codes (global):");
  for (const [k, v] of summary.globalTopCodes) console.log(`- ${k}: ${v}`);

  console.log("");
  console.log("Summary by category:");
  for (const c of summary.categories) {
    console.log(
      `- ${c.category}: files=${c.files}, ok=${c.ok}, errors=${c.errors}, warnings=${c.warnings}, scoreAvg=${c.scoreAverage}, scoreMin=${c.scoreMin}`,
    );
  }

  // CI behavior
  const scoreFail = rules.failOnScoreBelow > 0 && report.totals.scoreMin < rules.failOnScoreBelow;
  const errorsFail = report.totals.errors > 0;

  if ((rules.failOnErrors && errorsFail) || scoreFail) {
    process.exitCode = 1;
  }
}

main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});