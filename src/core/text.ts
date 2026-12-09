/** Normalização e comparação de respostas digitadas/faladas. */

const NIQQUD = /[֑-ׇ]/g;
const PUNCT = /[.,!?;:"'״׳()\[\]{}\-–—־…¿¡]/g;

export function normalize(s: string): string {
  return s
    .normalize('NFKD')
    .replace(NIQQUD, '')
    .replace(/[̀-ͯ]/g, '') // acentos latinos
    .replace(PUNCT, ' ')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

export function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
    }
    prev = cur;
  }
  return prev[b.length];
}

/** Similaridade 0..1 entre dois textos normalizados. */
export function similarity(a: string, b: string): number {
  const na = normalize(a);
  const nb = normalize(b);
  const max = Math.max(na.length, nb.length);
  if (max === 0) return 1;
  return 1 - levenshtein(na, nb) / max;
}

export type AnswerVerdict = 'correct' | 'typo' | 'wrong';

/** Compara a resposta com as respostas aceitas, tolerando um erro de digitação em palavras longas. */
export function checkAnswer(given: string, accepted: string[]): AnswerVerdict {
  const g = normalize(given);
  if (!g) return 'wrong';
  let best: AnswerVerdict = 'wrong';
  for (const a of accepted) {
    const n = normalize(a);
    if (g === n) return 'correct';
    if (n.length >= 5 && levenshtein(g, n) === 1) best = 'typo';
  }
  return best;
}

export function wordCount(s: string): number {
  return normalize(s).split(' ').filter(Boolean).length;
}

/** Quais grupos de palavras-chave aparecem no texto (substring normalizada). */
export function keywordCoverage(text: string, groups: string[][]): boolean[] {
  const n = ` ${normalize(text)} `;
  return groups.map((alts) => alts.some((k) => n.includes(normalize(k))));
}

export function shuffle<T>(arr: T[], rand: () => number = Math.random): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function sample<T>(arr: T[], n: number, rand: () => number = Math.random): T[] {
  return shuffle(arr, rand).slice(0, n);
}
