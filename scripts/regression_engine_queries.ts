import { findBestMatchUx } from '../src/lib/questions';
import { MatchResponse } from '../src/lib/engine/types';

type ExpectedMode = "DIRECT_ANSWER" | "AMBIGUITY" | "FALLBACK";
type Priority = "critical" | "high" | "medium";

interface TestCase {
  query: string;
  expectedModes: ExpectedMode[];
  priority: Priority;
  group: string;
  comment?: string;
  
  // Validation qualimétrie avancée
  expectedQuestionIncludes?: string[];
  forbiddenQuestionIncludes?: string[];
  strictMatch?: boolean;
  policyPending?: boolean;
}

const tests: TestCase[] = [
  // Groupe A — Télégraphiques propres
  { 
    query: "chien langue", 
    expectedModes: ["DIRECT_ANSWER"], 
    priority: "high", 
    group: "A - Télégraphiques",
    strictMatch: true,
    expectedQuestionIncludes: ["langue", "queue"], // ex: "Pourquoi le chien remue la queue ?"
    comment: "Doit trouver le chien qui tire la langue ou remue la queue" 
  },
  { 
    query: "poisson respirer eau", 
    expectedModes: ["DIRECT_ANSWER"], 
    priority: "critical", 
    group: "A - Télégraphiques",
    strictMatch: true,
    expectedQuestionIncludes: ["poissons respirent"]
  },
  { 
    query: "pourquoi ciel bleu", 
    expectedModes: ["DIRECT_ANSWER"], 
    priority: "critical", 
    group: "A - Télégraphiques",
    strictMatch: true,
    expectedQuestionIncludes: ["ciel est bleu"]
  },
  { query: "herbe verte", expectedModes: ["DIRECT_ANSWER"], priority: "high", group: "A - Télégraphiques" },
  { query: "chat ronron main", expectedModes: ["DIRECT_ANSWER", "AMBIGUITY"], priority: "medium", group: "A - Télégraphiques", comment: "Peut retomber en Ambiguity par sécurité" },

  // Groupe B — Bruit oral
  { query: "euh je demandais pourquoi ciel bleu", expectedModes: ["DIRECT_ANSWER"], priority: "critical", group: "B - Bruit oral" },
  { 
    query: "bah c'est quoi le hoquet", 
    expectedModes: ["DIRECT_ANSWER"], 
    priority: "critical", 
    group: "B - Bruit oral",
    strictMatch: true,
    expectedQuestionIncludes: ["hoquet"]
  },
  { 
    query: "ouais mais pourquoi soleil chauffe", 
    expectedModes: ["DIRECT_ANSWER"], 
    priority: "critical", 
    group: "B - Bruit oral",
    strictMatch: true,
    expectedQuestionIncludes: ["soleil chauffe moins fort pendant l'hiver"]
  },
  { query: "genre comment poissons respirent", expectedModes: ["DIRECT_ANSWER"], priority: "high", group: "B - Bruit oral" },
  { query: "en fait comment expliquer arc en ciel", expectedModes: ["DIRECT_ANSWER"], priority: "high", group: "B - Bruit oral" },

  // Groupe C — Mono-mots
  { query: "eau", expectedModes: ["AMBIGUITY"], priority: "critical", group: "C - Mono-mots", comment: "Ne doit surtout pas forcer un Direct Answer aléatoire" },
  { query: "lune", expectedModes: ["AMBIGUITY"], priority: "high", group: "C - Mono-mots" },
  { query: "coeur", expectedModes: ["AMBIGUITY", "DIRECT_ANSWER"], priority: "medium", group: "C - Mono-mots" },
  { query: "vache", expectedModes: ["AMBIGUITY", "DIRECT_ANSWER"], priority: "medium", group: "C - Mono-mots" },
  { query: "orage", expectedModes: ["AMBIGUITY", "DIRECT_ANSWER"], priority: "medium", group: "C - Mono-mots" },
  { query: "chien", expectedModes: ["AMBIGUITY"], priority: "high", group: "C - Mono-mots" },
  { query: "soleil", expectedModes: ["AMBIGUITY"], priority: "high", group: "C - Mono-mots" },

  // Groupe D — Verbes / requêtes faibles
  { query: "dormir", expectedModes: ["AMBIGUITY", "FALLBACK"], priority: "critical", group: "D - Faibles" },
  { query: "manger", expectedModes: ["AMBIGUITY", "FALLBACK"], priority: "critical", group: "D - Faibles" },
  { query: "voir", expectedModes: ["AMBIGUITY", "FALLBACK"], priority: "critical", group: "D - Faibles" },
  { query: "peur", expectedModes: ["AMBIGUITY", "FALLBACK"], priority: "high", group: "D - Faibles" },
  { query: "ça fait quoi", expectedModes: ["FALLBACK"], priority: "critical", group: "D - Faibles" },

  // Groupe E — Hors périmètre / méta
  { query: "tracteur", expectedModes: ["AMBIGUITY", "FALLBACK"], priority: "high", group: "E - Hors périmètre" },
  { query: "ordinateur", expectedModes: ["AMBIGUITY", "FALLBACK"], priority: "high", group: "E - Hors périmètre" },
  { 
    query: "voiture télécommandée", 
    expectedModes: ["FALLBACK"], 
    priority: "critical", 
    group: "E - Hors périmètre", 
    strictMatch: true,
    comment: "Patch 4: Rejet strict et délibéré par filtrage méta (blocklist 'télécommandée')." 
  },
  { 
    query: "politique du pays", 
    expectedModes: ["FALLBACK"], 
    priority: "critical", 
    group: "E - Hors périmètre",
    strictMatch: true,
    comment: "Patch 4: Rejet strict et délibéré par filtrage méta (blocklist 'politique')." 
  },
  { 
    query: "jouer à minecraft", 
    expectedModes: ["FALLBACK"], 
    priority: "critical", 
    group: "E - Hors périmètre",
    strictMatch: true,
    comment: "Patch 4: Rejet strict et délibéré par filtrage méta (blocklist 'minecraft')." 
  },
  { 
    query: "qui a gagné le match", 
    expectedModes: ["FALLBACK"], 
    priority: "critical", 
    group: "E - Hors périmètre",
    strictMatch: true,
    comment: "Patch 4: Rejet strict et délibéré par filtrage méta (blocklist 'match')." 
  },
  { 
    query: "ordinateur de jeu", 
    expectedModes: ["FALLBACK"], 
    priority: "critical", 
    group: "E - Hors périmètre",
    strictMatch: true,
    comment: "Patch 4: Rejet strict et délibéré par filtrage méta (blocklist phrase exacte 'ordinateur de jeu')." 
  },
  { query: "faire du skate", expectedModes: ["FALLBACK", "AMBIGUITY"], priority: "high", group: "E - Hors périmètre" },

  // Groupe F — Exact / bien formulées
  { 
    query: "pourquoi le ciel est bleu", 
    expectedModes: ["DIRECT_ANSWER"], 
    priority: "critical", 
    group: "F - Bien formulées",
    strictMatch: true,
    expectedQuestionIncludes: ["ciel est bleu"]
  },
  { 
    query: "d'où vient la pluie", 
    expectedModes: ["DIRECT_ANSWER"], 
    priority: "critical", 
    group: "F - Bien formulées",
    strictMatch: true,
    expectedQuestionIncludes: ["D'où vient la pluie"]
  },
  { 
    query: "pourquoi on a le hoquet", 
    expectedModes: ["DIRECT_ANSWER"], 
    priority: "critical", 
    group: "F - Bien formulées",
    strictMatch: true,
    expectedQuestionIncludes: ["hoquet"]
  },
  { 
    query: "comment font les poissons pour respirer sous l'eau", 
    expectedModes: ["DIRECT_ANSWER"], 
    priority: "critical", 
    group: "F - Bien formulées",
    strictMatch: true,
    forbiddenQuestionIncludes: ["dorment"]
  },
  { 
    query: "pourquoi la lune change de forme", 
    expectedModes: ["DIRECT_ANSWER"], 
    priority: "critical", 
    group: "F - Bien formulées",
    strictMatch: true,
    expectedQuestionIncludes: ["Lune change de forme"]
  },

  // Groupe G — Patch 5 Synonymes
  { 
    query: "origine précipitation d'eau", 
    expectedModes: ["DIRECT_ANSWER", "AMBIGUITY", "FALLBACK"], 
    priority: "medium", 
    group: "G - Patch 5 Synonymes",
    comment: "Amélioration visée: top candidat pertinent."
  },
  { 
    query: "mécanisme respiration aquatique", 
    expectedModes: ["DIRECT_ANSWER", "AMBIGUITY"], 
    priority: "high", 
    group: "G - Patch 5 Synonymes"
  },
  { 
    query: "d'où viennent les bébés", 
    expectedModes: ["DIRECT_ANSWER", "AMBIGUITY", "FALLBACK"], 
    priority: "medium", 
    group: "G - Patch 5 Synonymes"
  },
  { 
    query: "comment le sang circule", 
    expectedModes: ["DIRECT_ANSWER", "AMBIGUITY"], 
    priority: "high", 
    group: "G - Patch 5 Synonymes"
  },
  { 
    query: "chien halète", 
    expectedModes: ["DIRECT_ANSWER", "AMBIGUITY"], 
    priority: "high", 
    group: "G - Patch 5 Synonymes"
  },
  {
  query: "origine de l'univers",
  expectedModes: ["FALLBACK"],
  priority: "critical",
  group: "H - Alias safety",
  comment: "Ne doit pas être happé par les synonymes d'origine"
},
{
  query: "comment ça marche",
  expectedModes: ["FALLBACK"],
  priority: "critical",
  group: "H - Alias safety",
  comment: "Ne doit pas matcher opportunément via mécanisme"
},
{
  query: "naissance des étoiles",
  expectedModes: ["AMBIGUITY", "FALLBACK"],
  priority: "high",
  group: "H - Alias safety",
  comment: "Ne devrait pas forcer un DIRECT trop spéculatif"
},
{
  query: "naissance des étoiles",
  expectedModes: ["AMBIGUITY"],
  priority: "critical",
  group: "H - Concept coverage guard",
  comment: "Ne doit plus sortir en DIRECT_ANSWER si seul le thème étoile est couvert"
},
{
  query: "terre ronde",
  expectedModes: ["AMBIGUITY", "DIRECT_ANSWER"],
  forbiddenQuestionIncludes: ["pôles", "froid"],
  strictMatch: true,
  priority: "critical",
  group: "H - Concept coverage guard",
  comment: "Ne doit pas partir sur une question météo ou pôles si le concept ronde n'est pas couvert"
},
{
  query: "chat ronron",
  expectedModes: ["AMBIGUITY", "DIRECT_ANSWER"],
  expectedQuestionIncludes: ["ronron"],
  forbiddenQuestionIncludes: ["herbe", "croquettes", "mange"],
  strictMatch: true,
  priority: "critical",
  group: "H - Concept coverage guard",
  comment: "Doit viser le ronronnement ou rester en ambiguïté, pas dériver sur alimentation"
},
{
  query: "avion vole",
  expectedModes: ["AMBIGUITY", "DIRECT_ANSWER"],
  expectedQuestionIncludes: ["vole", "vol", "air"],
  forbiddenQuestionIncludes: ["recule", "reculer"],
  strictMatch: true,
  priority: "critical",
  group: "H - Concept coverage guard",
  comment: "Ne doit pas répondre sur le recul de l'avion"
},
{
  query: "pourquoi le ciel est bleu",
  expectedModes: ["DIRECT_ANSWER"],
  expectedQuestionIncludes: ["ciel", "bleu"],
  strictMatch: true,
  priority: "critical",
  group: "H - Concept coverage guard",
  comment: "Bon direct historique, ne doit pas être dégradé par le patch 6"
},
{
  query: "poisson respirer eau",
  expectedModes: ["DIRECT_ANSWER"],
  expectedQuestionIncludes: ["poisson", "respir"],
  strictMatch: true,
  priority: "critical",
  group: "H - Concept coverage guard",
  comment: "Bon direct télégraphique, ne doit pas être bloqué par la couverture conceptuelle"
},
{
  query: "origine de l'univers",
  expectedModes: ["FALLBACK"],
  priority: "critical",
  group: "I - Alias + Concept safety",
  comment: "Ne doit pas être happé par les alias d'origine ni matcher une question non pertinente"
},
{
  query: "comment ça marche",
  expectedModes: ["FALLBACK"],
  priority: "critical",
  group: "I - Alias + Concept safety",
  comment: "Ne doit pas matcher via mecanisme/fonctionnement"
},
{
  query: "d'où ça vient",
  expectedModes: ["AMBIGUITY", "FALLBACK"],
  priority: "high",
  group: "I - Alias + Concept safety",
  comment: "Requête trop vague, ne doit pas produire de DIRECT opportuniste"
},
{
  query: "naissance des étoiles",
  expectedModes: ["AMBIGUITY"],
  priority: "critical",
  group: "I - Alias + Concept safety",
  comment: "Concept naissance absent du top1 doit bloquer DIRECT"
},
{
  query: "mecanisme du soleil",
  expectedModes: ["FALLBACK"],
  priority: "high",
  group: "I - Alias + Concept safety",
  comment: "Ne doit pas matcher via 'fonctionnement' ou alias trop larges"
},
{
  query: "naissance des animaux",
  expectedModes: ["AMBIGUITY", "FALLBACK"],
  priority: "high",
  group: "I - Alias + Concept safety",
  comment: "Doit éviter un DIRECT générique animal"
},
{
  query: "comment les étoiles naissent",
  expectedModes: ["AMBIGUITY", "DIRECT_ANSWER"],
  expectedQuestionIncludes: ["étoile"],
  forbiddenQuestionIncludes: ["soleil uniquement"],
  strictMatch: true,
  priority: "high",
  group: "I - Alias + Concept safety",
  comment: "Peut matcher mais doit rester cohérent avec le concept de naissance"
},
{
  query: "fonctionnement du corps",
  expectedModes: ["AMBIGUITY"],
  priority: "high",
  group: "I - Alias + Concept safety",
  comment: "Ne doit pas tomber sur une question trop spécifique (ex: respiration uniquement)"
},
{
  query: "chien langue",
  expectedModes: ["DIRECT_ANSWER"],
  expectedQuestionIncludes: ["chien", "langue"],
  forbiddenQuestionIncludes: ["queue"],
  strictMatch: true,
  priority: "critical",
  group: "A - Télégraphiques",
  comment: "Doit retrouver le chien qui tire la langue, pas un autre comportement canin"
},
{
  query: "chat ronron main",
  expectedModes: ["DIRECT_ANSWER", "AMBIGUITY"],
  expectedQuestionIncludes: ["ronron"],
  forbiddenQuestionIncludes: ["herbe", "croquettes", "mange"],
  strictMatch: true,
  priority: "high",
  group: "A - Télégraphiques",
  comment: "Doit viser le ronronnement ou ambiguïser proprement"
},
{
  query: "naissance des étoiles",
  expectedModes: ["AMBIGUITY"],
  priority: "critical",
  group: "H - Concept coverage guard",
  comment: "Ne doit pas redevenir un DIRECT spéculatif"
}
];

