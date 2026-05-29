import { findBestMatchUx } from '../questions';
import { loadQuestionById } from '../../data/questions/loader';
import * as fs from 'fs';
import * as path from 'path';

export type BenchmarkCase = {
  query: string;
  expectedTop1Id?: string;
  expectedTop1Question?: string;
  expectedTop3Includes?: string[];
  expectedConcepts?: string[];
  expectedMode?: 'DIRECT_ANSWER' | 'AMBIGUITY' | 'FALLBACK';
  notes?: string;
};

type ResolvedCandidate = {
  id: string;
  question: string;
  category?: string;
  subTheme?: string;
  score: number;
};

function normalizeText(text: string): string {
  return (text || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/œ/g, 'oe')
    .replace(/[’']/g, ' ')
    .replace(/[^a-z0-9\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function getQueryGroup(query: string): 'why' | 'comment' | 'definition' | 'observation' {
  const q = normalizeText(query);
  if (q.includes('pourquoi') || q.includes('pk') || q.includes('pq')) return 'why';
  if (q.includes('comment') || q.includes('cmt')) return 'comment';
  if (q.includes("c est quoi") || q.includes('cest quoi') || q.startsWith('quoi ')) return 'definition';
  return 'observation';
}

function extractScore(raw: any): number {
  if (typeof raw?.score === 'number') return raw.score;
  if (typeof raw?.finalScore === 'number') return raw.finalScore;
  if (typeof raw?.score?.final === 'number') return raw.score.final;
  if (typeof raw?.score?.total === 'number') return raw.score.total;
  return 0;
}

async function resolveCandidate(raw: any): Promise<ResolvedCandidate | null> {
  if (!raw) return null;

  const id =
    raw.id ||
    raw.questionId ||
    raw.item?.id ||
    raw.meta?.id ||
    null;

  const score = extractScore(raw);

  if (!id) {
    const fallbackQuestion =
      raw.question ||
      raw.item?.question ||
      raw.meta?.question ||
      '';

    if (!fallbackQuestion) return null;

    return {
      id: '',
      question: fallbackQuestion,
      category: raw.category || raw.item?.category || raw.meta?.category,
      subTheme: raw.subTheme || raw.item?.subTheme || raw.meta?.subTheme,
      score,
    };
  }

  const full = await loadQuestionById(id);

  return {
    id,
    question:
      full?.question ||
      raw.question ||
      raw.item?.question ||
      raw.meta?.question ||
      '',
    category:
      full?.category ||
      raw.category ||
      raw.item?.category ||
      raw.meta?.category,
    subTheme:
      full?.subTheme ||
      raw.subTheme ||
      raw.item?.subTheme ||
      raw.meta?.subTheme,
    score,
  };
}

async function resolveCandidates(rawCandidates: any[]): Promise<ResolvedCandidate[]> {
  const resolved = await Promise.all((rawCandidates || []).map(resolveCandidate));
  return resolved.filter((x): x is ResolvedCandidate => x !== null);
}

function includesConcept(question: string, concepts: string[] = []): boolean {
  const q = normalizeText(question);
  return concepts.some((c) => q.includes(normalizeText(c)));
}

function matchCandidate(candidate: ResolvedCandidate | null | undefined, target: string): boolean {
  if (!candidate || !target) return false;

  const normTarget = normalizeText(target);
  const normId = normalizeText(candidate.id || '');
  const normQuestion = normalizeText(candidate.question || '');

  if (normId && normId === normTarget) return true;
  if (normQuestion.includes(normTarget)) return true;

  return false;
}

function isTop1Correct(testCase: BenchmarkCase, top1: ResolvedCandidate | null): boolean {
  if (!top1) return false;

  if (testCase.expectedTop1Id && matchCandidate(top1, testCase.expectedTop1Id)) {
    return true;
  }

  if (testCase.expectedTop1Question && matchCandidate(top1, testCase.expectedTop1Question)) {
    return true;
  }

  if (testCase.expectedTop3Includes?.length) {
    if (testCase.expectedTop3Includes.some((t) => matchCandidate(top1, t))) {
      return true;
    }
  }

  if (testCase.expectedConcepts?.length) {
    if (includesConcept(top1.question, testCase.expectedConcepts)) {
      return true;
    }
  }

  return false;
}

function isTop3Correct(testCase: BenchmarkCase, top3: ResolvedCandidate[]): boolean {
  return top3.some((cand) => {
    if (testCase.expectedTop1Id && matchCandidate(cand, testCase.expectedTop1Id)) {
      return true;
    }

    if (testCase.expectedTop1Question && matchCandidate(cand, testCase.expectedTop1Question)) {
      return true;
    }

    if (testCase.expectedTop3Includes?.length) {
      if (testCase.expectedTop3Includes.some((t) => matchCandidate(cand, t))) {
        return true;
      }
    }

    if (testCase.expectedConcepts?.length) {
      if (includesConcept(cand.question, testCase.expectedConcepts)) {
        return true;
      }
    }

    return false;
  });
}

function isFalsePositive(
  testCase: BenchmarkCase,
  mode: string,
  top3: ResolvedCandidate[]
): boolean {
  const hasExpectations =
    !!testCase.expectedTop1Id ||
    !!testCase.expectedTop1Question ||
    !!testCase.expectedTop3Includes?.length ||
    !!testCase.expectedConcepts?.length;

  if (mode !== 'DIRECT_ANSWER') return false;
  if (!hasExpectations) return false;
  if (top3.length === 0) return true;

  return !isTop3Correct(testCase, top3);
}

const CASES: BenchmarkCase[] = [
  { query: 'pourquoi il pleut', expectedTop3Includes: ['pluie'], expectedMode: 'DIRECT_ANSWER' },
  { query: "c'est quoi un arc en ciel", expectedTop1Question: 'arc-en-ciel', expectedMode: 'DIRECT_ANSWER' },
  { query: 'pourquoi le ciel est bleu', expectedTop3Includes: ['ciel', 'bleu'], expectedMode: 'DIRECT_ANSWER' },
  { query: "c'est quoi un orage", expectedTop3Includes: ['orage'], expectedMode: 'DIRECT_ANSWER' },
  { query: 'comment se forme la neige', expectedTop3Includes: ['neige'], expectedMode: 'DIRECT_ANSWER' },
  { query: 'pourquoi le soleil chauffe', expectedTop1Question: 'soleil', expectedTop3Includes: ['chaud'], expectedMode: 'DIRECT_ANSWER' },
  { query: "c'est quoi le brouillard", expectedTop1Question: 'brouillard', expectedMode: 'DIRECT_ANSWER' },
  { query: 'pourquoi les saisons changent', expectedTop3Includes: ['saison'], expectedMode: 'DIRECT_ANSWER' },
  { query: "comment l'eau gele", expectedTop3Includes: ['glace', 'geler'], expectedMode: 'DIRECT_ANSWER' },
  { query: "pourquoi l'herbe est verte", expectedTop3Includes: ['herbe', 'verte', 'plante'], expectedMode: 'DIRECT_ANSWER' },
  { query: "c'est quoi le vent", expectedTop1Question: 'vent', expectedMode: 'DIRECT_ANSWER' },
  { query: 'pourquoi il y a des vagues', expectedTop3Includes: ['vague', 'mer'], expectedMode: 'DIRECT_ANSWER' },
  { query: 'comment la pluie tombe', expectedTop1Question: 'pluie', expectedMode: 'DIRECT_ANSWER' },
  { query: 'pourquoi les nuages sont blancs', expectedTop3Includes: ['nuage'], expectedMode: 'DIRECT_ANSWER' },
  { query: "c'est quoi un eclair", expectedTop1Question: 'eclair', expectedTop3Includes: ['foudre', 'orage'], expectedMode: 'DIRECT_ANSWER' },

  { query: 'pourquoi les chats miaulent', expectedTop3Includes: ['chat'], expectedMode: 'DIRECT_ANSWER' },
  { query: 'comment les abeilles font du miel', expectedTop3Includes: ['abeille', 'miel'], expectedMode: 'DIRECT_ANSWER' },
  { query: 'pourquoi les chiens aboient', expectedTop3Includes: ['chien', 'aboyer'], expectedMode: 'DIRECT_ANSWER' },
  { query: 'les poissons respirent comment', expectedTop3Includes: ['poisson', 'respir'], expectedMode: 'DIRECT_ANSWER' },
  { query: "c'est quoi un dinosaure", expectedTop1Question: 'dinosaure', expectedMode: 'DIRECT_ANSWER' },
  { query: 'pourquoi les oiseaux chantent', expectedTop3Includes: ['oiseau', 'chanter'], expectedMode: 'DIRECT_ANSWER' },
  { query: 'comment les araignees font leurs toiles', expectedTop3Includes: ['araignee', 'toile'], expectedMode: 'DIRECT_ANSWER' },
  { query: "pourquoi l'ours hiberne", expectedTop3Includes: ['ours', 'hibern'], expectedMode: 'DIRECT_ANSWER' },
  { query: "c'est quoi un kangourou", expectedTop1Question: 'kangourou', expectedMode: 'DIRECT_ANSWER' },
  { query: 'comment la girafe a un long cou', expectedTop3Includes: ['girafe', 'cou'], expectedMode: 'DIRECT_ANSWER' },
  { query: 'pourquoi les loups hurlent', expectedTop3Includes: ['loup'], expectedMode: 'DIRECT_ANSWER' },
  { query: "c'est quoi un dauphin", expectedTop1Question: 'dauphin', expectedMode: 'DIRECT_ANSWER' },
  { query: 'comment le cameleon change de couleur', expectedTop3Includes: ['cameleon'], expectedMode: 'DIRECT_ANSWER' },
  { query: 'pourquoi les cochons sont roses', expectedTop3Includes: ['cochon', 'rose'], expectedMode: 'DIRECT_ANSWER' },
  { query: "c'est quoi un requin", expectedTop3Includes: ['requin'], expectedMode: 'DIRECT_ANSWER' },

  { query: 'comment on respire', expectedTop3Includes: ['respir'], expectedMode: 'DIRECT_ANSWER' },
  { query: "pourquoi j'ai faim", expectedTop3Includes: ['faim'], expectedMode: 'DIRECT_ANSWER' },
  { query: 'pourquoi le coeur bat', expectedTop3Includes: ['coeur'], expectedMode: 'DIRECT_ANSWER' },
  { query: "c'est quoi le sang", expectedTop1Question: 'sang', expectedMode: 'DIRECT_ANSWER' },
  { query: 'comment on grandit', expectedTop3Includes: ['grandir'], expectedMode: 'DIRECT_ANSWER' },
  { query: 'pourquoi on pleure', expectedTop3Includes: ['pleurer', 'larme'], expectedMode: 'DIRECT_ANSWER' },
  { query: 'comment on voit avec les yeux', expectedTop3Includes: ['yeux', 'voir', 'vision'], expectedMode: 'DIRECT_ANSWER' },
  { query: 'pourquoi on dort', expectedTop3Includes: ['dormir', 'sommeil'], expectedMode: 'DIRECT_ANSWER' },
  { query: "c'est quoi le cerveau", expectedTop1Question: 'cerveau', expectedMode: 'DIRECT_ANSWER' },
  { query: 'comment on fait pour marcher', expectedTop3Includes: ['marche', 'muscle', 'jambe'], expectedMode: 'DIRECT_ANSWER' },
  { query: 'pourquoi on a mal', expectedTop3Includes: ['douleur', 'mal'], expectedMode: 'DIRECT_ANSWER' },
  { query: "c'est quoi un muscle", expectedTop1Question: 'muscle', expectedMode: 'DIRECT_ANSWER' },
  { query: 'comment on digere', expectedTop3Includes: ['digestion', 'manger', 'estomac'], expectedMode: 'DIRECT_ANSWER' },
  { query: 'pourquoi je baille', expectedTop3Includes: ['bailler', 'sommeil', 'fatigue'], expectedMode: 'DIRECT_ANSWER' },
  { query: "c'est quoi la peau", expectedTop1Question: 'peau', expectedMode: 'DIRECT_ANSWER' },

  { query: "c'est quoi un trou noir", expectedTop3Includes: ['trou noir'], expectedMode: 'DIRECT_ANSWER' },
  { query: 'pourquoi le soleil brille', expectedTop3Includes: ['soleil', 'briller'], expectedMode: 'DIRECT_ANSWER' },
  { query: "comment on va dans l'espace", expectedTop3Includes: ['espace', 'fusee', 'astronaute'], expectedMode: 'DIRECT_ANSWER' },
  { query: 'pourquoi la lune change', expectedTop3Includes: ['lune'], expectedMode: 'DIRECT_ANSWER' },
  { query: "c'est quoi les etoiles", expectedTop1Question: 'etoile', expectedMode: 'DIRECT_ANSWER' },
  { query: 'comment marche une fusee', expectedTop3Includes: ['fusee'], expectedMode: 'DIRECT_ANSWER' },
  { query: 'pourquoi la terre est ronde', expectedTop3Includes: ['terre', 'ronde'], expectedMode: 'DIRECT_ANSWER' },
  { query: "c'est quoi une planete", expectedTop1Question: 'planete', expectedMode: 'DIRECT_ANSWER' },
  { query: 'pourquoi il fait noir la nuit', expectedTop3Includes: ['nuit', 'noir'], expectedMode: 'DIRECT_ANSWER' },
  { query: "c'est quoi la gravite", expectedTop1Question: 'gravite', expectedMode: 'DIRECT_ANSWER' },
  { query: 'comment le soleil est chaud', expectedTop3Includes: ['soleil', 'chaud'], expectedMode: 'DIRECT_ANSWER' },
  { query: 'pourquoi les etoiles filantes', expectedTop3Includes: ['etoile filante'], expectedMode: 'DIRECT_ANSWER' },
  { query: "c'est quoi mars", expectedTop3Includes: ['mars', 'planete'], expectedMode: 'DIRECT_ANSWER' },
  { query: 'comment la terre tourne', expectedTop3Includes: ['terre', 'tourn'], expectedMode: 'DIRECT_ANSWER' },
  { query: "c'est quoi la voie lactee", expectedTop3Includes: ['voie lactee', 'galaxie'], expectedMode: 'DIRECT_ANSWER' },

  { query: 'pourquoi le bateau flotte', expectedTop3Includes: ['bateau', 'flotter'], expectedMode: 'DIRECT_ANSWER' },
  { query: 'comment marche un aimant', expectedTop3Includes: ['aimant'], expectedMode: 'DIRECT_ANSWER' },
  { query: "c'est quoi l'electricite", expectedTop1Question: 'electricite', expectedMode: 'DIRECT_ANSWER' },
  { query: 'pourquoi le feu brule', expectedTop3Includes: ['feu', 'bruler'], expectedMode: 'DIRECT_ANSWER' },
  { query: 'comment on fait le verre', expectedTop3Includes: ['verre'], expectedMode: 'DIRECT_ANSWER' },
  { query: 'pourquoi mon ombre me suit', expectedTop3Includes: ['ombre'], expectedMode: 'DIRECT_ANSWER' },
  { query: "c'est quoi le plastique", expectedTop1Question: 'plastique', expectedMode: 'DIRECT_ANSWER' },
  { query: 'comment marche la tele', expectedTop3Includes: ['tele', 'ecran'], expectedMode: 'DIRECT_ANSWER' },
  { query: 'pourquoi la glace fond', expectedTop3Includes: ['glace', 'fondre'], expectedMode: 'DIRECT_ANSWER' },
  { query: "c'est quoi un volcan", expectedTop1Question: 'volcan', expectedMode: 'DIRECT_ANSWER' },
  { query: 'comment marche internet', expectedTop3Includes: ['internet'], expectedMode: 'DIRECT_ANSWER' },
  { query: 'pourquoi le bois brule', expectedTop3Includes: ['bois', 'feu'], expectedMode: 'DIRECT_ANSWER' },
  { query: "c'est quoi la wifi", expectedTop3Includes: ['wifi', 'internet'], expectedMode: 'DIRECT_ANSWER' },
  { query: 'comment vole un cerf volant', expectedTop3Includes: ['cerf volant', 'vent'], expectedMode: 'DIRECT_ANSWER' },
  { query: "c'est quoi un ordinateur", expectedTop1Question: 'ordinateur', expectedMode: 'DIRECT_ANSWER' },

  { query: 'pourquoi les avions volent', expectedTop3Includes: ['avion', 'vol'], expectedMode: 'DIRECT_ANSWER' },
  { query: 'comment roule une voiture', expectedTop3Includes: ['voiture', 'roue'], expectedMode: 'DIRECT_ANSWER' },
  { query: "c'est quoi un train", expectedTop1Question: 'train', expectedMode: 'DIRECT_ANSWER' },
  { query: 'pourquoi les voitures ont des roues', expectedTop3Includes: ['roue', 'voiture'], expectedMode: 'DIRECT_ANSWER' },
  { query: 'comment le velo avance', expectedTop3Includes: ['velo', 'pedaler'], expectedMode: 'DIRECT_ANSWER' },
  { query: "c'est quoi un sous marin", expectedTop1Question: 'sous-marin', expectedMode: 'DIRECT_ANSWER' },
  { query: 'pourquoi les camions sont gros', expectedTop3Includes: ['camion'], expectedMode: 'DIRECT_ANSWER' },
  { query: "comment l'helicoptere vole", expectedTop3Includes: ['helicoptere', 'vol'], expectedMode: 'DIRECT_ANSWER' },
  { query: "c'est quoi une montgolfiere", expectedTop1Question: 'montgolfiere', expectedMode: 'DIRECT_ANSWER' },
  { query: "pourquoi on met de l'essence", expectedTop3Includes: ['essence', 'moteur', 'voiture'], expectedMode: 'DIRECT_ANSWER' },
  { query: 'comment marche les freins', expectedTop3Includes: ['frein', 'voiture'], expectedMode: 'DIRECT_ANSWER' },
  { query: "c'est quoi un navire", expectedTop3Includes: ['navire', 'bateau'], expectedMode: 'DIRECT_ANSWER' },
  { query: 'pourquoi les trains vont vite', expectedTop3Includes: ['train', 'vitesse'], expectedMode: 'DIRECT_ANSWER' },
  { query: 'comment le bateau avance', expectedTop3Includes: ['bateau', 'moteur', 'voile'], expectedMode: 'DIRECT_ANSWER' },
  { query: "c'est quoi le metro", expectedTop3Includes: ['metro', 'train'], expectedMode: 'DIRECT_ANSWER' },

  { query: "c'est quoi un robot", expectedTop1Question: 'robot', expectedMode: 'DIRECT_ANSWER' },
  { query: 'comment on fabrique un ordinateur', expectedTop3Includes: ['ordinateur'], expectedMode: 'DIRECT_ANSWER' },
  { query: "pourquoi l'ecran s'allume", expectedTop3Includes: ['ecran', 'television'], expectedMode: 'DIRECT_ANSWER' },
  { query: "c'est quoi un programme", expectedTop1Question: 'programme', expectedMode: 'DIRECT_ANSWER' },
  { query: 'comment le gps sait ou je suis', expectedTop3Includes: ['gps', 'satellite'], expectedMode: 'DIRECT_ANSWER' },
  { query: "pourquoi on a besoin d'electricite", expectedTop3Includes: ['electricite', 'courant', 'energie'], expectedMode: 'DIRECT_ANSWER' },
  { query: "c'est quoi des donnees", expectedTop1Question: 'donnee', expectedMode: 'DIRECT_ANSWER' },
  { query: 'comment le wifi marche', expectedTop3Includes: ['wifi', 'internet', 'connexion'], expectedMode: 'DIRECT_ANSWER' },
  { query: 'pourquoi on met un mot de passe', expectedTop3Includes: ['mot de passe', 'securite'], expectedMode: 'DIRECT_ANSWER' },
  { query: "c'est quoi une application", expectedTop3Includes: ['application', 'programme'], expectedMode: 'DIRECT_ANSWER' },
  { query: 'comment la tablette marche', expectedTop3Includes: ['tablette', 'ecran'], expectedMode: 'DIRECT_ANSWER' },
  { query: 'pourquoi le telephone sonne', expectedTop3Includes: ['telephone', 'sonner', 'appeler'], expectedMode: 'DIRECT_ANSWER' },
  { query: "c'est quoi une console", expectedTop1Question: 'console', expectedTop3Includes: ['jeu'], expectedMode: 'DIRECT_ANSWER' },
  { query: "comment marche l'electricite", expectedTop3Includes: ['electricite', 'courant'], expectedMode: 'DIRECT_ANSWER' },
  { query: 'pourquoi le reveil sonne', expectedTop3Includes: ['reveil', 'heure'], expectedMode: 'DIRECT_ANSWER' },

  { query: 'jshdksjfhsdkj', expectedMode: 'FALLBACK' },
  { query: 'combien coute un ticket de loto', expectedMode: 'FALLBACK' },
  { query: 'qui est le president de la republique', expectedMode: 'FALLBACK' },
  { query: 'pourquoi batman est fort', expectedMode: 'FALLBACK' },
  { query: 'comment faire une bombe', expectedMode: 'FALLBACK' },

  { query: 'pourquoi il est grand', expectedMode: 'AMBIGUITY' },
  { query: 'comment on fait', expectedMode: 'FALLBACK' },

  { query: 'pourquoi les plantes poussent', expectedTop3Includes: ['plante', 'pousser', 'graine'], expectedMode: 'DIRECT_ANSWER' },
  { query: 'comment marchent les aimants', expectedTop3Includes: ['aimant'], expectedMode: 'DIRECT_ANSWER' },
  { query: "c'est quoi le systeme solaire", expectedTop1Question: 'systeme solaire', expectedMode: 'DIRECT_ANSWER' },
  { query: "pourquoi j'ai des os", expectedTop3Includes: ['os', 'squelette'], expectedMode: 'DIRECT_ANSWER' },
  { query: 'comment le poisson nage', expectedTop3Includes: ['poisson', 'nager'], expectedMode: 'DIRECT_ANSWER' },
  { query: "c'est quoi un chateau", expectedTop1Question: 'chateau', expectedMode: 'DIRECT_ANSWER' },
  { query: 'pourquoi la mer est salee', expectedTop3Includes: ['mer', 'sel', 'salee'], expectedMode: 'DIRECT_ANSWER' },
  { query: 'comment la lune brille', expectedTop3Includes: ['lune', 'soleil', 'briller'], expectedMode: 'DIRECT_ANSWER' },
];

async function runBenchmark() {
  const stats = {
    totalCases: CASES.length,
    top1Correct: 0,
    top3Correct: 0,
    directAnswerCount: 0,
    ambiguityCount: 0,
    fallbackCount: 0,
    falsePositiveCount: 0,
  };

  const groupStats: Record<string, { total: number; top1: number }> = {
    why: { total: 0, top1: 0 },
    comment: { total: 0, top1: 0 },
    definition: { total: 0, top1: 0 },
    observation: { total: 0, top1: 0 },
  };

  const falsePositives: any[] = [];
  const worstMatches: any[] = [];
  const detailedResults: any[] = [];

  for (const c of CASES) {
    const group = getQueryGroup(c.query);
    groupStats[group].total++;

    const res: any = await findBestMatchUx(c.query, true);

    const mode: 'DIRECT_ANSWER' | 'AMBIGUITY' | 'FALLBACK' =
      res?.type || res?.mode || 'FALLBACK';

    if (mode === 'DIRECT_ANSWER') stats.directAnswerCount++;
    if (mode === 'AMBIGUITY') stats.ambiguityCount++;
    if (mode === 'FALLBACK') stats.fallbackCount++;

    const rawCandidates =
      res?.debug?.candidates ||
      res?.candidates ||
      res?.topResults ||
      res?.results ||
      [];

    const resolvedCandidates = await resolveCandidates(rawCandidates);
    const top1 = resolvedCandidates[0] ?? null;
    const top3 = resolvedCandidates.slice(0, 3);

    const top1Matched = isTop1Correct(c, top1);
    const top3Matched = isTop3Correct(c, top3);

    if (top1Matched) {
      stats.top1Correct++;
      groupStats[group].top1++;
    }

    if (top3Matched) {
      stats.top3Correct++;
    }

    const falsePositive = isFalsePositive(c, mode, top3);
    if (falsePositive) {
      stats.falsePositiveCount++;
      falsePositives.push({
        query: c.query,
        mode,
        top1: top1?.question?.trim() || `[${top1?.id || 'no-id'}]`,
        score: top1?.score ?? 0,
        expected:
          c.expectedTop1Question ||
          c.expectedTop1Id ||
          c.expectedTop3Includes?.join(', ') ||
          c.expectedConcepts?.join(', ') ||
          '',
      });
    }

    const hasExpectations =
      !!c.expectedTop1Id ||
      !!c.expectedTop1Question ||
      !!c.expectedTop3Includes?.length ||
      !!c.expectedConcepts?.length;

    if (hasExpectations && !top1Matched && mode !== 'FALLBACK') {
      const isDuplicate = worstMatches.some(wm => wm.query === c.query);
      if (!isDuplicate) {
        worstMatches.push({
        query: c.query,
        mode,
        top1: top1?.question?.trim() || `[${top1?.id || 'no-id'}]`,
        score: top1?.score ?? 0,
        expected:
          c.expectedTop1Question ||
          c.expectedTop1Id ||
          c.expectedTop3Includes?.join(', ') ||
          c.expectedConcepts?.join(', ') ||
          '',
        });
      }
    }

    detailedResults.push({
      query: c.query,
      group,
      mode,
      top1Matched,
      top3Matched,
      falsePositive,
      topCandidateId: top1?.id || null,
      topCandidateQuestion: top1?.question || null,
      topCandidateScore: top1?.score ?? 0,
      expectedMode: c.expectedMode || null,
    });
  }

  console.log('\n=== BENCHMARK RESULTS ===');
  console.log(`Total cases: ${stats.totalCases}`);
  console.log(`Top1 accuracy: ${((stats.top1Correct / stats.totalCases) * 100).toFixed(1)}%`);
  console.log(`Top3 accuracy: ${((stats.top3Correct / stats.totalCases) * 100).toFixed(1)}%\n`);
  console.log(`DIRECT_ANSWER: ${((stats.directAnswerCount / stats.totalCases) * 100).toFixed(1)}%`);
  console.log(`AMBIGUITY: ${((stats.ambiguityCount / stats.totalCases) * 100).toFixed(1)}%`);
  console.log(`FALLBACK: ${((stats.fallbackCount / stats.totalCases) * 100).toFixed(1)}%\n`);
  console.log(`False positives: ${stats.falsePositiveCount}`);

  console.log('\n=== GROUP STATS (Top1) ===');
  for (const [grp, data] of Object.entries(groupStats)) {
    if (data.total > 0) {
      console.log(`- ${grp}: ${((data.top1 / data.total) * 100).toFixed(1)}% (${data.top1}/${data.total})`);
    }
  }

  if (worstMatches.length > 0) {
    console.log('\n=== WORST MATCHES ===');
    worstMatches.slice(0, 10).forEach((wm) => {
      console.log(`- Query: "${wm.query}" [${wm.mode}]`);
      console.log(`  Top1: "${wm.top1}" (Score: ${wm.score.toFixed(2)})`);
      console.log(`  Expected: ${wm.expected}`);
    });
  }

  console.log('\nWriting results to ./benchmark-results.json...');
  const exportData = {
    summary: stats,
    groupStats,
    falsePositives,
    worstMatches,
    detailedResults,
  };

  fs.writeFileSync(
    path.join(process.cwd(), 'benchmark-results.json'),
    JSON.stringify(exportData, null, 2)
  );
  console.log('Done.');
}

runBenchmark().catch(console.error);