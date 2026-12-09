/** Gera a trilha de lições (ordem recomendada) a partir do conteúdo das unidades. */
import type { LanguagePack, Lesson, Level, Unit } from './types';

const cache = new WeakMap<LanguagePack, Lesson[]>();

export function buildLessons(pack: LanguagePack): Lesson[] {
  const hit = cache.get(pack);
  if (hit) return hit;
  const out: Lesson[] = [];
  let order = 0;
  const push = (l: Omit<Lesson, 'order'>) => out.push({ ...l, order: order++ });

  for (const level of pack.levels) {
    for (const unit of level.units) {
      const base = { levelId: level.id, unitId: unit.id };
      if (unit.vocab.length)
        push({ ...base, id: `${unit.id}:vocab`, kind: 'vocab', skill: 'vocabulario', title: `Vocabulário: ${unit.title}`, minutes: 10 });
      for (const g of unit.grammar)
        push({ ...base, id: `${unit.id}:grammar:${g.id}`, kind: 'grammar', skill: 'gramatica', refId: g.id, title: g.title, minutes: 12 });
      if (unit.listening.length)
        push({ ...base, id: `${unit.id}:listening`, kind: 'listening', skill: 'audicao', title: `Escuta: ${unit.title}`, minutes: 8 });
      if (unit.pronunciation.length)
        push({ ...base, id: `${unit.id}:pronunciation`, kind: 'pronunciation', skill: 'pronuncia', title: `Pronúncia: ${unit.title}`, minutes: 8 });
      for (const r of unit.reading)
        push({ ...base, id: `${unit.id}:reading:${r.id}`, kind: 'reading', skill: 'leitura', refId: r.id, title: `Leitura: ${r.title}`, minutes: 12 });
      for (const w of unit.writing)
        push({ ...base, id: `${unit.id}:writing:${w.id}`, kind: 'writing', skill: 'escrita', refId: w.id, title: `Escrita: ${w.title}`, minutes: 15 });
      for (const p of unit.practical)
        push({ ...base, id: `${unit.id}:practical:${p.id}`, kind: 'practical', skill: 'pratica', refId: p.id, title: p.title, minutes: p.minutes });
      if (unit.exam.length)
        push({ ...base, id: `${unit.id}:exam`, kind: 'exam', skill: 'exame', title: `Checkpoint (estilo exame): ${unit.title}`, minutes: 10 });
    }
  }
  cache.set(pack, out);
  return out;
}

export function findLesson(pack: LanguagePack, id: string): Lesson | undefined {
  return buildLessons(pack).find((l) => l.id === id);
}

export function findUnit(pack: LanguagePack, unitId: string): { level: Level; unit: Unit } | undefined {
  for (const level of pack.levels) {
    const unit = level.units.find((u) => u.id === unitId);
    if (unit) return { level, unit };
  }
  return undefined;
}

export function levelIndex(pack: LanguagePack, levelId: string): number {
  return pack.levels.findIndex((l) => l.id === levelId);
}

/** Lições entre o nível inicial e o nível-alvo (inclusive). */
export function lessonsInRange(pack: LanguagePack, fromLevel: string, toLevel: string): Lesson[] {
  const a = levelIndex(pack, fromLevel);
  const b = levelIndex(pack, toLevel);
  const ids = new Set(pack.levels.slice(Math.min(a, b), Math.max(a, b) + 1).map((l) => l.id));
  return buildLessons(pack).filter((l) => ids.has(l.levelId));
}
