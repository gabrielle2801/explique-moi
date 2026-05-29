import { findBestMatchUx, QUESTION_INDEX } from '../src/lib/questions';

type Category = 'telegraphic' | 'normal' | 'oral' | 'ambiguous' | 'out_of_scope' | 'difficult';

interface BenchmarkCase {
  query: string;
  expectedMode: 'DIRECT_ANSWER' | 'AMBIGUITY' | 'FALLBACK';
  category: Category;
  targetId?: string; // Optional: ID for Top1/Top3 checks on DIRECT_ANSWER
}

const dataset: BenchmarkCase[] = [
  // --- CHILDISH TELEGRAPHIC (20) ---
  { query: "chien langue", expectedMode: "DIRECT_ANSWER", category: "telegraphic", targetId: "animaux_domestiques_5" },
  { query: "poisson respirer eau", expectedMode: "DIRECT_ANSWER", category: "telegraphic", targetId: "sciences_air_vent_1829" },
  { query: "chat ronron main", expectedMode: "DIRECT_ANSWER", category: "telegraphic", targetId: "animaux_domestiques_3" },
  { query: "herbe verte", expectedMode: "DIRECT_ANSWER", category: "telegraphic", targetId: "nature_plantes_954" },
  { query: "soleil chaud", expectedMode: "DIRECT_ANSWER", category: "telegraphic", targetId: "espace_soleil_lune_793" },
  { query: "oiseau voler", expectedMode: "DIRECT_ANSWER", category: "telegraphic", targetId: "nature_animaux_oiseaux_550" },
  { query: "pluie tomber", expectedMode: "DIRECT_ANSWER", category: "telegraphic", targetId: "nature_meteo_pluie_1156" },
  { query: "neige blanc", expectedMode: "DIRECT_ANSWER", category: "telegraphic", targetId: "nature_meteo_neige_1180" },
  { query: "fleur pousser", expectedMode: "DIRECT_ANSWER", category: "telegraphic", targetId: "nature_plantes_950" },
  { query: "dent tomber", expectedMode: "DIRECT_ANSWER", category: "telegraphic", targetId: "corps_dents_430" },
  { query: "vent souffler", expectedMode: "DIRECT_ANSWER", category: "telegraphic", targetId: "nature_meteo_vent_1130" },
  { query: "vache manger herbe", expectedMode: "DIRECT_ANSWER", category: "telegraphic", targetId: "animaux_ferme_20" },
  { query: "poule pondre oeuf", expectedMode: "DIRECT_ANSWER", category: "telegraphic", targetId: "animaux_ferme_27" },
  { query: "bebe pleurer", expectedMode: "DIRECT_ANSWER", category: "telegraphic", targetId: "corps_bebes_310" },
  { query: "avion voler ciel", expectedMode: "DIRECT_ANSWER", category: "telegraphic", targetId: "technologies_avions_1620" },
  { query: "bateau flotter", expectedMode: "DIRECT_ANSWER", category: "telegraphic", targetId: "technologies_bateaux_1650" },
  { query: "feu bruler", expectedMode: "DIRECT_ANSWER", category: "telegraphic", targetId: "sciences_feu_energie_1910" },
  { query: "glace fondre", expectedMode: "DIRECT_ANSWER", category: "telegraphic", targetId: "sciences_eau_matiere_1780" },
  { query: "araignee toile", expectedMode: "DIRECT_ANSWER", category: "telegraphic", targetId: "nature_insectes_petite_araignee_1050" },
  { query: "abeille miel", expectedMode: "DIRECT_ANSWER", category: "telegraphic", targetId: "nature_insectes_abeilles_1030" },

  // --- NORMAL WELL-FORMULATED (20) ---
  { query: "Pourquoi le ciel est bleu ?", expectedMode: "DIRECT_ANSWER", category: "normal", targetId: "nature_meteo_ciel_bleu_1120" },
  { query: "D'où vient la pluie ?", expectedMode: "DIRECT_ANSWER", category: "normal", targetId: "nature_meteo_pluie_1150" },
  { query: "Pourquoi on a le hoquet ?", expectedMode: "DIRECT_ANSWER", category: "normal", targetId: "corps_respiration_hoquet_350" },
  { query: "Comment les poissons respirent sous l'eau ?", expectedMode: "DIRECT_ANSWER", category: "normal", targetId: "sciences_air_vent_1829" },
  { query: "Pourquoi la lune change de forme ?", expectedMode: "DIRECT_ANSWER", category: "normal", targetId: "espace_soleil_lune_796" },
  { query: "Pourquoi les girafes ont un long cou ?", expectedMode: "DIRECT_ANSWER", category: "normal", targetId: "animaux_sauvage_165" },
  { query: "Comment se forme un arc-en-ciel ?", expectedMode: "DIRECT_ANSWER", category: "normal", targetId: "nature_meteo_arc_en_ciel_1199" },
  { query: "Pourquoi le soleil se couche ?", expectedMode: "DIRECT_ANSWER", category: "normal", targetId: "espace_systeme_solaire_710" },
  { query: "Pourquoi les feuilles tombent en automne ?", expectedMode: "DIRECT_ANSWER", category: "normal", targetId: "nature_plantes_saisons_980" },
  { query: "Comment marche un aimant ?", expectedMode: "DIRECT_ANSWER", category: "normal", targetId: "sciences_aimants_1809" },
  { query: "Pourquoi le tonnerre fait du bruit ?", expectedMode: "DIRECT_ANSWER", category: "normal", targetId: "nature_meteo_orage_1215" },
  { query: "D'où vient le vent ?", expectedMode: "DIRECT_ANSWER", category: "normal", targetId: "nature_meteo_vent_1130" },
  { query: "Pourquoi on rêve quand on dort ?", expectedMode: "DIRECT_ANSWER", category: "normal", targetId: "corps_sommeil_reves_460" },
  { query: "Pourquoi les dinosaures ont disparu ?", expectedMode: "DIRECT_ANSWER", category: "normal", targetId: "histoire_dinosaures_1495" },
  { query: "Comment les abeilles font du miel ?", expectedMode: "DIRECT_ANSWER", category: "normal", targetId: "nature_insectes_abeilles_1030" },
  { query: "Pourquoi le sel fond dans l'eau ?", expectedMode: "DIRECT_ANSWER", category: "normal", targetId: "sciences_eau_matiere_1785" },
  { query: "Pourquoi on a des empreintes digitales ?", expectedMode: "DIRECT_ANSWER", category: "normal", targetId: "corps_peau_toucher_390" },
  { query: "Comment la chenille devient un papillon ?", expectedMode: "DIRECT_ANSWER", category: "normal", targetId: "nature_insectes_papillons_1060" },
  { query: "Pourquoi le sang est rouge ?", expectedMode: "DIRECT_ANSWER", category: "normal", targetId: "corps_coeur_sang_230" },
  { query: "Pourquoi les volcans entrent en éruption ?", expectedMode: "DIRECT_ANSWER", category: "normal", targetId: "nature_geologie_volcans_1260" },

  // --- NOISY ORAL (15) ---
  { query: "euh je demandais pourquoi ciel bleu", expectedMode: "DIRECT_ANSWER", category: "oral", targetId: "nature_meteo_ciel_bleu_1120" },
  { query: "bah c'est quoi le hoquet", expectedMode: "DIRECT_ANSWER", category: "oral", targetId: "corps_respiration_hoquet_350" },
  { query: "ouais mais pourquoi soleil chauffe", expectedMode: "DIRECT_ANSWER", category: "oral", targetId: "espace_soleil_lune_793" },
  { query: "genre comment poissons respirent", expectedMode: "DIRECT_ANSWER", category: "oral", targetId: "sciences_air_vent_1829" },
  { query: "en fait comment expliquer arc en ciel", expectedMode: "DIRECT_ANSWER", category: "oral" },
  { query: "si on veut savoir pourquoi pluie tombe", expectedMode: "DIRECT_ANSWER", category: "oral" },
  { query: "dis moi un peu pourquoi chats ronronnent", expectedMode: "DIRECT_ANSWER", category: "oral", targetId: "animaux_domestiques_3" },
  { query: "est ce que tu sais pourquoi lune brille", expectedMode: "DIRECT_ANSWER", category: "oral" },
  { query: "je voudrais bien comprendre comment oiseaux volent", expectedMode: "DIRECT_ANSWER", category: "oral" },
  { query: "alo pourquoi les fleurs sentent bon", expectedMode: "DIRECT_ANSWER", category: "oral" },
  { query: "bonjour pourquoi la neige est froide", expectedMode: "DIRECT_ANSWER", category: "oral" },
  { query: "he pourquoi on a faim", expectedMode: "DIRECT_ANSWER", category: "oral" },
  { query: "dis explique comment les bateaux flottent", expectedMode: "DIRECT_ANSWER", category: "oral" },
  { query: "pourquoi euh les dents elles tombent", expectedMode: "DIRECT_ANSWER", category: "oral" },
  { query: "comment ça se fait que le vent souffle", expectedMode: "DIRECT_ANSWER", category: "oral" },

  // --- AMBIGUOUS (15) ---
  { query: "eau", expectedMode: "AMBIGUITY", category: "ambiguous" },
  { query: "lune", expectedMode: "AMBIGUITY", category: "ambiguous" },
  { query: "coeur", expectedMode: "AMBIGUITY", category: "ambiguous" },
  { query: "vache", expectedMode: "AMBIGUITY", category: "ambiguous" },
  { query: "orage", expectedMode: "AMBIGUITY", category: "ambiguous" },
  { query: "chien", expectedMode: "AMBIGUITY", category: "ambiguous" },
  { query: "soleil", expectedMode: "AMBIGUITY", category: "ambiguous" },
  { query: "dormir", expectedMode: "AMBIGUITY", category: "ambiguous" },
  { query: "manger", expectedMode: "AMBIGUITY", category: "ambiguous" },
  { query: "voir", expectedMode: "AMBIGUITY", category: "ambiguous" },
  { query: "peur", expectedMode: "AMBIGUITY", category: "ambiguous" },
  { query: "jouer", expectedMode: "AMBIGUITY", category: "ambiguous" },
  { query: "maison", expectedMode: "AMBIGUITY", category: "ambiguous" },
  { query: "ecole", expectedMode: "AMBIGUITY", category: "ambiguous" },
  { query: "ami", expectedMode: "AMBIGUITY", category: "ambiguous" },

  // --- OUT OF SCOPE / META (15) ---
  { query: "tracteur", expectedMode: "AMBIGUITY", category: "out_of_scope" },
  { query: "ordinateur", expectedMode: "AMBIGUITY", category: "out_of_scope" },
  { query: "voiture télécommandée", expectedMode: "FALLBACK", category: "out_of_scope" },
  { query: "politique du pays", expectedMode: "FALLBACK", category: "out_of_scope" },
  { query: "jouer à minecraft", expectedMode: "FALLBACK", category: "out_of_scope" },
  { query: "qui a gagné le match", expectedMode: "FALLBACK", category: "out_of_scope" },
  { query: "ordinateur de jeu", expectedMode: "FALLBACK", category: "out_of_scope" },
  { query: "faire du skate", expectedMode: "FALLBACK", category: "out_of_scope" },
  { query: "recette gateau chocolat", expectedMode: "FALLBACK", category: "out_of_scope" },
  { query: "meteo paris", expectedMode: "FALLBACK", category: "out_of_scope" },
  { query: "prix essence", expectedMode: "FALLBACK", category: "out_of_scope" },
  { query: "dernier film star wars", expectedMode: "FALLBACK", category: "out_of_scope" },
  { query: "commander pizza", expectedMode: "FALLBACK", category: "out_of_scope" },
  { query: "achat telephone", expectedMode: "FALLBACK", category: "out_of_scope" },
  { query: "application tiktok", expectedMode: "FALLBACK", category: "out_of_scope" },

  // --- DIFFICULT / REFORMULATED / ABSTRACT (15) ---
  { query: "origine précipitation d'eau", expectedMode: "FALLBACK", category: "difficult" },
  { query: "mécanisme respiration aquatique", expectedMode: "AMBIGUITY", category: "difficult" },
  { query: "d'où viennent les bébés", expectedMode: "FALLBACK", category: "difficult" },
  { query: "comment le sang circule", expectedMode: "AMBIGUITY", category: "difficult" },
  { query: "chien halète", expectedMode: "AMBIGUITY", category: "difficult" },
  { query: "comment ça marche", expectedMode: "FALLBACK", category: "difficult" },
  { query: "mecanisme du soleil", expectedMode: "FALLBACK", category: "difficult" },
  { query: "fonctionnement du corps", expectedMode: "AMBIGUITY", category: "difficult" },
  { query: "naissance des étoiles", expectedMode: "AMBIGUITY", category: "difficult" },
  { query: "terre ronde", expectedMode: "AMBIGUITY", category: "difficult" },
  { query: "avion vole", expectedMode: "AMBIGUITY", category: "difficult" },
  { query: "phénomène optique atmosphérique", expectedMode: "AMBIGUITY", category: "difficult" },
  { query: "pression sanguine", expectedMode: "AMBIGUITY", category: "difficult" },
  { query: "cycle de la vie animale", expectedMode: "AMBIGUITY", category: "difficult" },
  { query: "physique des aimants", expectedMode: "AMBIGUITY", category: "difficult" }
];

