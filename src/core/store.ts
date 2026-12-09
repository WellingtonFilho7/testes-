/** Estado do app persistido em localStorage, com um pequeno store reativo. */
import { useSyncExternalStore } from 'react';
import { today } from './dates';
import type { Plan } from './planner';
import { newCard, review, type Grade, type SrsCard } from './srs';
import type { Skill } from './types';

export interface Profile {
  name: string;
  startLevel: string;
  targetLevel: string;
  examDate?: string;
  dailyMinutes: number;
  studyDays: number[];
  dailyXpGoal: number;
  newCardsPerDay: number;
  createdAt: string;
}

export interface LessonResult {
  completedAt: string;
  score: number; // 0..1
  bestScore: number;
  attempts: number;
}

export interface SkillTally {
  correct: number;
  total: number;
  minutes: number;
}

export interface DayLog {
  xp: number;
  minutes: number;
  reviews: number;
  lessons: number;
  bySkill: Partial<Record<Skill, SkillTally>>;
}

export interface ExamAttempt {
  date: string;
  score: number;
  total: number;
  minutes: number;
}

export interface PackState {
  profile: Profile | null;
  lessons: Record<string, LessonResult>;
  cards: Record<string, SrsCard>;
  log: Record<string, DayLog>;
  plan: Plan | null;
  exams: ExamAttempt[];
  /** dia em que cada card novo foi introduzido (limite diário) */
  newCardsLog: Record<string, number>;
}

export interface Reminders {
  enabled: boolean;
  times: string[]; // "HH:MM"
  days: number[];
  lastFired?: string; // "YYYY-MM-DD HH:MM"
}

export interface Settings {
  showTranslit: boolean;
  showTranslation: boolean;
  autoplayAudio: boolean;
  speechRate: number;
  theme: 'system' | 'light' | 'dark';
  reverseCards: boolean;
}

export interface AppState {
  version: 1;
  activePack: string | null;
  packs: Record<string, PackState>;
  reminders: Reminders;
  settings: Settings;
}

const KEY = 'trilha-idiomas:v1';

export const emptyPackState = (): PackState => ({
  profile: null,
  lessons: {},
  cards: {},
  log: {},
  plan: null,
  exams: [],
  newCardsLog: {},
});

export const defaultState = (): AppState => ({
  version: 1,
  activePack: null,
  packs: {},
  reminders: { enabled: false, times: ['19:00'], days: [0, 1, 2, 3, 4, 5, 6] },
  settings: {
    showTranslit: true,
    showTranslation: true,
    autoplayAudio: true,
    speechRate: 0.9,
    theme: 'system',
    reverseCards: false,
  },
});

function load(): AppState {
  try {
    const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(KEY) : null;
    if (!raw) return defaultState();
    return migrate(JSON.parse(raw));
  } catch {
    return defaultState();
  }
}

export function migrate(data: unknown): AppState {
  const base = defaultState();
  if (!data || typeof data !== 'object') return base;
  const d = data as Partial<AppState>;
  const packs: Record<string, PackState> = {};
  for (const [k, v] of Object.entries(d.packs ?? {})) packs[k] = { ...emptyPackState(), ...v };
  return {
    ...base,
    ...d,
    version: 1,
    packs,
    reminders: { ...base.reminders, ...d.reminders },
    settings: { ...base.settings, ...d.settings },
  };
}

let state: AppState = load();
const listeners = new Set<() => void>();

function emit() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* armazenamento indisponível */
  }
  listeners.forEach((l) => l());
}

export function getState(): AppState {
  return state;
}

export function setState(updater: (s: AppState) => AppState) {
  state = updater(state);
  emit();
}

export function replaceState(next: AppState) {
  state = migrate(next);
  emit();
}

export function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export function useAppState(): AppState {
  return useSyncExternalStore(subscribe, getState, getState);
}

/* ------------------------------------------------------------------ */
/* Ações                                                               */
/* ------------------------------------------------------------------ */

export function updatePack(packId: string, fn: (p: PackState) => PackState) {
  setState((s) => ({ ...s, packs: { ...s.packs, [packId]: fn(s.packs[packId] ?? emptyPackState()) } }));
}

export function setActivePack(packId: string | null) {
  setState((s) => ({ ...s, activePack: packId }));
}

export function updateSettings(patch: Partial<Settings>) {
  setState((s) => ({ ...s, settings: { ...s.settings, ...patch } }));
}

export function updateReminders(patch: Partial<Reminders>) {
  setState((s) => ({ ...s, reminders: { ...s.reminders, ...patch } }));
}

