import { findBestMatchUx } from '../src/lib/questions';

type TestCase = {
  query: string;
  expectedType: "DIRECT_ANSWER" | "AMBIGUITY" | "FALLBACK";
  expectedIntentKeywords?: string[];
};

const queries: Record<string, TestCase[]> = {
  "Télégraphique (20)": [
    { query: "pourquoi ciel bleu", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["ciel est bleu"] },
    { query: "poisson respirer eau", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["poissons respirent"] },
    { query: "chien langue", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["chien", "queue", "langue", "halète", "transpire"] },
    { query: "herbe verte", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["herbe est verte"] },
    { query: "soleil chauffe", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["soleil chauffe"] },
    { query: "oiseau voler", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["oiseaux volent", "autruche", "aile"] },
    { query: "feuille tomber", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["feuilles tombent", "transpirent", "arbre"] },
    { query: "arc en ciel", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["arc-en-ciel"] },
    { query: "bébé ventre", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["bébé", "nombril"] },
    { query: "lune brille", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["Lune brille", "lumière"] },
    { query: "terre ronde", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["Terre est ronde"] },
    { query: "sang rouge", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["sang est rouge", "croûtes", "coeur"] },
    { query: "bateau flotte", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["bateaux flottent", "vagues"] },
    { query: "avion vole", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["avions volent"] },
    { query: "étoile brille", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["étoiles brillent", "filantes"] },
    { query: "chat ronron", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["chats ronronnent", "moustache", "yeux"] },
    { query: "abeille miel", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["abeilles", "miel", "piquent"] },
    { query: "lait vache", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["lait", "vache"] },
    { query: "araignée toile", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["araignées", "toile"] },
    { query: "dent tomber", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["dents", "lait", "tombent"] }
  ],
  "Normal (20)": [
    { query: "pourquoi le ciel est bleu", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["ciel est bleu"] },
    { query: "d'où vient la pluie", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["vient la pluie"] },
    { query: "comment font les poissons pour respirer", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["poissons respirent"] },
    { query: "pourquoi on a le hoquet", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["hoquet"] },
    { query: "pourquoi la lune change de forme", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["Lune change de forme"] },
    { query: "c'est quoi une étoile filante", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["étoiles filantes"] },
    { query: "comment naissent les volcans", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["volcans", "Terre", "lave"] },
    { query: "pourquoi les dinosaures ont disparu", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["dinosaures ont disparu"] },
    { query: "à quoi servent les larmes", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["pleure", "larmes", "yeux"] },
    { query: "pourquoi on fait des cauchemars", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["cauchemars"] },
    { query: "comment se forme un arc en ciel", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["arc-en-ciel"] },
    { query: "pourquoi la mer est salée", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["mer est salée", "vagues", "eau"] },
    { query: "comment poussent les plantes", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["plantes", "graines", "fleurs"] },
    { query: "pourquoi les feuilles changent de couleur", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["feuilles tombent", "arbre"] },
    { query: "pourquoi on doit dormir", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["cauchemars", "nuit", "dort"] },
    { query: "à quoi ça sert d'aller à l'école", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["école", "apprendre", "cerveau"] },
    { query: "pourquoi il y a des saisons", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["saisons", "terre", "tourne"] },
    { query: "comment se forment les nuages", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["nuages", "ciel"] },
    { query: "d'où viennent les bébés", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["bébés", "ventre"] },
    { query: "pourquoi on doit se brosser les dents", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["dents", "caries", "brosser"] }
  ],
  "Oral / Fillers (15)": [
    { query: "euh je demandais pourquoi ciel bleu", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["ciel est bleu"] },
    { query: "bah c'est quoi le hoquet", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["hoquet"] },
    { query: "ouais mais pourquoi soleil chauffe", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["soleil chauffe"] },
    { query: "genre comment poissons respirent", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["poissons respirent"] },
    { query: "en fait comment expliquer arc en ciel", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["arc-en-ciel"] },
    { query: "dis voir pourquoi on a peur du noir", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["peur du noir"] },
    { query: "alors d'où viennent les larmes", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["pleure", "larmes"] },
    { query: "et pourquoi euh la lune elle brille", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["Lune brille", "nuit"] },
    { query: "est-ce que tu peux me dire comment dorment les poissons", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["poissons", "dorment", "yeux"] },
    { query: "ben à quoi ça sert le sang", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["sang", "rouge", "coeur"] },
    { query: "s'il te plait dis moi d'où vient le vent", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["vent", "air"] },
    { query: "euh c'est quoi un volcan exactement", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["volcans", "feu"] },
    { query: "ouais pourquoi on fait des rêves", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["cauchemar", "rêve"] },
    { query: "bah dis pourquoi l'herbe est verte", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["herbe est verte"] },
    { query: "genre d'où elle sort la pluie", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["pluie", "nuage"] }
  ],
  "Ambigu (15)": [
    { query: "eau", expectedType: "AMBIGUITY" },
    { query: "lune", expectedType: "AMBIGUITY" },
    { query: "chien", expectedType: "AMBIGUITY" },
    { query: "soleil", expectedType: "AMBIGUITY" },
    { query: "dormir", expectedType: "AMBIGUITY" },
    { query: "manger", expectedType: "AMBIGUITY" },
    { query: "voir", expectedType: "AMBIGUITY" },
    { query: "peur", expectedType: "AMBIGUITY" },
    { query: "ça fait quoi", expectedType: "FALLBACK" },
    { query: "c'est possible", expectedType: "FALLBACK" },
    { query: "la nuit", expectedType: "AMBIGUITY" },
    { query: "grandir", expectedType: "AMBIGUITY" },
    { query: "les animaux", expectedType: "AMBIGUITY" },
    { query: "le corps", expectedType: "AMBIGUITY" },
    { query: "les étoiles", expectedType: "AMBIGUITY" }
  ],
  "Hors périmètre (15)": [
    { query: "tracteur", expectedType: "AMBIGUITY" }, // Accepts fallback or ambiguity, but we just check it's not a DIRECT_ANSWER
    { query: "ordinateur", expectedType: "AMBIGUITY" },
    { query: "voiture télécommandée", expectedType: "AMBIGUITY" },
    { query: "politique du pays", expectedType: "AMBIGUITY" },
    { query: "faire du skate", expectedType: "FALLBACK" },
    { query: "jouer à minecraft", expectedType: "FALLBACK" },
    { query: "calculatrice", expectedType: "FALLBACK" },
    { query: "recette gâteau au chocolat", expectedType: "FALLBACK" },
    { query: "qui a gagné le match", expectedType: "FALLBACK" },
    { query: "acheter jouet", expectedType: "FALLBACK" },
    { query: "guerre mondiale", expectedType: "AMBIGUITY" },
    { query: "téléphone portable", expectedType: "AMBIGUITY" }, // Could be Ambiguity due to dataset
    { query: "météo demain", expectedType: "FALLBACK" },
    { query: "comment installer tiktok", expectedType: "FALLBACK" },
    { query: "president", expectedType: "FALLBACK" }
  ],
  "Difficiles / synonymes (15)": [
    { query: "origine précipitation d'eau", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["pluie", "orage", "nuage"] },
    { query: "mécanisme respiration aquatique", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["poissons respirent", "branchies"] },
    { query: "canidé domestique halète", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["chien", "transpire", "langue", "queue"] },
    { query: "pigmentation de l'atmosphère", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["ciel est bleu"] },
    { query: "pourquoi le sol tremble", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["tremblement", "Terre", "volcan"] },
    { query: "fonctionnement de la vue", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["yeux", "voir"] },
    { query: "comment le sang circule", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["sang", "coeur", "corps"] },
    { query: "pourquoi la banane est courbée", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["banane", "fruit"] },
    { query: "pourquoi j'ai la chair de poule", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["froid", "poule", "frisson"] },
    { query: "explication de l'écho", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["voix", "écho", "son"] },
    { query: "comment on digère le repas", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["ventre", "manger", "caca", "digestion"] },
    { query: "pourquoi je bâille", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["bâille", "dort", "fatigué"] },
    { query: "pourquoi on éternue", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["éternue", "microbe", "nez"] },
    { query: "comment on guérit une blessure", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["croûtes", "sang", "bobo"] },
    { query: "pourquoi les larmes sont salées", expectedType: "DIRECT_ANSWER", expectedIntentKeywords: ["pleure", "larmes", "salé"] },
  ]
};

