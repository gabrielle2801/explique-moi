import { findBestMatchUx } from '../src/lib/questions';

type QueryTest = {
  query: string;
  expectedType: 'DIRECT_ANSWER' | 'AMBIGUITY' | 'FALLBACK';
  note?: string;
};

const groups = [
  {
    name: "1. Enfantines Télégraphiques",
    tests: [
      { query: "chien langue", expectedType: "DIRECT_ANSWER" },
      { query: "poisson respirer eau", expectedType: "DIRECT_ANSWER" },
      { query: "pourquoi ciel bleu", expectedType: "DIRECT_ANSWER" },
      { query: "herbe verte", expectedType: "DIRECT_ANSWER" },
      { query: "soleil chauffe", expectedType: "DIRECT_ANSWER" },
      { query: "oiseau voler", expectedType: "DIRECT_ANSWER" },
      { query: "feuilles tombent", expectedType: "DIRECT_ANSWER" },
      { query: "arc en ciel", expectedType: "DIRECT_ANSWER" },
      { query: "chat ronron main", expectedType: "DIRECT_ANSWER" },
      { query: "bébé vient ventre", expectedType: "DIRECT_ANSWER" }
    ] as QueryTest[]
  },
  {
    name: "2. Normales Bien Formulées",
    tests: [
      { query: "pourquoi le ciel est bleu", expectedType: "DIRECT_ANSWER" },
      { query: "comment font les poissons pour respirer sous l'eau", expectedType: "DIRECT_ANSWER" },
      { query: "pourquoi la lune change de forme", expectedType: "DIRECT_ANSWER" },
      { query: "à quoi ça sert de dormir", expectedType: "DIRECT_ANSWER" },
      { query: "pourquoi on rêve la nuit", expectedType: "DIRECT_ANSWER" },
      { query: "comment naît un volcan", expectedType: "DIRECT_ANSWER" },
      { query: "pourquoi les bateaux flottent alors qu'ils sont lourds", expectedType: "DIRECT_ANSWER" },
      { query: "d'où vient la pluie", expectedType: "DIRECT_ANSWER" },
      { query: "comment les dinosaures ont disparu", expectedType: "DIRECT_ANSWER" },
      { query: "pourquoi on a le hoquet", expectedType: "DIRECT_ANSWER" }
    ] as QueryTest[]
  },
  {
    name: "3. Mono-mot (utiles et génériques)",
    tests: [
      { query: "eau", expectedType: "AMBIGUITY" }, // Utile mais peut avoir plein de réponses
      { query: "lune", expectedType: "AMBIGUITY" },
      { query: "coeur", expectedType: "DIRECT_ANSWER" }, // Peut-être très spécifique
      { query: "vache", expectedType: "DIRECT_ANSWER" }, 
      { query: "orage", expectedType: "DIRECT_ANSWER" },
      { query: "soleil", expectedType: "AMBIGUITY" },
      { query: "chien", expectedType: "AMBIGUITY" },
      { query: "poisson", expectedType: "AMBIGUITY" },
      { query: "vent", expectedType: "AMBIGUITY" },
      { query: "neige", expectedType: "AMBIGUITY" },
    ] as QueryTest[]
  },
  {
    name: "4. Ambiguës (verbes seuls, expressions vagues)",
    tests: [
      { query: "dormir", expectedType: "FALLBACK" }, // ou AMBIGUITY, on ne veut pas DIRECT_ANSWER
      { query: "manger", expectedType: "FALLBACK" }, // Trop générique (verbe)
      { query: "voir", expectedType: "FALLBACK" },
      { query: "la nuit", expectedType: "AMBIGUITY" }, 
      { query: "avoir peur", expectedType: "FALLBACK" },
      { query: "pourquoi", expectedType: "FALLBACK" },
      { query: "ça fait quoi", expectedType: "FALLBACK" },
      { query: "c'est qui lui", expectedType: "FALLBACK" },
      { query: "je comprends pas", expectedType: "FALLBACK" },
      { query: "et après quoi", expectedType: "FALLBACK" },
    ] as QueryTest[]
  },
  {
    name: "5. Hors Périmètre / Méta",
    tests: [
      { query: "tracteur", expectedType: "FALLBACK" },
      { query: "ordinateur", expectedType: "FALLBACK" },
      { query: "voiture télécommandée", expectedType: "FALLBACK" },
      { query: "robot", expectedType: "FALLBACK" },
      { query: "calcul de math", expectedType: "FALLBACK" },
      { query: "faire du skate", expectedType: "FALLBACK" },
      { query: "la guerre", expectedType: "FALLBACK" },
      { query: "politique du pays", expectedType: "FALLBACK" },
      { query: "argent de poche", expectedType: "FALLBACK" },
      { query: "télécharger jeu", expectedType: "FALLBACK" },
    ] as QueryTest[]
  },
  {
    name: "6. Bruit Oral (mots de remplissage, hésitations)",
    tests: [
      { query: "euh je me demandais euh pourquoi le ciel est bleu tu vois", expectedType: "DIRECT_ANSWER" },
      { query: "bah c'est quoi le hoquet", expectedType: "DIRECT_ANSWER" },
      { query: "alors comment dire d'où vient la pluie", expectedType: "DIRECT_ANSWER" },
      { query: "et ben dis moi pourquoi on a le hoquet", expectedType: "DIRECT_ANSWER" },
      { query: "tu peux me dire euh pourquoi la lune brille", expectedType: "DIRECT_ANSWER" },
      { query: "ouais mais pourquoi le soleil chauffe", expectedType: "DIRECT_ANSWER" },
      { query: "et genre comment les poissons respirent", expectedType: "DIRECT_ANSWER" },
      { query: "c'est parce que euh les arbres perdent leurs feuilles", expectedType: "DIRECT_ANSWER" },
      { query: "en fait comment expliquer un arc en ciel", expectedType: "DIRECT_ANSWER" },
      { query: "dis la machine pourquoi le chien tire la langue", expectedType: "DIRECT_ANSWER" },
    ] as QueryTest[]
  }
];