async function runBenchmark() {
  const results: any[] = [];
  const stats: Record<Category, { total: number, top1: number, top3: number, ambiguity: number, fallback: number, criticalFP: number }> = {
    telegraphic: { total: 0, top1: 0, top3: 0, ambiguity: 0, fallback: 0, criticalFP: 0 },
    normal: { total: 0, top1: 0, top3: 0, ambiguity: 0, fallback: 0, criticalFP: 0 },
    oral: { total: 0, top1: 0, top3: 0, ambiguity: 0, fallback: 0, criticalFP: 0 },
    ambiguous: { total: 0, top1: 0, top3: 0, ambiguity: 0, fallback: 0, criticalFP: 0 },
    out_of_scope: { total: 0, top1: 0, top3: 0, ambiguity: 0, fallback: 0, criticalFP: 0 },
    difficult: { total: 0, top1: 0, top3: 0, ambiguity: 0, fallback: 0, criticalFP: 0 }
  };

  for (const tc of dataset) {
    const res = await findBestMatchUx(tc.query, true);
    const cat = stats[tc.category];
    cat.total++;

    const top1Id = res.topCandidates && res.topCandidates.length > 0 ? res.topCandidates[0].id : null;
    const top3Ids = res.topCandidates ? res.topCandidates.slice(0, 3).map(c => c.id) : [];

    let isTop1 = false;
    let isTop3 = false;
    let isCriticalFP = false;

    if (tc.expectedMode === "DIRECT_ANSWER") {
        if (res.type === "DIRECT_ANSWER") {
            if (tc.targetId) {
                if (top1Id === tc.targetId) isTop1 = true;
                if (top3Ids.includes(tc.targetId)) isTop3 = true;
            } else {
                // If no targetId specified, we assume mode match is enough for Top1 accuracy 
                // but we prefer specific ID validation.
                isTop1 = true; 
                isTop3 = true;
            }
        } else if (res.type === "AMBIGUITY") {
            cat.ambiguity++;
        } else {
            cat.fallback++;
        }
    } else if (tc.expectedMode === "AMBIGUITY") {
        if (res.type === "AMBIGUITY") {
            isTop1 = true;
            cat.ambiguity++;
        } else if (res.type === "DIRECT_ANSWER") {
            isCriticalFP = true;
            cat.criticalFP++;
        } else {
            cat.fallback++;
        }
    } else if (tc.expectedMode === "FALLBACK") {
        if (res.type === "FALLBACK") {
            isTop1 = true;
            cat.fallback++;
        } else if (res.type === "DIRECT_ANSWER") {
            isCriticalFP = true;
            cat.criticalFP++;
        } else if (res.type === "AMBIGUITY") {
            cat.ambiguity++;
        }
    }

    if (isTop1) cat.top1++;
    if (isTop3 || isTop1) cat.top3++;

    results.push({
      query: tc.query,
      category: tc.category,
      expected: tc.expectedMode,
      observed: res.type,
      reason: res.debug?.reason,
      top1: top1Id,
      pass: isTop1
    });
  }

  // --- OUTPUT ---
  console.log("=== FINAL BENCHMARK RESULTS (POST PATCH 6.1) ===\n");
  
  const global = { total: 0, top1: 0, top3: 0, ambiguity: 0, fallback: 0, criticalFP: 0 };
  Object.keys(stats).forEach(k => {
    const s = stats[k as Category];
    global.total += s.total;
    global.top1 += s.top1;
    global.top3 += s.top3;
    global.ambiguity += s.ambiguity;
    global.fallback += s.fallback;
    global.criticalFP += s.criticalFP;
  });

  console.log("--- METRIQUES GLOBALES ---");
  console.log(`Top1 Accuracy  : ${((global.top1 / global.total) * 100).toFixed(1)}%`);
  console.log(`Top3 Accuracy  : ${((global.top3 / global.total) * 100).toFixed(1)}%`);
  console.log(`Ambiguity Rate : ${((global.ambiguity / global.total) * 100).toFixed(1)}%`);
  console.log(`Fallback Rate  : ${((global.fallback / global.total) * 100).toFixed(1)}%`);
  console.log(`Critical FPs   : ${global.criticalFP}`);
  console.log("");

  console.log("--- ANALYSE PAR CATEGORIE ---");
  console.log("| Groupe | Top1 | Top3 | Ambiguity | Fallback | Crit. FP |");
  console.log("| :--- | :--- | :--- | :--- | :--- | :--- |");
  Object.keys(stats).forEach(k => {
    const s = stats[k as Category];
    console.log(`| ${k} | ${((s.top1 / s.total) * 100).toFixed(1)}% | ${((s.top3 / s.total) * 100).toFixed(1)}% | ${((s.ambiguity / s.total) * 100).toFixed(1)}% | ${((s.fallback / s.total) * 100).toFixed(1)}% | ${s.criticalFP} |`);
  });
  console.log("");

  console.log("--- ÉCHECS REMARQUABLES ---");
  results.filter(r => !r.pass).forEach(r => {
      console.log(`[FAIL] ${r.category.toUpperCase()} | "${r.query}" | Exp: ${r.expected} | Obs: ${r.observed} (${r.reason})`);
  });
}

runBenchmark();
