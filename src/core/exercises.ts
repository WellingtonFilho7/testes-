/** Converte conteúdo das unidades em sequências de exercícios para as sessões. */
import { findUnit } from './lessons';
import { sample, shuffle } from './text';
import type {
  ExamQuestion,
  GrammarExercise,
  GrammarPoint,
  LanguagePack,
  Lesson,
  MCQuestion,
  PracticalTask,
  PronunciationItem,
  ReadingText,
  Skill,
  VocabItem,
  WritingPrompt,
} from './types';

export interface MCExercise {
  type: 'mc';
  id: string;
  skill: Skill;
  prompt: string;
  promptInTarget?: boolean;
  promptHint?: string;
  options: string[];
  optionsInTarget?: boolean;
  answer: number;
  explanation?: string;
  /** texto a ser falado (áudio) */
  audio?: string;
  /** esconder o enunciado (exercício de escuta) */
  hidePrompt?: boolean;
  passage?: { title: string; text: string; translation?: string };
}

export interface TypeExercise {
  type: 'type';
  id: string;
  skill: Skill;
  prompt: string;
  promptInTarget?: boolean;
  answers: string[];
  hint?: string;
  explanation?: string;
  audio?: string;
  /** resposta deve ser escrita no idioma-alvo (mostra teclado virtual) */
  answerInTarget: boolean;
}

export interface OrderExercise {
  type: 'order';
  id: string;
  skill: Skill;
  words: string[];
  meaning: string;
}

export type Exercise =
  | { type: 'learn'; id: string; items: VocabItem[] }
  | { type: 'grammar-intro'; id: string; point: GrammarPoint }
  | { type: 'read-intro'; id: string; text: ReadingText }
  | MCExercise
  | TypeExercise
  | OrderExercise
  | { type: 'speak'; id: string; skill: 'pronuncia'; item: PronunciationItem }
  | { type: 'write'; id: string; skill: 'escrita'; prompt: WritingPrompt }
  | { type: 'practical'; id: string; skill: Skill; task: PracticalTask };

export const isScored = (e: Exercise) => !['learn', 'grammar-intro', 'read-intro'].includes(e.type);

/** Embaralha as opções mantendo o índice da resposta correta. */
export function shuffleMC<T extends { options: string[]; answer: number }>(q: T, rand: () => number = Math.random): T {
  const idx = shuffle(q.options.map((_, i) => i), rand);
  return { ...q, options: idx.map((i) => q.options[i]), answer: idx.indexOf(q.answer) };
}

export function allVocab(pack: LanguagePack): VocabItem[] {
  return pack.levels.flatMap((l) => l.units.flatMap((u) => u.vocab));
}

export function findVocab(pack: LanguagePack, id: string): VocabItem | undefined {
  for (const l of pack.levels) for (const u of l.units) {
    const v = u.vocab.find((x) => x.id === id);
    if (v) return v;
  }
  return undefined;
}

function distractors(pool: VocabItem[], item: VocabItem, field: 'meaning' | 'term', n = 3): string[] {
  const seen = new Set([item[field]]);
  const out: string[] = [];
  for (const v of shuffle(pool)) {
    if (out.length >= n) break;
    if (seen.has(v[field])) continue;
    seen.add(v[field]);
    out.push(v[field]);
  }
  return out;
}

export function vocabMeaningMC(item: VocabItem, pool: VocabItem[], withAudio = false): MCExercise {
  return shuffleMC({
    type: 'mc',
    id: `vm-${item.id}`,
    skill: 'vocabulario',
    prompt: item.term,
    promptInTarget: true,
    promptHint: item.translit,
    options: [item.meaning, ...distractors(pool, item, 'meaning')],
    answer: 0,
    audio: withAudio ? item.term : undefined,
  });
}

export function vocabTermMC(item: VocabItem, pool: VocabItem[]): MCExercise {
  return shuffleMC({
    type: 'mc',
    id: `vt-${item.id}`,
    skill: 'vocabulario',
    prompt: `Como se diz "${item.meaning}"?`,
    options: [item.term, ...distractors(pool, item, 'term')],
    optionsInTarget: true,
    answer: 0,
  });
}

export function vocabListenMC(item: VocabItem, pool: VocabItem[]): MCExercise {
  return shuffleMC({
    type: 'mc',
    id: `vl-${item.id}`,
    skill: 'audicao',
    prompt: item.term,
    promptInTarget: true,
    hidePrompt: true,
    options: [item.meaning, ...distractors(pool, item, 'meaning')],
    answer: 0,
    audio: item.term,
  });
}

