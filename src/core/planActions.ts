import { today } from './dates';
import { buildLessons, lessonsInRange } from './lessons';
import { generatePlan } from './planner';
import { isDue } from './srs';
import { getState, updatePack, type PackState } from './store';
import type { LanguagePack, Lesson } from './types';

/** Recalcula o plano a partir de hoje com as lições ainda pendentes. */
export function replan(pack: LanguagePack) {
  const ps = getState().packs[pack.id];
  if (!ps?.profile) return;
  const pr = ps.profile;
  const plan = generatePlan({
    lessons: lessonsInRange(pack, pr.startLevel, pr.targetLevel),
    completed: new Set(Object.keys(ps.lessons)),
    dailyMinutes: pr.dailyMinutes,
    studyDays: pr.studyDays,
    examDate: pr.examDate && pr.examDate > today() ? pr.examDate : undefined,
  });
  updatePack(pack.id, (p) => ({ ...p, plan }));
}

/** Próxima lição recomendada (primeira pendente na trilha do usuário). */
export function nextLesson(pack: LanguagePack, ps: PackState): Lesson | undefined {
  const pr = ps.profile;
  const list = pr ? lessonsInRange(pack, pr.startLevel, pr.targetLevel) : buildLessons(pack);
  return list.find((l) => !ps.lessons[l.id]);
}

export function dueCards(ps: PackState, date = today()) {
  const cards = Object.values(ps.cards);
  const due = cards.filter((c) => c.lastReview && isDue(c, date));
  const fresh = cards.filter((c) => !c.lastReview);
  const newToday = ps.newCardsLog[date] ?? 0;
  const newLimit = Math.max(0, (ps.profile?.newCardsPerDay ?? 10) - newToday);
  return { due, fresh: fresh.slice(0, newLimit), totalFresh: fresh.length };
}
