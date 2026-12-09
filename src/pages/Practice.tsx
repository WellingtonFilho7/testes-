import { useEffect, useState } from 'react';
import { ExerciseRunner, type RunResult } from '../components/ExerciseRunner';
import { Card } from '../components/ui';
import { formatDate, today } from '../core/dates';
import {
  examSimulation,
  practiceGrammar,
  practiceListening,
  practicePronunciation,
  practiceReading,
  practiceVocab,
  type Exercise,
} from '../core/exercises';
import { nextLesson } from '../core/planActions';
import { recordActivity, saveExamAttempt } from '../core/store';
import { type Skill } from '../core/types';
import { navigate } from '../router';
import { ExamBlurb } from './Onboarding';
import { ResultScreen, useActive } from './common';
import { Icon, SkillIcon } from '../components/Icon';

type Mode = 'vocabulario' | 'gramatica' | 'leitura' | 'audicao' | 'pronuncia' | 'simulado';

const MODES: { id: Mode; title: string; desc: string; skill: Skill }[] = [
  { id: 'vocabulario', title: 'Vocabulário', desc: 'Palavras que você já estudou, em múltipla escolha e escuta.', skill: 'vocabulario' },
  { id: 'gramatica', title: 'Gramática', desc: 'Exercícios variados de gramática até o nível escolhido.', skill: 'gramatica' },
  { id: 'leitura', title: 'Leitura', desc: 'Um texto com perguntas de compreensão.', skill: 'leitura' },
  { id: 'audicao', title: 'Compreensão auditiva', desc: 'Ouça frases, escolha o sentido e faça ditados.', skill: 'audicao' },
  { id: 'pronuncia', title: 'Pronúncia', desc: 'Fale frases e receba avaliação por reconhecimento de voz.', skill: 'pronuncia' },
  { id: 'simulado', title: 'Simulado do exame', desc: 'Questões no formato da prova, cronometradas e com revisão ao final.', skill: 'exame' },
];