export function vocabType(item: VocabItem): TypeExercise {
  return {
    type: 'type',
    id: `vw-${item.id}`,
    skill: 'escrita',
    prompt: `Escreva no idioma-alvo: "${item.meaning}"`,
    answers: [item.term],
    hint: item.translit,
    answerInTarget: true,
  };
}

function grammarToExercise(g: GrammarExercise): Exercise {
  if (g.kind === 'mc') {
    const { kind: _k, ...q } = g;
    return shuffleMC<MCExercise>({ type: 'mc', skill: 'gramatica', ...q });
  }
  if (g.kind === 'fill')
    return {
      type: 'type',
      id: g.id,
      skill: 'gramatica',
      prompt: g.sentence,
      promptInTarget: true,
      answers: g.answers,
      hint: g.hint,
      explanation: g.explanation,
      answerInTarget: true,
    };
  return { type: 'order', id: g.id, skill: 'gramatica', words: g.words, meaning: g.meaning };
}

function readingMC(r: ReadingText, q: MCQuestion, skill: Skill = 'leitura'): MCExercise {
  return shuffleMC<MCExercise>({ type: 'mc', skill, ...q, passage: { title: r.title, text: r.text, translation: r.translation } });
}

export function examMC(q: ExamQuestion): MCExercise {
  return shuffleMC({
    type: 'mc',
    skill: 'exame',
    ...q,
    passage: q.passage ? { title: 'Texto', text: q.passage } : undefined,
  });
}

/** Exercícios de uma lição da trilha. */
export function buildLessonExercises(pack: LanguagePack, lesson: Lesson): Exercise[] {
  const found = findUnit(pack, lesson.unitId);
  if (!found) return [];
  const { unit, level } = found;
  const levelPool = level.units.flatMap((u) => u.vocab);
  const pool = levelPool.length >= 6 ? levelPool : allVocab(pack);

  switch (lesson.kind) {
    case 'vocab': {
      const items = unit.vocab;
      const out: Exercise[] = [{ type: 'learn', id: 'learn', items }];
      const qs: Exercise[] = [];
      for (const it of items) qs.push(Math.random() < 0.65 ? vocabMeaningMC(it, pool, true) : vocabTermMC(it, pool));
      const short = items.filter((i) => i.term.length <= 8);
      for (const it of sample(short, 3)) qs.push(vocabType(it));
      return [...out, ...shuffle(qs)];
    }
    case 'grammar': {
      const point = unit.grammar.find((g) => g.id === lesson.refId);
      if (!point) return [];
      return [{ type: 'grammar-intro', id: 'intro', point }, ...point.exercises.map(grammarToExercise)];
    }
    case 'listening': {
      const out: Exercise[] = unit.listening.map((it) =>
        shuffleMC({
          type: 'mc' as const,
          id: `lm-${it.id}`,
          skill: 'audicao' as const,
          prompt: it.text,
          promptInTarget: true,
          hidePrompt: true,
          options: [it.meaning, ...sample(unit.listening.filter((x) => x.id !== it.id).map((x) => x.meaning), 2)],
          answer: 0,
          audio: it.text,
        }),
      );
      const dict = [...unit.listening].sort((a, b) => a.text.length - b.text.length).slice(0, 2);
      for (const it of dict)
        out.push({
          type: 'type',
          id: `ld-${it.id}`,
          skill: 'audicao',
          prompt: 'Ditado: escreva o que você ouvir.',
          answers: [it.text],
          hint: it.meaning,
          audio: it.text,
          answerInTarget: true,
        });
      return out;
    }
    case 'pronunciation':
      return unit.pronunciation.map((item) => ({ type: 'speak', id: `sp-${item.id}`, skill: 'pronuncia', item }));
    case 'reading': {
      const r = unit.reading.find((x) => x.id === lesson.refId);
      if (!r) return [];
      return [{ type: 'read-intro', id: 'read', text: r }, ...r.questions.map((q) => readingMC(r, q))];
    }
    case 'writing': {
      const w = unit.writing.find((x) => x.id === lesson.refId);
      return w ? [{ type: 'write', id: w.id, skill: 'escrita', prompt: w }] : [];
    }
    case 'practical': {
      const t = unit.practical.find((x) => x.id === lesson.refId);
      return t ? [{ type: 'practical', id: t.id, skill: t.skill, task: t }] : [];
    }
    case 'exam':
      return unit.exam.map(examMC);
  }
}

/** Ids de flashcards gerados ao concluir uma lição. */
export function cardsForLesson(pack: LanguagePack, lesson: Lesson): string[] {
  if (lesson.kind !== 'vocab') return [];
  return findUnit(pack, lesson.unitId)?.unit.vocab.map((v) => v.id) ?? [];
}

/* ------------------------------------------------------------------ */
/* Treino livre e simulados                                            */
/* ------------------------------------------------------------------ */

