// scripts/audit/auditEngine.ts
/* eslint-disable no-console */
import ts from "typescript";
import { defaultRules, type AuditRules, type Intention } from "./auditRules";

export type Severity = "error" | "warn";

export type Finding = {
  severity: Severity;
  code: string;
  message: string;
  file: string;
  exportName?: string;
  itemIndex?: number;
  fieldPath?: string;
};

export type Suggestion = {
  file: string;
  exportName?: string;
  itemIndex?: number;
  kind: "replace_text";
  fieldPath: string; // ex: answers.8
  originalSnippet: string;
  suggestedSnippet: string;
  reason: string;
};

export type FileResult = {
  file: string;
  ok: boolean;
  exportsFound: string[];
  findings: Finding[];
  suggestions: Suggestion[];
  score: number;
  scoreLabel: "Ultra Premium" | "Premium" | "Needs work";
};

export type Report = {
  generatedAt: string;
  rootDir: string;
  standard: string;
  totals: {
    files: number;
    filesOk: number;
    errors: number;
    warnings: number;
    scoreAverage: number;
    scoreMin: number;
  };
  results: FileResult[];
};

function add(
  findings: Finding[],
  f: Omit<Finding, "severity"> & { severity?: Severity },
) {
  findings.push({ severity: f.severity ?? "error", ...f });
}

