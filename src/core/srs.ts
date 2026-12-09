/**
 * Repetição espaçada baseada no algoritmo SM-2 (SuperMemo 2), com quatro botões:
 * Errei (0) · Difícil (1) · Bom (2) · Fácil (3).
 */
import { addDays } from './dates';

export type Grade = 0 | 1 | 2 | 3;

export interface SrsCard {
  id: string;
  /** fator de facilidade (mín. 1.3) */
  ease: number;
  /** intervalo atual em dias */
  interval: number;
  /** revisões corretas consecutivas */
  reps: number;
  lapses: number;
  due: string;
  added: string;
  lastReview?: string;
}

export const GRADE_LABELS: Record<Grade, string> = {
  0: 'Errei',
  1: 'Difícil',
  2: 'Bom',
  3: 'Fácil',
};

export function newCard(id: string, todayIso: string): SrsCard {
  return { id, ease: 2.5, interval: 0, reps: 0, lapses: 0, due: todayIso, added: todayIso };
}

export function review(card: SrsCard, grade: Grade, todayIso: string): SrsCard {
  // mapeia 0..3 para a escala de qualidade 0..5 do SM-2
  const q = [1, 3, 4, 5][grade];
  let { ease, interval, reps, lapses } = card;

  if (grade === 0) {
    reps = 0;
    lapses += 1;
    interval = 1;
  } else {
    reps += 1;
    if (reps === 1) interval = grade === 3 ? 3 : 1;
    else if (reps === 2) interval = grade === 1 ? 3 : 6;
    else {
      const factor = grade === 1 ? 1.2 : grade === 3 ? ease * 1.3 : ease;
      interval = Math.max(interval + 1, Math.round(interval * factor));
    }
  }
  ease = Math.max(1.3, ease + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)));
  interval = Math.min(interval, 365);

  return { ...card, ease: round2(ease), interval, reps, lapses, due: addDays(todayIso, interval), lastReview: todayIso };
}

/** Intervalo (em dias) que cada botão produziria — para mostrar no botão. */
export function previewIntervals(card: SrsCard, todayIso: string): Record<Grade, number> {
  return {
    0: review(card, 0, todayIso).interval,
    1: review(card, 1, todayIso).interval,
    2: review(card, 2, todayIso).interval,
    3: review(card, 3, todayIso).interval,
  };
}

export type CardStage = 'novo' | 'aprendendo' | 'jovem' | 'maduro';

export function cardStage(card: SrsCard): CardStage {
  if (!card.lastReview) return 'novo';
  if (card.reps < 2) return 'aprendendo';
  if (card.interval < 21) return 'jovem';
  return 'maduro';
}

export function isDue(card: SrsCard, todayIso: string): boolean {
  return card.due <= todayIso;
}

function round2(n: number) {
  return Math.round(n * 100) / 100;
}
