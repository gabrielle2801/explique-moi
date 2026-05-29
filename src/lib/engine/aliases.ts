export const CONCEPT_ALIASES: Record<string, string[]> = {
  // --- Existant (Moteur V2) ---
  "pleut": ["pluie", "eau", "liquide", "nuage"],
  "pluie": ["pleut", "eau", "liquide", "nuage"], 
  "volent": ["avion", "vol", "air", "aile"],
  "voler": ["avion", "vol", "air", "aile"],
  "avion": ["vol", "volent"],
  "respire": ["respiration", "poumon", "poumons", "oxygene", "air"],
  "respiration": ["respire", "poumon", "poumons", "oxygene", "air"],

  // --- Patch 5 : Météo / pluie ---
  "precipitation": ["pluie", "pleut", "orage", "neige"],
  "precipitations": ["pluie", "pleut", "orage", "neige"],
  "origine": ["vient", "viennent", "naissent", "naient"], // Retrait des termes de requêtes trop larges (ou, comment)

  // --- Patch 5 : Respiration / eau / poissons ---
  "aquatique": ["eau", "poisson", "poissons", "mer", "ocean", "sous-marin"],
  "respiratoire": ["respiration", "respire", "poumon", "air"],

  // --- Patch 5 : Naissance / bébés ---
  "naitre": ["naissance", "bebe", "bebes", "viennent", "sortent"],
  "naissance": ["naitre", "bebe", "bebes", "viennent", "sortent"], // Retrait d'attrape-tout comme "fait"

  // --- Patch 5 : Corps / circulation ---
  "circuler": ["circule", "corps", "sang", "coeur"],
  "circulation": ["circule", "corps", "sang", "coeur"],
  "mecanisme": ["fonctionnement", "fonctionne", "systeme"], // Retrait de "comment"

  // --- Patch 5 : Chien / haleter / langue ---
  "halete": ["langue", "chaud", "court", "respire", "tire"],
  "haleter": ["langue", "chaud", "court", "respire", "tire"]
};

export function expandConceptAliases(tokens: string[]): string[] {
  const expanded = new Set<string>();
  
  for (const token of tokens) {
    if (CONCEPT_ALIASES[token]) {
      for (const alias of CONCEPT_ALIASES[token]) {
        expanded.add(alias);
      }
    }
  }

  // Do not duplicate original tokens in expanded tokens
  for (const token of tokens) {
    expanded.delete(token);
  }

  return Array.from(expanded);
}
