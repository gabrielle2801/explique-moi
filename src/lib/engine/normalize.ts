export function normalizeText(text: string): string {
  if (typeof text !== 'string') return '';
  
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // Remove accents
    .replace(/œ/g, "oe")
    .replace(/’/g, " ")
    .replace(/['-]/g, " ")           // Apostrophes and hyphens to spaces
    .replace(/[?!.,;]/g, "")         // Remove punctuation
    .replace(/\s+/g, " ")            // Collapse spaces
    .trim();
}

/**
 * Normalise un token individuel (alias basiques)
 */
export function normalizeToken(token: string): string {
  const ALIASES: Record<string, string> = {
    "pq": "pourquoi",
    "pk": "pourquoi",
    "koi": "quoi",
    "c": "ce",
    "ya": "il",
    "keske": "que",
    "qd": "quand",
    "ki": "qui",
    "g": "ai"
  };
  return ALIASES[token] || token;
}