function levelsUpTo(pack: LanguagePack, levelId: string, fromLevelId?: string) {
  const end = pack.levels.findIndex((l) => l.id === levelId);
  const start = fromLevelId ? pack.levels.findIndex((l) => l.id === fromLevelId) : 0;
  return pack.levels.slice(Math.max(0, start), end + 1);
}

export function practiceVocab(pack: LanguagePack, knownIds: string[], n = 12): Exercise[] {
  const all = allVocab(pack);
  const known = knownIds.map((id) => all.find((v) => v.id === id)).filter((v): v is VocabItem => !!v);
  const base = known.length >= 4 ? known : all.slice(0, 20);
  return sample(base, n).map((it, i) => (i % 3 === 0 ? vocabTermMC(it, all) : i % 3 === 1 ? vocabMeaningMC(it, all, true) : vocabListenMC(it, all)));
}

export function practiceGrammar(pack: LanguagePack, levelId: string, n = 10): Exercise[] {
  const ex = levelsUpTo(pack, levelId).flatMap((l) => l.units.flatMap((u) => u.grammar.flatMap((g) => g.exercises)));
  return sample(ex, n).map(grammarToExercise);
}

export function practiceListening(pack: LanguagePack, levelId: string, n = 8): Exercise[] {
  const items = levelsUpTo(pack, levelId).flatMap((l) => l.units.flatMap((u) => u.listening));
  return sample(items, n).map((it, i) =>
    i % 2 === 0
      ? shuffleMC({
          type: 'mc' as const,
          id: `pl-${it.id}`,
          skill: 'audicao' as const,
          prompt: it.text,
          promptInTarget: true,
          hidePrompt: true,
          options: [it.meaning, ...sample(items.filter((x) => x.id !== it.id).map((x) => x.meaning), 3)],
          answer: 0,
          audio: it.text,
        })
      : {
          type: 'type' as const,
          id: `pd-${it.id}`,
          skill: 'audicao' as const,
          prompt: 'Ditado: escreva o que você ouvir.',
          answers: [it.text],
          hint: it.meaning,
          audio: it.text,
          answerInTarget: true,
        },
  );
}

export function practicePronunciation(pack: LanguagePack, levelId: string, n = 6): Exercise[] {
  const items = levelsUpTo(pack, levelId).flatMap((l) => l.units.flatMap((u) => [...u.pronunciation, ...u.listening]));
  return sample(items, n).map((item) => ({ type: 'speak' as const, id: `pp-${item.id}`, skill: 'pronuncia' as const, item }));
}

export function practiceReading(pack: LanguagePack, levelId: string): Exercise[] {
  const texts = levelsUpTo(pack, levelId).flatMap((l) => l.units.flatMap((u) => u.reading));
  const r = sample(texts, 1)[0];
  if (!r) return [];
  return [{ type: 'read-intro', id: 'read', text: r }, ...r.questions.map((q) => readingMC(r, q))];
}

/** Simulado no formato do exame: completar, reformular e leitura dos níveis do intervalo. */
export function examSimulation(pack: LanguagePack, fromLevel: string, toLevel: string, n = 20): MCExercise[] {
  const levels = levelsUpTo(pack, toLevel, fromLevel);
  const exam = levels.flatMap((l) => l.units.flatMap((u) => u.exam)).map(examMC);
  const reading = levels.flatMap((l) => l.units.flatMap((u) => u.reading.flatMap((r) => r.questions.map((q) => readingMC(r, q, 'exame')))));
  const pickReading = sample(reading, Math.min(reading.length, Math.round(n * 0.35)));
  const pickExam = sample(exam, Math.min(exam.length, n - pickReading.length));
  // agrupa por tipo, como no exame: completar/reformular primeiro, leitura por último
  return [...pickExam, ...pickReading];
}

/** Teste de nivelamento: algumas questões de cada nível, em ordem crescente. */
export function placementTest(pack: LanguagePack, perLevel = 3): { levelId: string; exercise: MCExercise }[] {
  return pack.levels.flatMap((l) => {
    const qs = l.units.flatMap((u) => u.exam);
    return sample(qs, perLevel).map((q) => ({ levelId: l.id, exercise: examMC(q) }));
  });
}

/** Determina o nível sugerido: primeiro nível com menos de 2/3 de acertos. */
export function placementResult(pack: LanguagePack, results: Record<string, { correct: number; total: number }>): string {
  for (const l of pack.levels) {
    const r = results[l.id];
    if (!r || r.total === 0) return l.id;
    if (r.correct / r.total < 2 / 3 - 1e-9) return l.id;
  }
  return pack.levels[pack.levels.length - 1].id;
}
