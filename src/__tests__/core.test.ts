import { describe, expect, it } from 'vitest';
import { addDays, weekday } from '../core/dates';
import { buildLessonExercises, examSimulation, placementResult, shuffleMC } from '../core/exercises';
import { buildLessons, lessonsInRange } from '../core/lessons';
import { generatePlan, overdueLessons } from '../core/planner';
import { buildICS } from '../core/reminders';
import { newCard, review } from '../core/srs';
import { checkAnswer, keywordCoverage, normalize, similarity } from '../core/text';
import { PACKS } from '../packs';
import { hebrewYael } from '../packs/hebrew-yael';

describe('repetição espaçada (SM-2)', () => {
  it('aumenta o intervalo com acertos e reinicia com erro', () => {
    let c = newCard('x', '2026-01-01');
    c = review(c, 2, '2026-01-01');
    expect(c.interval).toBe(1);
    c = review(c, 2, c.due);
    expect(c.interval).toBe(6);
    c = review(c, 2, c.due);
    expect(c.interval).toBeGreaterThan(6);
    const lapsed = review(c, 0, c.due);
    expect(lapsed.interval).toBe(1);
    expect(lapsed.reps).toBe(0);
    expect(lapsed.lapses).toBe(1);
    expect(lapsed.ease).toBeLessThan(c.ease);
  });
  it('nunca deixa a facilidade abaixo de 1.3', () => {
    let c = newCard('x', '2026-01-01');
    for (let i = 0; i < 20; i++) c = review(c, 0, '2026-01-01');
    expect(c.ease).toBeGreaterThanOrEqual(1.3);
  });
  it('"Fácil" agenda mais longe que "Bom"', () => {
    const c = review(review(newCard('x', '2026-01-01'), 2, '2026-01-01'), 2, '2026-01-02');
    expect(review(c, 3, '2026-01-08').interval).toBeGreaterThan(review(c, 2, '2026-01-08').interval);
  });
});

describe('comparação de respostas', () => {
  it('ignora niqqud, pontuação e maiúsculas', () => {
    expect(normalize('שָׁלוֹם!')).toBe('שלום');
    expect(checkAnswer('  שלום ', ['שָׁלוֹם'])).toBe('correct');
    expect(checkAnswer('Está', ['está'])).toBe('correct');
  });
  it('tolera um erro de digitação em palavras longas', () => {
    expect(checkAnswer('משפחא', ['משפחה'])).toBe('typo');
    expect(checkAnswer('כן', ['לא'])).toBe('wrong');
  });
  it('calcula similaridade e cobertura de palavras-chave', () => {
    expect(similarity('תודה רבה', 'תודה רבה')).toBe(1);
    expect(similarity('תודה', 'שלום')).toBeLessThan(0.5);
    expect(keywordCoverage('שמי אנה ואני גרה בחיפה', [['שמי'], ['גר', 'גרה'], ['עובד']])).toEqual([true, true, false]);
  });
});

describe('planejador', () => {
  const lessons = lessonsInRange(hebrewYael, 'aleph', 'bet');
  it('distribui todas as lições pendentes, em ordem, só em dias de estudo', () => {
    const plan = generatePlan({ lessons, completed: new Set(), dailyMinutes: 30, studyDays: [1, 3, 5], startDate: '2026-03-02' });
    const ids = plan.days.flatMap((d) => d.lessonIds);
    expect(ids).toEqual(lessons.map((l) => l.id));
    for (const d of plan.days) expect([1, 3, 5]).toContain(weekday(d.date));
    expect(plan.feasibility).toBe('sem-prazo');
  });
  it('com data de prova, termina antes e reserva dias de simulado', () => {
    const exam = '2026-06-01';
    const plan = generatePlan({ lessons, completed: new Set(), dailyMinutes: 30, studyDays: [0, 1, 2, 3, 4, 5, 6], startDate: '2026-03-01', examDate: exam });
    const lessonDays = plan.days.filter((d) => !d.review);
    expect(lessonDays.flatMap((d) => d.lessonIds)).toHaveLength(lessons.length);
    expect(lessonDays[lessonDays.length - 1].date < addDays(exam, -7)).toBe(true);
    expect(plan.days.some((d) => d.review)).toBe(true);
    expect(['tranquilo', 'ok']).toContain(plan.feasibility);
  });
  it('sinaliza prazo inviável', () => {
    const all = buildLessons(hebrewYael);
    const plan = generatePlan({ lessons: all, completed: new Set(), dailyMinutes: 10, studyDays: [6], startDate: '2026-03-01', examDate: '2026-03-20' });
    expect(plan.feasibility).toBe('inviavel');
  });
  it('ignora lições concluídas e detecta atraso', () => {
    const done = new Set([lessons[0].id]);
    const plan = generatePlan({ lessons, completed: new Set(), dailyMinutes: 30, studyDays: [0, 1, 2, 3, 4, 5, 6], startDate: '2026-03-01' });
    const late = overdueLessons(plan, done, '2026-03-04');
    expect(late).not.toContain(lessons[0].id);
    expect(late.length).toBeGreaterThan(0);
    const replanned = generatePlan({ lessons, completed: done, dailyMinutes: 30, studyDays: [0, 1, 2, 3, 4, 5, 6], startDate: '2026-03-04' });
    expect(replanned.days[0].date).toBe('2026-03-04');
    expect(replanned.days.flatMap((d) => d.lessonIds)).not.toContain(lessons[0].id);
  });
});

