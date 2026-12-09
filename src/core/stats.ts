/** Métricas derivadas do histórico para o painel e a página de progresso. */
import { addDays, today } from './dates';
import { buildLessons } from './lessons';
import { cardStage, type CardStage } from './srs';
import type { PackState } from './store';
import { SKILLS, type LanguagePack, type Skill } from './types';

export function streak(p: PackState, todayIso = today()): number {
  let n = 0;
  let d = todayIso;
  // hoje ainda pode estar em andamento: se não estudou hoje, conta a partir de ontem
  if (!(p.log[d]?.xp > 0)) d = addDays(d, -1);
  while (p.log[d]?.xp > 0) {
    n++;
    d = addDays(d, -1);
  }
  return n;
}

export function bestStreak(p: PackState): number {
  const dates = Object.keys(p.log).filter((d) => p.log[d].xp > 0).sort();
  let best = 0;
  let cur = 0;
  let prev = '';
  for (const d of dates) {
    cur = prev && addDays(prev, 1) === d ? cur + 1 : 1;
    best = Math.max(best, cur);
    prev = d;
  }
  return best;
}

export function totalXp(p: PackState): number {
  return Object.values(p.log).reduce((s, d) => s + d.xp, 0);
}

export function skillAccuracy(p: PackState, sinceDays = 3650): Record<Skill, { correct: number; total: number; minutes: number }> {
  const since = addDays(today(), -sinceDays);
  const out = Object.fromEntries(SKILLS.map((s) => [s, { correct: 0, total: 0, minutes: 0 }])) as Record<
    Skill,
    { correct: number; total: number; minutes: number }
  >;
  for (const [date, d] of Object.entries(p.log)) {
    if (date < since) continue;
    for (const [s, t] of Object.entries(d.bySkill)) {
      const o = out[s as Skill];
      if (!o || !t) continue;
      o.correct += t.correct;
      o.total += t.total;
      o.minutes += t.minutes;
    }
  }
  return out;
}

export function cardStages(p: PackState): Record<CardStage, number> {
  const out: Record<CardStage, number> = { novo: 0, aprendendo: 0, jovem: 0, maduro: 0 };
  for (const c of Object.values(p.cards)) out[cardStage(c)]++;
  return out;
}

export function levelProgress(pack: LanguagePack, p: PackState) {
  const lessons = buildLessons(pack);
  return pack.levels.map((lv) => {
    const ls = lessons.filter((l) => l.levelId === lv.id);
    const done = ls.filter((l) => p.lessons[l.id]).length;
    const scores = ls.map((l) => p.lessons[l.id]?.bestScore).filter((x): x is number => x !== undefined);
    return {
      level: lv,
      done,
      total: ls.length,
      avgScore: scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : 0,
    };
  });
}

/** Estimativa simples de prontidão para o nível-alvo: conclusão × desempenho. */
export function readiness(pack: LanguagePack, p: PackState): number {
  if (!p.profile) return 0;
  const prog = levelProgress(pack, p);
  const a = pack.levels.findIndex((l) => l.id === p.profile!.startLevel);
  const b = pack.levels.findIndex((l) => l.id === p.profile!.targetLevel);
  const slice = prog.slice(Math.min(a, b), Math.max(a, b) + 1);
  const total = slice.reduce((s, x) => s + x.total, 0);
  const done = slice.reduce((s, x) => s + x.done, 0);
  const avg = slice.filter((x) => x.done).reduce((s, x) => s + x.avgScore * x.done, 0) / Math.max(1, done);
  const lastExam = p.exams[p.exams.length - 1];
  const examFactor = lastExam ? lastExam.score / lastExam.total : avg;
  return total ? (done / total) * (0.5 * avg + 0.5 * examFactor) : 0;
}

export function dailyMinutesSeries(p: PackState, days: number, end = today()) {
  const out: { date: string; xp: number; minutes: number }[] = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = addDays(end, -i);
    out.push({ date: d, xp: p.log[d]?.xp ?? 0, minutes: Math.round(p.log[d]?.minutes ?? 0) });
  }
  return out;
}