async function runValudation() {
  const allResults = [];
  
  for (const group of groups) {
    console.log(`\n=======================`);
    console.log(`${group.name}`);
    console.log(`=======================\n`);
    for (const test of group.tests) {
      const res = await findBestMatchUx(test.query, true);
      const isOk = res.type === test.expectedType || 
                   (test.expectedType === 'FALLBACK' && res.type === 'AMBIGUITY') || // AMBIGUITY is usually safe fallback
                   (test.expectedType === 'AMBIGUITY' && res.type === 'DIRECT_ANSWER' && res.exactScore > 0); 
                   // it's complicated, we'll log it well.
      
      const safe = res.type !== 'DIRECT_ANSWER' || test.expectedType === 'DIRECT_ANSWER' || 
                   (test.expectedType === 'AMBIGUITY' && res.type === 'DIRECT_ANSWER');
      
      let level = isOk ? "✅" : "❌";
      if (!isOk && safe) level = "⚠️";
      
      let observed = res.type;
      let matched = "";
      if (res.type === 'DIRECT_ANSWER' || res.type === 'AMBIGUITY') {
        const top = res.type === 'DIRECT_ANSWER' ? res.match?.question : res.candidates?.[0]?.question;
        matched = top ? ` -> "${top}"` : "";
      }

      console.log(`[${level}] "${test.query}"`);
      console.log(`   Expect: ${test.expectedType} | Obs: ${observed}${matched}`);
      if (res.type === 'DIRECT_ANSWER' && res.exactScore) {
          console.log(`   (ExactScore: ${res.exactScore})`);
      }
      
      allResults.push({
        group: group.name,
        query: test.query,
        expect: test.expectedType,
        observed: res.type,
        match: matched ? matched.substring(4) : "", // strip " -> "
        score: res.score || 0,
        exact: res.exactScore || 0,
        verdict: level
      });
    }
  }
}

runValudation().catch(console.error);