export function PracticePage({ mode }: { mode?: string }) {
  const { pack, ps } = useActive();
  const pr = ps.profile!;
  const defaultLevel = nextLesson(pack, ps)?.levelId ?? pr.targetLevel;
  const [level, setLevel] = useState(defaultLevel);
  const [session, setSession] = useState<{ mode: Mode; exercises: Exercise[]; time?: number } | null>(null);
  const [result, setResult] = useState<{ r: RunResult; xp: number; mode: Mode } | null>(null);

  const build = (m: Mode): { exercises: Exercise[]; time?: number } => {
    switch (m) {
      case 'vocabulario':
        return { exercises: practiceVocab(pack, Object.keys(ps.cards)) };
      case 'gramatica':
        return { exercises: practiceGrammar(pack, level) };
      case 'leitura':
        return { exercises: practiceReading(pack, level) };
      case 'audicao':
        return { exercises: practiceListening(pack, level) };
      case 'pronuncia':
        return { exercises: practicePronunciation(pack, level) };
      case 'simulado': {
        const ex = examSimulation(pack, pr.startLevel, pr.targetLevel, 20);
        return { exercises: ex, time: Math.ceil(ex.length * pack.exam.minutesPerQuestion) };
      }
    }
  };

  const startMode = (m: Mode) => {
    const b = build(m);
    setResult(null);
    setSession({ mode: m, ...b });
  };

  // rota direta (#/treino/simulado)
  useEffect(() => {
    if (mode && MODES.some((m) => m.id === mode)) {
      startMode(mode as Mode);
      navigate('/treino');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode]);

  if (result) {
    return (
      <div className="page narrow">
        <ResultScreen
          pack={pack}
          title={MODES.find((m) => m.id === result.mode)!.title}
          result={result.r}
          xp={result.xp}
          showReview
          onRetry={() => startMode(result.mode)}
          onContinue={() => setResult(null)}
          extra={
            result.mode === 'simulado' && (
              <p className="info-box">
                Simulado salvo no seu histórico. Compare a nota com os anteriores na página de Progresso. Revise cada erro e identifique se o problema foi vocabulário, gramática ou leitura.
              </p>
            )
          }
        />
      </div>
    );
  }

  if (session) {
    if (!session.exercises.length)
      return (
        <div className="page">
          <p>Ainda não há conteúdo suficiente para este treino neste nível.</p>
          <button className="btn" onClick={() => setSession(null)}>
            Voltar
          </button>
        </div>
      );
    const m = MODES.find((x) => x.id === session.mode)!;
    return (
      <div className="page narrow">
        <ExerciseRunner
          pack={pack}
          title={m.title}
          exercises={session.exercises}
          mode={session.mode === 'simulado' ? 'exam' : 'practice'}
          timeLimitMin={session.time}
          onExit={() => setSession(null)}
          onFinish={(r) => {
            const minutes = r.seconds / 60;
            const xp = Math.round(r.total * 1.5 * (0.4 + 0.6 * r.score)) + (session.mode === 'simulado' ? 10 : 0);
            recordActivity(pack.id, { skill: m.skill, correct: r.correct, total: r.total, minutes, xp, breakdown: session.mode === 'simulado' ? { exame: { correct: r.correct, total: r.total } } : r.breakdown });
            if (session.mode === 'simulado') saveExamAttempt(pack.id, { date: today(), score: r.correct, total: r.total, minutes: Math.round(minutes) });
            setSession(null);
            setResult({ r, xp, mode: session.mode });
          }}
        />
      </div>
    );
  }

  const practicals = pack.levels.flatMap((l) => l.units.flatMap((u) => u.practical.map((p) => ({ level: l, unit: u, p }))));

  return (
    <div className="page">
      <header className="page-head">
        <div>
          <h1>Treino livre</h1>
          <p className="muted">Pratique além do plano: escolha uma habilidade ou faça um simulado.</p>
        </div>
        <label className="field inline">
          Nível
          <select value={level} onChange={(e) => setLevel(e.target.value)}>
            {pack.levels.map((l) => (
              <option key={l.id} value={l.id}>
                até {l.name}
              </option>
            ))}
          </select>
        </label>
      </header>
      <div className="mode-grid">
        {MODES.map((m) => (
          <button key={m.id} className={`mode-card skill-${m.skill}`} onClick={() => startMode(m.id)}>
            <span className={`mode-icon skill-${m.skill}`}><SkillIcon skill={m.skill} size={22} /></span>
            <strong>{m.title}</strong>
            <span className="muted small">{m.desc}</span>
          </button>
        ))}
      </div>

      <Card title={`Simulados do ${pack.exam.name}`}>
        <ExamBlurb pack={pack} />
        <h3>Dicas de prova</h3>
        <ul>
          {pack.exam.tips.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        {ps.exams.length > 0 && (
          <table className="table compact">
            <caption>Histórico de simulados</caption>
            <thead>
              <tr>
                <th>Data</th>
                <th>Acertos</th>
                <th>%</th>
                <th>Tempo</th>
              </tr>
            </thead>
            <tbody>
              {[...ps.exams].reverse().map((e, i) => (
                <tr key={i}>
                  <td>{formatDate(e.date)}</td>
                  <td>
                    {e.score}/{e.total}
                  </td>
                  <td>{Math.round((e.score / e.total) * 100)}%</td>
                  <td>{e.minutes} min</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>

      <Card title="Atividades práticas">
        <p className="muted">Tarefas do mundo real para usar o idioma fora do app. Marque como feitas para registrar o progresso.</p>
        <ul className="lesson-list">
          {practicals.map(({ level: l, unit: u, p }) => {
            const id = `${u.id}:practical:${p.id}`;
            const done = !!ps.lessons[id];
            return (
              <li key={id} className={`lesson-row ${done ? 'done' : ''}`}>
                <span className="lesson-icon skill-pratica" aria-hidden>
                  {done ? <Icon name="check" /> : <SkillIcon skill={p.skill} />}
                </span>
                <span className="lesson-info">
                  <strong>{p.title}</strong>
                  <span className="muted small">
                    {l.name} · {p.minutes} min · {p.description}
                  </span>
                </span>
                <button className="btn btn-secondary small" onClick={() => navigate(`/licao/${encodeURIComponent(id)}`)}>
                  {done ? 'Repetir' : 'Fazer'}
                </button>
              </li>
            );
          })}
        </ul>
      </Card>
    </div>
  );
}