describe('exercícios', () => {
  it('shuffleMC preserva a resposta correta', () => {
    for (let i = 0; i < 20; i++) {
      const q = shuffleMC({ options: ['a', 'b', 'c', 'd'], answer: 0 });
      expect(q.options[q.answer]).toBe('a');
    }
  });
  it('gera exercícios para todas as lições de todos os pacotes', () => {
    for (const pack of PACKS)
      for (const l of buildLessons(pack)) {
        const ex = buildLessonExercises(pack, l);
        expect(ex.length, l.id).toBeGreaterThan(0);
        for (const e of ex) if (e.type === 'mc') expect(e.options[e.answer], `${l.id} ${e.id}`).toBeDefined();
      }
  });
  it('simulado usa questões do intervalo de níveis', () => {
    const sim = examSimulation(hebrewYael, 'gimel', 'vav', 20);
    expect(sim.length).toBeGreaterThan(10);
    expect(sim.every((e) => e.skill === 'exame')).toBe(true);
  });
  it('nivelamento sugere o primeiro nível com desempenho baixo', () => {
    const r = { aleph: { correct: 3, total: 3 }, bet: { correct: 2, total: 3 }, gimel: { correct: 1, total: 3 } };
    expect(placementResult(hebrewYael, r)).toBe('gimel');
  });
});

describe('integridade do conteúdo', () => {
  for (const pack of PACKS) {
    it(`${pack.id}: ids únicos, respostas válidas e opções distintas`, () => {
      const ids = new Set<string>();
      const add = (id: string) => {
        expect(ids.has(id), `id duplicado: ${id}`).toBe(false);
        ids.add(id);
      };
      for (const lv of pack.levels) {
        add(lv.id);
        for (const u of lv.units) {
          add(u.id);
          u.vocab.forEach((v) => add(v.id));
          u.listening.forEach((v) => add(v.id));
          u.pronunciation.forEach((v) => add(v.id));
          const mcs = [...u.exam, ...u.reading.flatMap((r) => r.questions), ...u.grammar.flatMap((g) => g.exercises.filter((e) => e.kind === 'mc'))] as { id: string; options: string[]; answer: number }[];
          for (const q of mcs) {
            add(q.id);
            expect(q.options.length, q.id).toBeGreaterThanOrEqual(2);
            expect(q.options[q.answer], q.id).toBeDefined();
            expect(new Set(q.options).size, `opções repetidas em ${q.id}`).toBe(q.options.length);
          }
          for (const g of u.grammar)
            for (const e of g.exercises) {
              if (e.kind === 'fill') {
                add(e.id);
                expect(e.sentence).toContain('___');
                expect(e.answers.length).toBeGreaterThan(0);
              }
              if (e.kind === 'order') add(e.id);
            }
        }
      }
    });
  }
});

describe('lembretes', () => {
  it('gera ICS com recorrência semanal e alarme', () => {
    const ics = buildICS({ title: 'Estudar', description: 'meta, 30 min', times: ['19:00'], days: [1, 3], minutes: 30, startDate: '2026-03-02', until: '2026-06-01' });
    expect(ics).toContain('RRULE:FREQ=WEEKLY;BYDAY=MO,WE;UNTIL=20260601T235959');
    expect(ics).toContain('DTSTART:20260302T190000');
    expect(ics).toContain('DTEND:20260302T193000');
    expect(ics).toContain('BEGIN:VALARM');
    expect(ics).toContain('meta\\, 30 min');
  });
});