async function runBenchmark() {
  const results = {
    total: 0,
    top1Hits: 0,
    top3Hits: 0, // In this UX API, suggestions array acts as Top 3 candidates if DIRECT_ANSWER or AMBIGUITY
    ambiguityCount: 0,
    fallbackCount: 0,
    criticalFalsePositives: 0,
    categories: {} as any,
    errors: [] as any[],
    falseNegatives: [] as any[]
  };

  for (const [groupStr, tests] of Object.entries(queries)) {
    const groupName = groupStr.split(" ")[0];
    results.categories[groupName] = {
      total: tests.length,
      top1: 0,
      top3: 0,
      ambiguity: 0,
      fallback: 0
    };

    for (const test of tests) {
      results.total++;
      const res = await findBestMatchUx(test.query, true); // true for debug
      
      let isTop1 = false;
      let isTop3 = false;
      let isCriticalFP = false;
      let isFalseNegative = false;

      // Check Match Accuracy against expectedIntentKeywords
      if (test.expectedType === "DIRECT_ANSWER") {
         if (res.type === "DIRECT_ANSWER" && res.match) {
             const mText = res.match.question;
             const isSemanticMatch = test.expectedIntentKeywords?.some(k => mText?.includes(k)) || false;
             
             if (isSemanticMatch) {
               isTop1 = true;
               isTop3 = true;
               results.top1Hits++;
               results.top3Hits++;
               results.categories[groupName].top1++;
               results.categories[groupName].top3++;
             } else {
               // DIRECT_ANSWER but semantic mismatch! CRITICAL FALSE POSITIVE
               isCriticalFP = true;
               results.criticalFalsePositives++;
               results.errors.push({
                 type: "CRITICAL_FALSE_POSITIVE",
                 query: test.query,
                 match: mText,
                 expectedKeywords: test.expectedIntentKeywords
               });
             }
         } else {
             // Not DIRECT_ANSWER -> Miss!
             isFalseNegative = true;
             results.falseNegatives.push({
               type: "FALSE_NEGATIVE_MODE_" + res.type,
               query: test.query,
               got: res.type,
               expected: "DIRECT_ANSWER"
             });

             // Check if it was in suggestions at least (Top 3)
             if (res.suggestions.length > 0) {
               const suggestionsText = res.suggestions.map(s => s.question).join(" | ");
               const isSemanticMatch = test.expectedIntentKeywords?.some(k => suggestionsText.includes(k)) || false;
               if (isSemanticMatch) {
                 isTop3 = true;
                 results.top3Hits++;
                 results.categories[groupName].top3++;
               }
             }
         }
      } else {
         // Expected AMBIGUITY or FALLBACK
         // If it got DIRECT_ANSWER, it's a false positive!
         if (res.type === "DIRECT_ANSWER") {
             isCriticalFP = true;
             results.criticalFalsePositives++;
             results.errors.push({
               type: "DANGEROUS_DIRECT",
               query: test.query,
               got: "DIRECT_ANSWER",
               match: res.match?.question,
               expected: test.expectedType
             });
         } else {
             // It safely dropped. Since we don't demand exact semantic match for ambiguous/fallback top 1, we consider it a win for Top1 safety.
             isTop1 = true;
             isTop3 = true;
             results.top1Hits++;
             results.top3Hits++;
             results.categories[groupName].top1++;
             results.categories[groupName].top3++;
         }
      }

      if (res.type === "AMBIGUITY") {
        results.ambiguityCount++;
        results.categories[groupName].ambiguity++;
      } else if (res.type === "FALLBACK") {
        results.fallbackCount++;
        results.categories[groupName].fallback++;
      }
    }
  }

  console.log(JSON.stringify(results, null, 2));
}

runBenchmark().catch(console.error);
