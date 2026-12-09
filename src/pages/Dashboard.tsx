import { Card, Ring, SpeakButton, Target } from '../components/ui';
import { Icon, SkillIcon } from '../components/Icon';
import { useAppState } from '../core/store';
import { addDays, diffDays, formatDate, today, weekday, WEEKDAY_SHORT } from '../core/dates';
import { findLesson, findUnit } from '../core/lessons';
import { dueCards, nextLesson, replan } from '../core/planActions';
import { nextPlannedDay, overdueLessons, planForDate } from '../core/planner';
import { readiness, streak } from '../core/stats';
import { SKILL_LABELS, type Lesson } from '../core/types';
import { navigate } from '../router';
import { useActive } from './common';

export function Dashboard() {
  const { pack, ps } = useActive();
  const { settings } = useAppState();
  const pr = ps.profile!;
  const t = today();
  const log = ps.log[t];
  const xp = log?.xp ?? 0;
  const minutes = Math.round(log?.minutes ?? 0);
  const goal = pr.dailyXpGoal;
  const completed = new Set(Object.keys(ps.lessons));
  const overdue = overdueLessons(ps.plan, completed, t);
  const todayPlan = planForDate(ps.plan, t);
  const upcoming = todayPlan ? undefined : nextPlannedDay(ps.plan, addDays(t, 1));
  const cards = dueCards(ps);
  const reviewCount = cards.due.length + cards.fresh.length;
  const next = nextLesson(pack, ps);
  const st = streak(ps);
  const ready = readiness(pack, ps);
  const daysToExam = pr.examDate ? diffDays(t, pr.examDate) : null;
  const todayLessons = (todayPlan?.lessonIds ?? []).map((id) => findLesson(pack, id)).filter((l): l is Lesson => !!l);
  const isStudyDay = pr.studyDays.includes(weekday(t));
  const lessonsLeft = todayLessons.filter((l) => !completed.has(l.id));

  // o próximo passo: lição pendente de hoje, senão a atrasada mais antiga, senão a próxima da trilha
  const focus: Lesson | undefined = lessonsLeft[0] ?? (overdue[0] ? findLesson(pack, overdue[0]) : undefined) ?? next;
  const focusUnit = focus ? findUnit(pack, focus.unitId) : undefined;
  const dayIdx = Math.abs(diffDays('2024-01-01', t));
  const vocab = focusUnit?.unit.vocab ?? [];
  const word = vocab.length ? vocab[dayIdx % vocab.length] : undefined;

  // atividade prática sugerida do dia: gira entre as práticas do nível atual
  const lvl = focus ? pack.levels.find((l) => l.id === focus.levelId) : pack.levels.find((l) => l.id === pr.targetLevel);
  const practicals = lvl?.units.flatMap((u) => u.practical) ?? [];
  const practical = practicals.length ? practicals[dayIdx % practicals.length] : undefined;
  const practicalUnit = practical ? lvl!.units.find((u) => u.practical.includes(practical)) : undefined;
  const practicalId = practical && practicalUnit ? `${practicalUnit.id}:practical:${practical.id}` : undefined;
  const practicalDone = !!(practicalId && ps.lessons[practicalId]?.completedAt?.slice(0, 10) === t);

  const lessonStepDone = todayLessons.length > 0 && lessonsLeft.length === 0;
  const steps: Step[] = [
    todayPlan?.review
      ? { key: 'sim', icon: 'exame', title: 'Simulado cronometrado', detail: 'Reta final: treine no formato da prova e revise seus erros.', done: false, action: 'Fazer simulado', go: () => navigate('/treino/simulado') }
      : {
          key: 'lesson',
          icon: 'path',
          title: todayLessons.length ? `${todayLessons.length} ${todayLessons.length === 1 ? 'lição do plano' : 'lições do plano'}` : 'Lição da trilha',
          detail: todayLessons.length
            ? lessonStepDone
              ? 'Plano de hoje concluído.'
              : `${todayLessons.length - lessonsLeft.length} de ${todayLessons.length} feitas`
            : isStudyDay
              ? 'Nada planejado para hoje. Adiante a próxima lição, se quiser.'
              : 'Dia de descanso no seu plano. Uma lição extra é bônus.',
          done: lessonStepDone,
          action: focus ? (lessonStepDone || !todayLessons.length ? 'Adiantar a próxima' : 'Abrir lição') : undefined,
          go: focus ? () => navigate(`/licao/${encodeURIComponent(focus.id)}`) : undefined,
        },
    {
      key: 'srs',
      icon: 'cards',
      title: 'Revisão de flashcards',
      detail: reviewCount ? `${cards.due.length} para revisar e ${cards.fresh.length} novos` : 'Tudo revisado por hoje.',
      done: reviewCount === 0,
      action: reviewCount ? 'Revisar' : undefined,
      go: () => navigate('/flashcards'),
    },
  ];
  if (practical && practicalId)
    steps.push({
      key: 'prat',
      icon: 'pratica',
      title: 'Atividade prática',
      detail: `${practical.title} (cerca de ${practical.minutes} min)`,
      done: practicalDone,
      action: practicalDone ? undefined : 'Ver atividade',
      go: () => navigate(`/licao/${encodeURIComponent(practicalId)}`),
    });

  return (
    <div className="page">
      <header className="page-head">
        <div>
          <h1>
            {greeting()}
            {pr.name ? `, ${pr.name}` : ''}
          </h1>
          <p className="muted">{formatDate(t, { weekday: 'long', day: 'numeric', month: 'long' })}</p>
        </div>
        <div className="head-pills">
          <span className={`pill ${st > 0 ? 'pill-gold' : ''}`} title="Dias seguidos cumprindo a meta">
            <Icon name="flame" size={18} /> {st} {st === 1 ? 'dia seguido' : 'dias seguidos'}
          </span>
          {daysToExam !== null && daysToExam >= 0 && (
            <span className="pill">
              <Icon name="calendar" size={18} /> {daysToExam} {daysToExam === 1 ? 'dia' : 'dias'} até o {pack.exam.name}
            </span>
          )}
        </div>
      </header>

      {overdue.length > 0 && (
        <div className="alert" role="status">
          <Icon name="refresh" size={22} />
          <div className="grow">
            <strong>
              {overdue.length} {overdue.length === 1 ? 'lição ficou' : 'lições ficaram'} para trás.
            </strong>
            <p>Sem problema. Replanejar redistribui o atraso pelos próximos dias de estudo, sem mexer na data da prova.</p>
          </div>
          <button className="btn btn-primary" onClick={() => replan(pack)}>
            Replanejar
          </button>
        </div>
      )}

      {focus ? (
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-main">
            <p className="hero-kicker">
              {completed.has(focus.id) ? 'Revisitar' : overdue.includes(focus.id) && !lessonsLeft.length ? 'Atrasada, comece por ela' : 'Seu próximo passo'}
            </p>
            <h2 id="hero-title">{focus.title}</h2>
            <p className="hero-meta">
              <span>
                <SkillIcon skill={focus.skill} size={18} /> {SKILL_LABELS[focus.skill]}
              </span>
              <span>
                <Icon name="clock" size={18} /> {focus.minutes} min
              </span>
              {focusUnit && <span>{focusUnit.level.name}</span>}
            </p>
            <button className="btn btn-hero" onClick={() => navigate(`/licao/${encodeURIComponent(focus.id)}`)}>
              <Icon name="play" size={20} /> {completed.has(focus.id) ? 'Refazer lição' : 'Começar lição'}
            </button>
          </div>
          {word && (
            <figure className="hero-word">
              <Target pack={pack} className="hero-term">
                {word.term}
              </Target>
              <figcaption>
                {settings.showTranslit && word.translit && <span className="hero-translit">{word.translit}</span>}
                <span className="hero-meaning">{word.meaning}</span>
              </figcaption>
              <SpeakButton pack={pack} text={word.term} label="Ouvir a palavra" />
              <span className="hero-word-label">Palavra do dia, da unidade “{focusUnit!.unit.title}”</span>
            </figure>
          )}
        </section>
      ) : (
        <section className="hero hero-done">
          <div className="hero-main">
            <h2>Você concluiu todas as lições da trilha.</h2>
            <p>Agora o foco é manter as revisões em dia e treinar com simulados.</p>
            <button className="btn btn-hero" onClick={() => navigate('/treino/simulado')}>
              <Icon name="exame" size={20} /> Fazer simulado
            </button>
          </div>
        </section>
      )}

      <section className="card" aria-labelledby="steps-title">
        <header className="card-head">
          <h2 id="steps-title">Seu dia em {steps.length} passos</h2>
          <button className="btn btn-ghost small" onClick={() => navigate('/plano')}>
            Ver plano completo
          </button>
        </header>
        <ol className="day-steps">
          {steps.map((stp) => (
            <li key={stp.key} className={stp.done ? 'done' : ''}>
              <span className="step-mark" aria-hidden>
                {stp.done ? <Icon name="check" size={18} /> : <Icon name={stp.icon} size={18} />}
              </span>
              <span className="step-text">
                <strong>{stp.title}</strong>
                <span className="muted small">{stp.detail}</span>
              </span>
              {stp.action && stp.go && (
                <button className="btn btn-secondary small" onClick={stp.go}>
                  {stp.action}
                </button>
              )}
              {stp.done && <span className="sr-only">concluído</span>}
            </li>
          ))}
        </ol>
        {!todayPlan && upcoming && (
          <p className="muted small">Próximo dia de estudo no plano: {formatDate(upcoming.date, { weekday: 'long', day: 'numeric', month: 'short' })}.</p>
        )}
      </section>

      <div className="grid-2">
        <Card title="Meta de hoje">
          <div className="goal">
            <Ring value={xp / goal} size={112} stroke={11}>
              <strong>{xp}</strong>
              <span>de {goal} XP</span>
            </Ring>
            <div className="goal-text">
              <p>
                <strong>{minutes} min</strong> estudados hoje, de {pr.dailyMinutes} min planejados.
              </p>
              <p className="muted">{xp >= goal ? 'Meta cumprida. O que vier agora é bônus.' : `Faltam ${goal - xp} XP para a meta.`}</p>
              <WeekStrip />
            </div>
          </div>
        </Card>
        <Card title={`Prontidão para o ${pack.exam.name}`}>
          <div className="goal">
            <Ring value={ready} size={112} stroke={11}>
              <strong>{Math.round(ready * 100)}%</strong>
            </Ring>
            <div>
              <p className="small">
                Meta: <strong>{pack.levels.find((l) => l.id === pr.targetLevel)?.name}</strong>. A estimativa combina lições concluídas, notas e o último simulado.
              </p>
              <button className="btn btn-secondary small" onClick={() => navigate('/progresso')}>
                Ver progresso
              </button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

interface Step {
  key: string;
  icon: string;
  title: string;
  detail: string;
  done: boolean;
  action?: string;
  go?: () => void;
}

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite';
}

export function LessonRow({ lesson, done, showLevel = true }: { lesson: Lesson; done: boolean; showLevel?: boolean }) {
  const { pack, ps } = useActive();
  const res = ps.lessons[lesson.id];
  const unit = findUnit(pack, lesson.unitId);
  return (
    <li className={`lesson-row ${done ? 'done' : ''}`}>
      <span className={`lesson-icon skill-${lesson.skill}`} aria-hidden>
        {done ? <Icon name="check" /> : <SkillIcon skill={lesson.skill} />}
      </span>
      <span className="lesson-info">
        <strong>{lesson.title}</strong>
        <span className="muted small meta">
          <span>{SKILL_LABELS[lesson.skill]}</span>
          <span>{lesson.minutes} min</span>
          {showLevel && <span>{unit?.level.name}</span>}
          {res && <span>melhor nota {Math.round(res.bestScore * 100)}%</span>}
        </span>
      </span>
      <button className={`btn ${done ? 'btn-ghost' : 'btn-primary'} small`} onClick={() => navigate(`/licao/${encodeURIComponent(lesson.id)}`)}>
        {done ? 'Refazer' : 'Começar'}
      </button>
    </li>
  );
}

function WeekStrip() {
  const { ps } = useActive();
  const t = today();
  const goal = ps.profile!.dailyXpGoal;
  return (
    <div className="week-strip" aria-label="Últimos 7 dias">
      {Array.from({ length: 7 }, (_, i) => addDays(t, i - 6)).map((d) => {
        const xp = ps.log[d]?.xp ?? 0;
        const state = xp >= goal ? 'met' : xp > 0 ? 'some' : 'none';
        return (
          <div key={d} className={`day day-${state} ${d === t ? 'today' : ''}`} title={`${formatDate(d)}: ${xp} XP`}>
            <span className="day-dot">{state === 'met' ? <Icon name="check" size={14} /> : state === 'some' ? '•' : ''}</span>
            <span className="day-label">{WEEKDAY_SHORT[weekday(d)][0]}</span>
          </div>
        );
      })}
    </div>
  );
}