function normalizeText(s: string): string {
  return s
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function words(text: string): string[] {
  return normalizeText(text)
    .replace(/[^a-zàâçéèêëîïôûùüÿñæœ0-9'\s-]/gi, " ")
    .split(/\s+/)
    .filter(Boolean);
}

function jaccard(a: string[], b: string[]): number {
  const A = new Set(a);
  const B = new Set(b);
  if (A.size === 0 && B.size === 0) return 1;
  let inter = 0;
  for (const x of A) if (B.has(x)) inter++;
  const union = A.size + B.size - inter;
  return union === 0 ? 0 : inter / union;
}

/**
 * Extraction robuste de texte pour:
 * - "..."
 * - `...`
 * - `a ${x} b` (best effort sans exécuter)
 * - "a" + "b" (concat simple)
 */
function getString(node: ts.Expression, sf: ts.SourceFile): string | null {
  if (ts.isStringLiteral(node)) return node.text;
  if (ts.isNoSubstitutionTemplateLiteral(node)) return node.text;

  if (ts.isTemplateExpression(node)) {
    let out = node.head.text;
    for (const sp of node.templateSpans) out += sp.literal.text;
    return out;
  }

  if (
    ts.isBinaryExpression(node) &&
    node.operatorToken.kind === ts.SyntaxKind.PlusToken
  ) {
    const left = getString(node.left, sf);
    const right = getString(node.right, sf);
    if (left != null && right != null) return left + right;
  }

  void sf;
  return null;
}

function detectIntention(prompt: string): Intention | null {
  const m = prompt.match(/Intention\s*:\s*([^\n\r]+)/i);
  if (!m) return null;
  const raw = m[1].trim().toUpperCase().replace(/\s+/g, " ");
  const candidates: Intention[] = [
    "DÉCOUVRIR",
    "OBSERVER & DÉCRIRE",
    "EXPLIQUER",
    "COMPARER & RESPECTER",
  ];
  for (const it of candidates) if (raw.includes(it)) return it;
  return null;
}

function getPropMap(
  obj: ts.ObjectLiteralExpression,
  sf: ts.SourceFile,
): Map<string, ts.Expression> {
  const map = new Map<string, ts.Expression>();
  for (const p of obj.properties) {
    if (!ts.isPropertyAssignment(p)) continue;
    const key = p.name.getText(sf).replace(/^["']|["']$/g, "");
    map.set(key, p.initializer);
  }
  return map;
}

function getNumberKeysObjectLiteral(
  obj: ts.ObjectLiteralExpression,
  sf: ts.SourceFile,
) {
  const map = new Map<number, ts.Expression>();
  for (const prop of obj.properties) {
    if (!ts.isPropertyAssignment(prop)) continue;
    const name = prop.name;
    let keyNum: number | null = null;

    if (ts.isNumericLiteral(name)) keyNum = Number(name.text);
    else if (ts.isStringLiteral(name) && /^\d+$/.test(name.text))
      keyNum = Number(name.text);

    if (keyNum == null) continue;
    map.set(keyNum, prop.initializer);
  }
  return map;
}

export function findExportedConstArrays(
  sf: ts.SourceFile,
): Array<{ name: string; arr: ts.ArrayLiteralExpression }> {
  const res: Array<{ name: string; arr: ts.ArrayLiteralExpression }> = [];

  function visit(node: ts.Node) {
    if (ts.isVariableStatement(node)) {
      const isExported = node.modifiers?.some(
        (m) => m.kind === ts.SyntaxKind.ExportKeyword,
      );
      if (isExported) {
        for (const decl of node.declarationList.declarations) {
          if (!ts.isIdentifier(decl.name)) continue;
          const name = decl.name.text;
          const init = decl.initializer;
          if (init && ts.isArrayLiteralExpression(init))
            res.push({ name, arr: init });
        }
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(sf);
  return res;
}

function scoreLabel(
  score: number,
  rules: AuditRules,
): FileResult["scoreLabel"] {
  if (score >= rules.score.minimumUltraPremium) return "Ultra Premium";
  if (score >= rules.score.minimumPremium) return "Premium";
  return "Needs work";
}

/**
 * Diagnostics TS sans Program (rapide + simple).
 */
function collectTranspileDiagnostics(
  file: string,
  code: string,
): ts.Diagnostic[] {
  const out = ts.transpileModule(code, {
    fileName: file,
    reportDiagnostics: true,
    compilerOptions: {
      target: ts.ScriptTarget.ES2020,
      module: ts.ModuleKind.ESNext,
      strict: false,
      skipLibCheck: true,
    },
  });
  return out.diagnostics ?? [];
}

export function auditOneSourceFile(
  filePathForReport: string,
  code: string,
  rules: AuditRules = defaultRules,
): {
  exportsFound: string[];
  findings: Finding[];
  suggestions: Suggestion[];
  score: number;
} {
  const findings: Finding[] = [];
  const suggestions: Suggestion[] = [];

  // TS diagnostics
  const diags = collectTranspileDiagnostics(filePathForReport, code);
  for (const d of diags) {
    if (d.category === ts.DiagnosticCategory.Error) {
      add(findings, {
        severity: "error",
        code: "TS_DIAGNOSTIC",
        message: ts.flattenDiagnosticMessageText(d.messageText, "\n"),
        file: filePathForReport,
      });
    }
  }

  const sf = ts.createSourceFile(
    filePathForReport,
    code,
    ts.ScriptTarget.ES2020,
    true,
    ts.ScriptKind.TS,
  );

  const exportedArrays = findExportedConstArrays(sf);
  const exportsFound = exportedArrays.map((e) => e.name);

  if (exportedArrays.length === 0) {
    add(findings, {
      severity: rules.strictMode ? "error" : "warn",
      code: "NO_EXPORTED_ARRAY",
      message: `Aucun export const tableau détecté.`,
      file: filePathForReport,
    });
  }

  for (const ex of exportedArrays) {
    const file = filePathForReport;
    const exportName = ex.name;

    const objectItems = ex.arr.elements.filter(ts.isObjectLiteralExpression);

    if (objectItems.length !== rules.requiredItemsPerFile) {
      add(findings, {
        severity: "error",
        code: "COUNT_ITEMS",
        message: `Export "${exportName}" doit contenir ${rules.requiredItemsPerFile} objets. Reçu: ${objectItems.length}.`,
        file,
        exportName,
      });
    }

    const intentionCount: Record<string, number> = {};
    const activityCount: Record<string, number> = {};
    const keywordFreq: Record<string, number> = {};
    const repetitionHits: Record<string, number> = {};
    for (const p of rules.repetitionPhrases) repetitionHits[p] = 0;

    objectItems.forEach((obj, idx) => {
      const itemMap = getPropMap(obj, sf);

      // id
      const idExpr = itemMap.get("id");
      const id = idExpr ? getString(idExpr, sf) : null;
      if (!id || !id.trim()) {
        add(findings, {
          severity: "error",
          code: "FIELD_ID",
          message: `Item ${idx}: "id" manquant/vide.`,
          file,
          exportName,
          itemIndex: idx,
          fieldPath: "id",
        });
      }

      // question
      const questionExpr = itemMap.get("question");
      const q = questionExpr ? getString(questionExpr, sf) : null;
      if (!q || !q.trim()) {
        add(findings, {
          severity: "error",
          code: "FIELD_QUESTION",
          message: `Item ${idx}: "question" manquante/vide.`,
          file,
          exportName,
          itemIndex: idx,
          fieldPath: "question",
        });
      } else if (q.length > rules.maxCharsQuestion) {
        add(findings, {
          severity: "warn",
          code: "QUESTION_TOO_LONG",
          message: `Item ${idx}: question longue (${q.length} caractères, seuil ${rules.maxCharsQuestion}).`,
          file,
          exportName,
          itemIndex: idx,
          fieldPath: "question",
        });
      }

      // keywords
      const kwExpr = itemMap.get("keywords");
      if (!kwExpr || !ts.isArrayLiteralExpression(kwExpr)) {
        add(findings, {
          severity: "error",
          code: "KEYWORDS_TYPE",
          message: `Item ${idx}: "keywords" doit être un tableau.`,
          file,
          exportName,
          itemIndex: idx,
          fieldPath: "keywords",
        });
      } else {
        const kwElems = kwExpr.elements;

        if (kwElems.length !== rules.requiredKeywordsPerItem) {
          add(findings, {
            severity: "error",
            code: "KEYWORDS_COUNT",
            message: `Item ${idx}: ${rules.requiredKeywordsPerItem} keywords requis, reçu ${kwElems.length}.`,
            file,
            exportName,
            itemIndex: idx,
            fieldPath: "keywords",
          });
        }

        const kws = kwElems
          .map((e) => (ts.isStringLiteral(e) ? e.text.trim() : ""))
          .filter(Boolean)
          .map((s) => s.toLowerCase());

        const uniq = new Set(kws);
        if (uniq.size !== kws.length) {
          add(findings, {
            severity: rules.strictMode ? "error" : "warn",
            code: "KEYWORDS_DUPLICATES_IN_ITEM",
            message: `Item ${idx}: keywords dupliqués dans l’item.`,
            file,
            exportName,
            itemIndex: idx,
            fieldPath: "keywords",
          });
        }

        for (const k of kws) keywordFreq[k] = (keywordFreq[k] ?? 0) + 1;
      }

      // answers
      const answersExpr = itemMap.get("answers");
      if (!answersExpr || !ts.isObjectLiteralExpression(answersExpr)) {
        add(findings, {
          severity: "error",
          code: "ANSWERS_TYPE",
          message: `Item ${idx}: "answers" manquant/invalide.`,
          file,
          exportName,
          itemIndex: idx,
          fieldPath: "answers",
        });
      } else {
        const ansMap = getNumberKeysObjectLiteral(answersExpr, sf);
        const ansText: Record<number, string | null> = {};

        for (const lvl of rules.requiredAnswersLevels) {
          const expr = ansMap.get(lvl);
          const txt = expr ? getString(expr, sf) : null;
          ansText[lvl] = txt;

          if (!txt || !txt.trim()) {
            add(findings, {
              severity: "error",
              code: "ANSWERS_LEVEL_MISSING",
              message: `Item ${idx}: réponse niveau ${lvl} manquante/vide.`,
              file,
              exportName,
              itemIndex: idx,
              fieldPath: `answers.${lvl}`,
            });
            continue;
          }

          const wc = words(txt).length;

          // ✅ Trop court = vrai problème (ERROR en quality)
          if (wc < rules.minWordsByLevel[lvl]) {
            add(findings, {
              severity: rules.mode === "quality" ? "error" : "warn",
              code: "ANSWERS_TOO_SHORT",
              message: `Item ${idx}: réponse niveau ${lvl} trop courte (${wc} mots, min ${rules.minWordsByLevel[lvl]}).`,
              file,
              exportName,
              itemIndex: idx,
              fieldPath: `answers.${lvl}`,
            });
          }

          // ✅ Trop long = seulement outlier
          const max = rules.maxWordsByLevel[lvl];
          const outlierThreshold = Math.ceil(
            max * rules.tooLongOutlierMultiplier,
          );
          if (wc > outlierThreshold) {
            add(findings, {
              severity: "warn",
              code: "ANSWERS_TOO_LONG_OUTLIER",
              message: `Item ${idx}: réponse niveau ${lvl} très longue (${wc} mots). Seuil outlier: ${outlierThreshold} (max ${max}, x${rules.tooLongOutlierMultiplier}).`,
              file,
              exportName,
              itemIndex: idx,
              fieldPath: `answers.${lvl}`,
            });
          }

          // répétitions
          const low = normalizeText(txt);
          for (const p of rules.repetitionPhrases) {
            if (low.includes(normalizeText(p))) {
              repetitionHits[p] = (repetitionHits[p] ?? 0) + 1;
              suggestions.push({
                file,
                exportName,
                itemIndex: idx,
                kind: "replace_text",
                fieldPath: `answers.${lvl}`,
                originalSnippet: txt,
                suggestedSnippet: txt
                  .replace(new RegExp(p, "gi"), "")
                  .replace(/\s+/g, " ")
                  .trim(),
                reason: `Réduire la répétition "${p}".`,
              });
            }
          }
        }

        // Similarité 7/8
        const a7 = ansText[7] ?? "";
        const a8 = ansText[8] ?? "";
        if (a7 && a8) {
          const sim = jaccard(words(a7), words(a8));
          if (sim >= rules.similarity78WarnThreshold) {
            add(findings, {
              severity: "warn",
              code: "PROGRESSION_SIMILAR_7_8",
              message: `Item ${idx}: réponses 7 et 8 très proches (similarité ~${sim.toFixed(
                2,
              )}).`,
              file,
              exportName,
              itemIndex: idx,
              fieldPath: "answers.8",
            });
          }
        }

        // Causalité niveau 8 (pilotage)
        if (rules.requireCausalityMarkersAtLevel8) {
          const a8t = ansText[8];
          if (a8t && a8t.trim()) {
            const a8n = normalizeText(a8t);
            const hasMarker = rules.causalityMarkersFR.some((m) =>
              a8n.includes(normalizeText(m)),
            );
            if (!hasMarker) {
              add(findings, {
                severity: "warn",
                code: "LEVEL8_NO_CAUSALITY",
                message: `Item ${idx}: réponse niveau 8 sans marqueur de causalité (parce que/donc/si…).`,
                file,
                exportName,
                itemIndex: idx,
                fieldPath: "answers.8",
              });

              suggestions.push({
                file,
                exportName,
                itemIndex: idx,
                kind: "replace_text",
                fieldPath: "answers.8",
                originalSnippet: a8t,
                suggestedSnippet: `${a8t} (parce que cela explique le “pourquoi”).`,
                reason: "Ajouter une causalité explicite au niveau 8.",
              });
            }
          }
        }
      }

      // activity
      const activityExpr = itemMap.get("activity");
      if (!activityExpr || !ts.isObjectLiteralExpression(activityExpr)) {
        add(findings, {
          severity: "error",
          code: "ACTIVITY_MISSING",
          message: `Item ${idx}: "activity" manquant/invalide.`,
          file,
          exportName,
          itemIndex: idx,
          fieldPath: "activity",
        });
      } else {
        const aMap = getPropMap(activityExpr, sf);
        const typeExpr = aMap.get("type");
        const promptExpr = aMap.get("prompt");

        const typeStr = typeExpr ? getString(typeExpr, sf) : null;
        const promptStr = promptExpr ? getString(promptExpr, sf) : null;

        if (!typeStr) {
          add(findings, {
            severity: "error",
            code: "ACTIVITY_TYPE_MISSING",
            message: `Item ${idx}: activity.type manquant.`,
            file,
            exportName,
            itemIndex: idx,
            fieldPath: "activity.type",
          });
        } else {
          activityCount[typeStr] = (activityCount[typeStr] ?? 0) + 1;
        }

        if (!promptStr) {
          add(findings, {
            severity: "warn",
            code: "ACTIVITY_PROMPT_MISSING",
            message: `Item ${idx}: activity.prompt manquant (ou non-lisible en AST).`,
            file,
            exportName,
            itemIndex: idx,
            fieldPath: "activity.prompt",
          });
        } else {
          const it = detectIntention(promptStr);
          if (it) intentionCount[it] = (intentionCount[it] ?? 0) + 1;
          else {
            add(findings, {
              severity: "warn",
              code: "INTENTION_UNDETECTED",
              message: `Item ${idx}: intention non détectée dans activity.prompt.`,
              file,
              exportName,
              itemIndex: idx,
              fieldPath: "activity.prompt",
            });
          }
        }
      }
    });

    // Distributions -> pilotage (warn)
    for (const [it, exp] of Object.entries(rules.intentionDistribution)) {
      const got = intentionCount[it] ?? 0;
      if (got !== exp) {
        add(findings, {
          severity: "warn",
          code: "INTENTION_DISTRIBUTION",
          message: `Export "${exportName}": intention "${it}" attendu ${exp}, reçu ${got}.`,
          file,
          exportName,
        });
      }
    }

    for (const [t, exp] of Object.entries(rules.activityDistribution)) {
      const got = activityCount[t] ?? 0;
      if (got !== exp) {
        add(findings, {
          severity: "warn",
          code: "ACTIVITY_DISTRIBUTION",
          message: `Export "${exportName}": activité "${t}" attendu ${exp}, reçu ${got}.`,
          file,
          exportName,
        });
      }
    }

    // Keyword overuse (warn)
    const top = Object.entries(keywordFreq).sort((a, b) => b[1] - a[1]);
    for (const [k, c] of top) {
      if (c >= rules.keywordOveruseWarnAtCount) {
        add(findings, {
          severity: "warn",
          code: "KEYWORD_OVERUSE",
          message: `Export "${exportName}": keyword sur-utilisé "${k}" (${c} occurrences).`,
          file,
          exportName,
        });
      }
    }

    // Repetition phrase (warn)
    for (const [p, c] of Object.entries(repetitionHits)) {
      if (c >= rules.repetitionPhraseWarnAtCount) {
        add(findings, {
          severity: "warn",
          code: "REPETITION_PHRASE",
          message: `Export "${exportName}": pattern répétitif "${p}" détecté ${c} fois.`,
          file,
          exportName,
        });
      }
    }
  }

  // Score
  let score = rules.score.start;

  for (const f of findings) {
    score -=
      f.severity === "error"
        ? rules.score.errorPenalty
        : rules.score.warnPenalty;

    if (f.code === "ANSWERS_TOO_SHORT")
      score -= rules.score.qualityPenalty.tooShortAnswer;
    if (f.code === "ANSWERS_TOO_LONG_OUTLIER")
      score -= rules.score.qualityPenalty.tooLongOutlier;
    if (f.code === "LEVEL8_NO_CAUSALITY")
      score -= rules.score.qualityPenalty.missingCausalityL8;
    if (f.code === "REPETITION_PHRASE")
      score -= rules.score.qualityPenalty.repetitionPhraseHit;
    if (f.code === "KEYWORD_OVERUSE")
      score -= rules.score.qualityPenalty.keywordOveruse;
    if (f.code === "PROGRESSION_SIMILAR_7_8")
      score -= rules.score.qualityPenalty.similarity78;
    if (f.code === "QUESTION_TOO_LONG")
      score -= rules.score.qualityPenalty.questionTooLong;
  }

  if (score < 0) score = 0;

  return { exportsFound, findings, suggestions, score };
}

export function buildReport(
  rootDir: string,
  results: FileResult[],
  rules: AuditRules = defaultRules,
): Report {
  const errors = results.reduce(
    (s, r) => s + r.findings.filter((f) => f.severity === "error").length,
    0,
  );
  const warnings = results.reduce(
    (s, r) => s + r.findings.filter((f) => f.severity === "warn").length,
    0,
  );
  const filesOk = results.filter((r) => r.ok).length;
  const scores = results.map((r) => r.score);
  const scoreAverage = scores.length
    ? scores.reduce((a, b) => a + b, 0) / scores.length
    : 0;
  const scoreMin = scores.length ? Math.min(...scores) : 0;

  return {
    generatedAt: new Date().toISOString(),
    rootDir: rootDir.replace(/\\/g, "/"),
    standard: rules.standardName,
    totals: {
      files: results.length,
      filesOk,
      errors,
      warnings,
      scoreAverage: Number(scoreAverage.toFixed(2)),
      scoreMin: Number(scoreMin.toFixed(2)),
    },
    results,
  };
}

export function reportToMarkdown(report: Report): string {
  const lines: string[] = [];
  lines.push(`# Audit chunks — ${report.standard}`);
  lines.push(`- Généré: ${report.generatedAt}`);
  lines.push(`- Root: \`${report.rootDir}\``);
  lines.push("");
  lines.push(`## Totaux`);
  lines.push(
    `- Fichiers: **${report.totals.files}** (OK: **${report.totals.filesOk}**)`,
  );
  lines.push(
    `- Erreurs: **${report.totals.errors}** | Warnings: **${report.totals.warnings}**`,
  );
  lines.push(
    `- Score moyen: **${report.totals.scoreAverage}** | Score min: **${report.totals.scoreMin}**`,
  );
  lines.push("");

  for (const r of report.results) {
    const errs = r.findings.filter((f) => f.severity === "error").length;
    const warns = r.findings.filter((f) => f.severity === "warn").length;

    lines.push(`## ${r.file}`);
    lines.push(`- Score: **${r.score.toFixed(2)}** — **${r.scoreLabel}**`);
    lines.push(`- OK: **${r.ok ? "oui" : "non"}**`);
    lines.push(`- Exports: ${r.exportsFound.join(", ") || "(aucun)"}`);
    lines.push(`- Erreurs: **${errs}**, Warnings: **${warns}**`);

    if (r.findings.length) {
      lines.push("");
      lines.push(`### Findings`);
      for (const f of r.findings) {
        const where = [
          f.exportName ? `export=${f.exportName}` : null,
          typeof f.itemIndex === "number" ? `idx=${f.itemIndex}` : null,
          f.fieldPath ? `field=${f.fieldPath}` : null,
        ]
          .filter(Boolean)
          .join(", ");

        lines.push(
          `- **${f.severity.toUpperCase()}** \`${f.code}\` ${
            where ? `(${where}) ` : ""
          }- ${f.message}`,
        );
      }
    }
    lines.push("");
  }
  return lines.join("\n");
}

export function suggestionsToMarkdown(suggestions: Suggestion[]): string {
  const lines: string[] = [];
  lines.push(`# Suggestions (non destructives)`);
  lines.push(
    `- Objectif: améliorer qualité sans modifier automatiquement les fichiers.`,
  );
  lines.push("");

  if (!suggestions.length) {
    lines.push(`Aucune suggestion générée ✅`);
    return lines.join("\n");
  }

  const byFile = new Map<string, Suggestion[]>();
  for (const s of suggestions) {
    byFile.set(s.file, [...(byFile.get(s.file) ?? []), s]);
  }

  for (const [file, list] of byFile.entries()) {
    lines.push(`## ${file}`);
    for (const s of list.slice(0, 200)) {
      const where = [
        s.exportName ? `export=${s.exportName}` : null,
        typeof s.itemIndex === "number" ? `idx=${s.itemIndex}` : null,
        `field=${s.fieldPath}`,
      ]
        .filter(Boolean)
        .join(", ");

      lines.push(`- **${where}** — ${s.reason}`);
      lines.push(
        `  - Avant: "${s.originalSnippet.slice(0, 180)}${
          s.originalSnippet.length > 180 ? "…" : ""
        }"`,
      );
      lines.push(
        `  - Après: "${s.suggestedSnippet.slice(0, 180)}${
          s.suggestedSnippet.length > 180 ? "…" : ""
        }"`,
      );
    }
    lines.push("");
  }

  return lines.join("\n");
}

export function getScoreLabel(score: number, rules: AuditRules = defaultRules) {
  return scoreLabel(score, rules);
}