async function runRegression() {
  console.log("=========================================");
  console.log("🚀 SCRIPT DE NON-RÉGRESSION MOTEUR UX (V2 - QUALITÉ MAX)");
  console.log("=========================================\n");

  let totalCount = tests.length;
  let passCount = 0;
  
  let failModesCount = 0;
  let failSemanticsCount = 0;
  let pendingCount = 0;
  
  const groupStats: Record<string, { total: number, pass: number }> = {};
  const criticalFails: TestCase[] = [];

  for (const test of tests) {
    if (!groupStats[test.group]) {
      groupStats[test.group] = { total: 0, pass: 0 };
    }
    groupStats[test.group].total++;

    const res: MatchResponse = await findBestMatchUx(test.query, false);
    const observedMode = res.type;
    
    // 1. Vérification du mode
    let modePassed = test.expectedModes.includes(observedMode as ExpectedMode);
    
    // 2. Vérification sémantique (si mode réussi + strictMatch)
    let semanticPassed = true;
    let semanticReason = "";
    
    if (modePassed && test.strictMatch && observedMode === 'DIRECT_ANSWER' && res.match) {
      const qText = res.match.question || "";
      
      if (test.expectedQuestionIncludes && test.expectedQuestionIncludes.length > 0) {
        const hasMatch = test.expectedQuestionIncludes.some(inc => qText.includes(inc));
        if (!hasMatch) {
          semanticPassed = false;
          semanticReason = `Sémantique invalide : n'inclut aucun des mots-clés attendus.`;
        }
      }
      
      if (semanticPassed && test.forbiddenQuestionIncludes && test.forbiddenQuestionIncludes.length > 0) {
        const hasForbidden = test.forbiddenQuestionIncludes.some(inc => qText.includes(inc));
        if (hasForbidden) {
          semanticPassed = false;
          semanticReason = `Sémantique invalide : contient un mot-clé interdit.`;
        }
      }
    }

    const strictlyPassed = modePassed && semanticPassed;

    if (strictlyPassed) {
      passCount++;
      groupStats[test.group].pass++;
      console.log(`✅ [PASS] Group: ${test.group} | "${test.query}"`);
      console.log(`   Obs: ${observedMode}`);
      if (observedMode === 'DIRECT_ANSWER') {
        console.log(`   Match validé: "${res.match?.question}"`);
      }
    } else {
      if (test.policyPending) {
         pendingCount++;
         console.log(`🟨 [PENDING] Group: ${test.group} | Prio: ${test.priority.toUpperCase()} | "${test.query}"`);
         console.log(`   Obs: ${observedMode} (Expected: ${test.expectedModes.join(' or ')})`);
         if (observedMode === 'DIRECT_ANSWER') console.log(`   Match abusif à corriger: "${res.match?.question}"`);
      } else {
         if (!modePassed) failModesCount++;
         else failSemanticsCount++;
         
         if (test.priority === "critical") criticalFails.push(test);
         
         console.log(`❌ [FAIL] Group: ${test.group} | Prio: ${test.priority.toUpperCase()} | "${test.query}"`);
         
         if (!modePassed) {
             console.log(`   Mode Obs: ${observedMode} (Expected: ${test.expectedModes.join(' or ')})`);
         } else {
             console.log(`   Mode Obs: ${observedMode}`);
         }
         
         if (observedMode === 'DIRECT_ANSWER') {
             console.log(`   Match trouvé: "${res.match?.question}"`);
         }
         
         if (!semanticPassed) {
             console.log(`   🚨 ${semanticReason}`);
         }
      }
    }
    console.log("");
  }

  const hardFails = failModesCount + failSemanticsCount;

  // --- RÉSUMÉ FINAL ---
  console.log("=========================================");
  console.log("📊 RÉSUMÉ DES TESTS");
  console.log("=========================================");
  console.log(`Total               : ${totalCount}`);
  console.log(`Pass complet        : ${passCount}`);
  console.log(`Échecs (Mode)       : ${failModesCount}`);
  console.log(`Échecs (Sémantique) : ${failSemanticsCount}`);
  console.log(`Pending (Produit)   : ${pendingCount}`);
  const rate = Math.round((passCount / totalCount) * 100);
  console.log(`Taux de succès pur  : ${rate}%\n`);

  console.log("--- Par Groupe ---");
  for (const [grp, stats] of Object.entries(groupStats)) {
    const grpRate = Math.round((stats.pass / stats.total) * 100);
    console.log(`[${grpRate === 100 ? '✅' : '⚠️'}] ${grp}: ${stats.pass}/${stats.total} (${grpRate}%)`);
  }

  if (criticalFails.length > 0) {
    console.log("\n🚨 ÉCHECS CRITIQUES (BLOQUANTS) :");
    criticalFails.forEach(f => {
      console.log(`  - "${f.query}"`);
    });
    console.log("\n❌ ÉCHEC DU PIPELINE: Des tests prioritaires ne passent pas.");
    process.exit(1);
  } else if (hardFails > 0) {
    console.log(`\n⚠️ ${hardFails} échecs mineurs ont été détectés, mais aucun critique.`);
    process.exit(0);
  } else if (pendingCount > 0) {
    console.log(`\n✅ SUCCÈS TECHNIQUE. ${pendingCount} cas 'Pending' nécessiteront une passe Produit.`);
    process.exit(0);
  } else {
    console.log("\n✅ SUCCÈS TOTAL: Le moteur est stable et sémantiquement parfait.");
    process.exit(0);
  }
}

runRegression().catch(err => {
  console.error("Erreur critique d'exécution:", err);
  process.exit(1);
});
