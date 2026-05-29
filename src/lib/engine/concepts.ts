import { QueryAnalysis } from './types';

/**
 * Controlled dictionary-based expansion for pedagogical concepts.
 * Bridges the gap between oral/childish language and dataset terminology.
 */
export const CONCEPT_MAP: Record<string, string[]> = {
  "pleut": ["pluie"],
  "pleuvoir": ["pluie"],
  "respirer": ["respiration", "air", "poumon"],
  "respire": ["respiration", "air", "poumon"],
  "volent": ["vol", "avion"],
  "voler": ["vol", "avion"],
  "brille": ["lumiere"],
  "briller": ["lumiere"],
  "tourne": ["rotation", "orbite"],
  "tourner": ["rotation", "orbite"],
  "aspire": ["aspiration"],
  "aspirer": ["aspiration"],
  "roule": ["roue", "velo", "voiture"],
  "rouler": ["roue", "velo", "voiture"],
  "attire": ["aimant"],
  "colle": ["aimant"]
};

/**
 * Expand query tokens with concept tokens from the CONCEPT_MAP.
 */
export function expandConcepts(tokens: string[]): string[] {
  const expanded: Set<string> = new Set();
  
  for (const token of tokens) {
    if (CONCEPT_MAP[token]) {
      CONCEPT_MAP[token].forEach(concept => expanded.add(concept));
    }
  }
  
  return Array.from(expanded);
}