function withLog(p: PackState, date: string, fn: (d: DayLog) => DayLog): PackState {
  const cur = p.log[date] ?? { xp: 0, minutes: 0, reviews: 0, lessons: 0, bySkill: {} };
  return { ...p, log: { ...p.log, [date]: fn(cur) } };
}

function addSkill(d: DayLog, skill: Skill, correct: number, total: number, minutes: number): DayLog {
  const t = d.bySkill[skill] ?? { correct: 0, total: 0, minutes: 0 };
  return {
    ...d,
    bySkill: { ...d.bySkill, [skill]: { correct: t.correct + correct, total: t.total + total, minutes: t.minutes + minutes } },
  };
}

export function xpForLesson(score: number, minutes: number, firstTime: boolean): number {
  const base = Math.round(minutes * 2 * (0.4 + 0.6 * score));
  return firstTime ? base : Math.round(base / 2);
}

export interface ActivityRecord {
  skill: Skill;
  correct: number;
  total: number;
  minutes: number;
  xp: number;
  /** acertos por habilidade (quando a sessão mistura habilidades) */
  breakdown?: Partial<Record<Skill, { correct: number; total: number }>>;
}

function addBreakdown(d: DayLog, a: Omit<ActivityRecord, 'xp'>): DayLog {
  const entries = Object.entries(a.breakdown ?? {}) as [Skill, { correct: number; total: number }][];
  if (!entries.length) return addSkill(d, a.skill, a.correct, a.total, a.minutes);
  const total = entries.reduce((s, [, t]) => s + t.total, 0) || 1;
  return entries.reduce((acc, [sk, t]) => addSkill(acc, sk, t.correct, t.total, (a.minutes * t.total) / total), d);
}

/** Registra resultado de uma atividade avulsa (treino, simulado, prática). */
export function recordActivity(packId: string, a: ActivityRecord) {
  const date = today();
  updatePack(packId, (p) =>
    withLog(p, date, (d) => addBreakdown({ ...d, xp: d.xp + a.xp, minutes: d.minutes + a.minutes }, a)),
  );
}

/** Conclui uma lição: guarda resultado, soma XP e adiciona flashcards. Retorna o XP ganho. */
export function completeLesson(
  packId: string,
  lessonId: string,
  a: Omit<ActivityRecord, 'xp'> & { score: number; cardIds?: string[]; lessonMinutes: number },
): number {
  const date = today();
  let gained = 0;
  updatePack(packId, (p) => {
    const prev = p.lessons[lessonId];
    gained = xpForLesson(a.score, a.lessonMinutes, !prev);
    const lessons = {
      ...p.lessons,
      [lessonId]: {
        completedAt: prev?.completedAt ?? date,
        score: a.score,
        bestScore: Math.max(prev?.bestScore ?? 0, a.score),
        attempts: (prev?.attempts ?? 0) + 1,
      },
    };
    const cards = { ...p.cards };
    for (const id of a.cardIds ?? []) if (!cards[id]) cards[id] = newCard(id, date);
    let next: PackState = { ...p, lessons, cards };
    next = withLog(next, date, (d) =>
      addBreakdown({ ...d, xp: d.xp + gained, minutes: d.minutes + a.minutes, lessons: d.lessons + (prev ? 0 : 1) }, a),
    );
    return next;
  });
  return gained;
}

export function addCards(packId: string, ids: string[]) {
  const date = today();
  updatePack(packId, (p) => {
    const cards = { ...p.cards };
    for (const id of ids) if (!cards[id]) cards[id] = newCard(id, date);
    return { ...p, cards };
  });
}

export function reviewCard(packId: string, cardId: string, grade: Grade, seconds: number) {
  const date = today();
  updatePack(packId, (p) => {
    const card = p.cards[cardId];
    if (!card) return p;
    const isNew = !card.lastReview;
    const next: PackState = {
      ...p,
      cards: { ...p.cards, [cardId]: review(card, grade, date) },
      newCardsLog: isNew ? { ...p.newCardsLog, [date]: (p.newCardsLog[date] ?? 0) + 1 } : p.newCardsLog,
    };
    return withLog(next, date, (d) =>
      addSkill(
        { ...d, xp: d.xp + (grade === 0 ? 1 : 2), reviews: d.reviews + 1, minutes: d.minutes + seconds / 60 },
        'vocabulario',
        grade === 0 ? 0 : 1,
        1,
        seconds / 60,
      ),
    );
  });
}

export function saveExamAttempt(packId: string, attempt: ExamAttempt) {
  updatePack(packId, (p) => ({ ...p, exams: [...p.exams, attempt] }));
}
