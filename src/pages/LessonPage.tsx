import { useMemo, useState } from 'react';
import { ExerciseRunner, type RunResult } from '../components/ExerciseRunner';
import { buildLessonExercises, cardsForLesson } from '../core/exercises';
import { buildLessons, findLesson } from '../core/lessons';
import { completeLesson } from '../core/store';
import { navigate } from '../router';
import { ResultScreen, useActive } from './common';

export function LessonPage({ id }: { id: string }) {
  const { pack, ps } = useActive();
  const lesson = findLesson(pack, id);
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState<{ r: RunResult; xp: number } | null>(null);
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
              {lesson.kind === 'vocab' && <p className="info-box">🃏 As palavras desta lição foram adicionadas aos seus flashcards.</p>}
              {nextL && (
                <button className="btn btn-secondary" onClick={() => {
                  setResult(null);
                  navigate(`/licao/${encodeURIComponent(nextL.id)}`);
                }}>
                  Próxima lição: {nextL.title} →
                </button>
              )}
            </>
          }
        />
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
