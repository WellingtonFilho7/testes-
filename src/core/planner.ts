/**
 * Planejador de estudos: distribui as lições pendentes entre os dias de estudo
 * disponíveis até a data do exame, reservando tempo para revisões (flashcards)
 * e uma semana final de simulados. Também calcula o atraso ("colocar em dia").
 */
import { addDays, diffDays, today as todayFn, weekday } from './dates';
import type { Lesson } from './types';

export interface PlanInput {
  lessons: Lesson[]; // ordem recomendada, todas no intervalo de níveis
  completed: Set<string>;
  dailyMinutes: number;
  studyDays: number[]; // 0 = domingo
  examDate?: string;
  startDate?: string;
  /** dias finais reservados a simulados e revisão (padrão 7) */
  reviewDays?: number;
}

export interface PlanDay {
  date: string;
  lessonIds: string[];
  /** dia de simulado/revisão geral */
  review?: boolean;
}

export type Feasibility = 'tranquilo' | 'ok' | 'apertado' | 'inviavel' | 'sem-prazo';

export interface Plan {
  generatedAt: string;
  days: PlanDay[];
  feasibility: Feasibility;
  /** minutos por dia de estudo necessários para cumprir o prazo */
  requiredMinutes: number;
  studyDayCount: number;
  endDate: string;
  pendingLessons: number;
}

/** Fração do tempo diário dedicada a lições novas (o resto vai para revisões). */
export const LESSON_SHARE = 0.75;

export function generatePlan(input: PlanInput): Plan {
  const start = input.startDate ?? todayFn();
  const studyDays = input.studyDays.length ? input.studyDays : [1, 2, 3, 4, 5];
  const pending = input.lessons.filter((l) => !input.completed.has(l.id));
  const budget = Math.max(5, input.dailyMinutes * LESSON_SHARE);
  const totalMinutes = pending.reduce((s, l) => s + l.minutes, 0);

  const isStudyDay = (d: string) => studyDays.includes(weekday(d));
  const days: PlanDay[] = [];

  if (input.examDate && input.examDate > start) {
    const reviewDays = Math.min(input.reviewDays ?? 7, Math.max(0, Math.floor(diffDays(start, input.examDate) / 4)));
    const lessonEnd = addDays(input.examDate, -reviewDays - 1);
    const lessonDates: string[] = [];
    for (let d = start; d <= lessonEnd; d = addDays(d, 1)) if (isStudyDay(d)) lessonDates.push(d);
    if (!lessonDates.length) lessonDates.push(start);

    const requiredMinutes = Math.ceil(totalMinutes / lessonDates.length / LESSON_SHARE);
    // distribui por minutos, de forma uniforme, respeitando a ordem
    const perDay = totalMinutes / lessonDates.length;
    let acc = 0;
    let di = 0;
    let current: PlanDay = { date: lessonDates[0], lessonIds: [] };
    for (const l of pending) {
      while (di < lessonDates.length - 1 && acc >= perDay * (di + 1) - 0.01) {
        days.push(current);
        di++;
        current = { date: lessonDates[di], lessonIds: [] };
      }
      current.lessonIds.push(l.id);
      acc += l.minutes;
    }
    days.push(current);
    for (let d = addDays(lessonEnd, 1); d < input.examDate; d = addDays(d, 1))
      if (isStudyDay(d)) days.push({ date: d, lessonIds: [], review: true });

    const ratio = requiredMinutes / input.dailyMinutes;
    const feasibility: Feasibility = ratio <= 0.6 ? 'tranquilo' : ratio <= 1 ? 'ok' : ratio <= 1.5 ? 'apertado' : 'inviavel';
    return {
      generatedAt: start,
      days: days.filter((d) => d.lessonIds.length || d.review),
      feasibility,
      requiredMinutes,
      studyDayCount: lessonDates.length,
      endDate: input.examDate,
      pendingLessons: pending.length,
    };
  }

  // Sem data de exame: ritmo definido pelo tempo diário.
  let d = start;
  let current: PlanDay | null = null;
  let used = 0;
  for (const l of pending) {
    if (!current || (used + l.minutes > budget && current.lessonIds.length)) {
      if (current) {
        days.push(current);
        d = addDays(current.date, 1);
      }
      while (!isStudyDay(d)) d = addDays(d, 1);
      current = { date: d, lessonIds: [] };
      used = 0;
    }
    current.lessonIds.push(l.id);
    used += l.minutes;
  }
  if (current) days.push(current);
  return {
    generatedAt: start,
    days,
    feasibility: 'sem-prazo',
    requiredMinutes: Math.round(budget / LESSON_SHARE),
    studyDayCount: days.length,
    endDate: days.length ? days[days.length - 1].date : start,
    pendingLessons: pending.length,
  };
}

/** Lições planejadas para dias anteriores a hoje e ainda não concluídas. */
export function overdueLessons(plan: Plan | null, completed: Set<string>, todayIso: string): string[] {
  if (!plan) return [];
  return plan.days.filter((d) => d.date < todayIso).flatMap((d) => d.lessonIds.filter((id) => !completed.has(id)));
}

export function planForDate(plan: Plan | null, date: string): PlanDay | undefined {
  return plan?.days.find((d) => d.date === date);
}

/** Próximo dia de estudo com lições a partir de uma data. */
export function nextPlannedDay(plan: Plan | null, fromDate: string): PlanDay | undefined {
  return plan?.days.find((d) => d.date >= fromDate && (d.lessonIds.length || d.review));
}

export const FEASIBILITY_TEXT: Record<Feasibility, string> = {
  tranquilo: 'Ritmo tranquilo: sobra tempo para revisões extras.',
  ok: 'Ritmo adequado ao tempo que você tem por dia.',
  apertado: 'Ritmo apertado: considere aumentar o tempo diário ou adicionar dias de estudo.',
  inviavel: 'Prazo muito curto para todo o conteúdo: aumente o tempo diário, adicione dias, ajuste o nível-alvo ou a data.',
  'sem-prazo': 'Sem data de exame: o ritmo segue o seu tempo diário.',
};
