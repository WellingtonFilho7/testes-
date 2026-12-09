import { useMemo, useState } from 'react';
import { ExerciseRunner, type RunResult } from '../components/ExerciseRunner';
import { buildLessonExercises, cardsForLesson, isScored, type Exercise } from '../core/exercises';
import { buildLessons, findLesson, findUnit } from '../core/lessons';
import { completeLesson } from '../core/store';
import { navigate } from '../router';
import { ResultScreen, useActive } from './common';
import { Icon, SkillIcon } from '../components/Icon';
import { SKILL_LABELS, type Lesson, type LanguagePack } from '../core/types';
import { Target } from '../components/ui';

export function LessonPage({ id }: { id: string }) {
  const { pack, ps } = useActive();
  const lesson = findLesson(pack, id);
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState<{ r: RunResult; xp: number } | null>(null);
  const [started, setStarted] = useState(false);
  const exercises = useMemo(() => (lesson ? buildLessonExercises(pack, lesson) : []), [pack, lesson, attempt]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!lesson) return <div className="page">Lição não encontrada.</div>;

  if (result) {
    const all = buildLessons(pack);
    const nextL = all.slice(lesson.order + 1).find((l) => !ps.lessons[l.id]);
    return (
      <div className="page narrow">
        <ResultScreen
          pack={pack}
          title={lesson.title}
          result={result.r}
          xp={result.xp}
          showReview
          onRetry={() => {
            setResult(null);
            setAttempt(attempt + 1);
          }}
          onContinue={() => navigate('/')}
          extra={
            <>
              {lesson.kind === 'vocab' && <p className="info-box"><Icon name="cards" /> <span>As palavras desta lição foram adicionadas aos seus flashcards.</span></p>}
              {nextL && (
                <button className="btn btn-secondary" onClick={() => {
                  setResult(null);
                  navigate(`/licao/${encodeURIComponent(nextL.id)}`);
                }}>
                  Próxima lição: {nextL.title}
                </button>
              )}
            </>
          }
        />
      </div>
    );
  }

  if (!started && attempt === 0) {
    return (
      <div className="page narrow">
        <LessonIntro pack={pack} lesson={lesson} exercises={exercises} done={!!ps.lessons[lesson.id]} onStart={() => setStarted(true)} />
      </div>
    );
  }

  return (
    <div className="page narrow">
      <ExerciseRunner
        key={`${id}-${attempt}`}
        pack={pack}
        title={lesson.title}
        exercises={exercises}
        onExit={() => history.back()}
        onFinish={(r) => {
          const minutes = Math.min(r.seconds / 60, lesson.minutes * 3);
          const xp = completeLesson(pack.id, lesson.id, {
            skill: lesson.skill,
            correct: r.correct,
            total: r.total,
            minutes,
            score: r.score,
            cardIds: cardsForLesson(pack, lesson),
            lessonMinutes: lesson.minutes,
            breakdown: r.breakdown,
          });
          setResult({ r, xp });
        }}
      />
    </div>
  );
}

const OBJECTIVE: Record<Lesson['kind'], string> = {
  vocab: 'Conhecer as palavras novas da unidade, ouvir a pronúncia e reconhecê-las em contexto.',
  grammar: 'Entender a regra com exemplos e aplicá-la em frases curtas.',
  listening: 'Treinar o ouvido: entender frases faladas e reconhecer palavras conhecidas.',
  pronunciation: 'Ouvir, repetir em voz alta e comparar a sua pronúncia com o modelo.',
  reading: 'Ler um texto curto, entender a ideia geral e os detalhes.',
  writing: 'Produzir um texto curto usando as palavras e estruturas da unidade.',
  practical: 'Usar o idioma numa situação real, fora do app.',
  exam: 'Verificar o que você já domina, no formato das questões da prova.',
};

function LessonIntro({ pack, lesson, exercises, done, onStart }: { pack: LanguagePack; lesson: Lesson; exercises: Exercise[]; done: boolean; onStart: () => void }) {
  const u = findUnit(pack, lesson.unitId);
  const scored = exercises.filter(isScored).length;
  const preview = u?.unit.vocab.slice(0, 4) ?? [];
  return (
    <div className="intro">
      <button className="btn btn-ghost intro-back" onClick={() => history.back()}>
        <Icon name="back" /> Voltar
      </button>
      <div className={`intro-skill skill-${lesson.skill}`}>
        <SkillIcon skill={lesson.skill} size={28} />
      </div>
      <p className="intro-kicker">
        {u?.level.name}, {u?.unit.title}
      </p>
      <h1>{lesson.title}</h1>
      <div className="intro-objective">
        <strong>O que você vai aprender</strong>
        <p>{OBJECTIVE[lesson.kind]}</p>
      </div>
      <ul className="intro-facts">
        <li>
          <Icon name="clock" /> cerca de {lesson.minutes} min
        </li>
        <li>
          <SkillIcon skill={lesson.skill} /> {SKILL_LABELS[lesson.skill]}
        </li>
        {scored > 0 && (
          <li>
            <Icon name="check" /> {scored} {scored === 1 ? 'exercício' : 'exercícios'} com correção na hora
          </li>
        )}
      </ul>
      {lesson.kind === 'vocab' && preview.length > 0 && (
        <div className="intro-preview" aria-label="Algumas palavras desta lição">
          {preview.map((v) => (
            <span key={v.id} className="intro-word">
              <Target pack={pack}>{v.term}</Target>
              <small>{v.meaning}</small>
            </span>
          ))}
        </div>
      )}
      <button className="btn btn-primary btn-lg" onClick={onStart}>
        {done ? 'Refazer lição' : 'Começar lição'}
      </button>
    </div>
  );
}
