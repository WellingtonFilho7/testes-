import { Card, Ring, Stat, Target } from '../components/ui';
import { addDays, diffDays, formatDate, today, weekday, WEEKDAY_SHORT } from '../core/dates';
import { findLesson, findUnit } from '../core/lessons';
import { dueCards, nextLesson, replan } from '../core/planActions';
import { nextPlannedDay, overdueLessons, planForDate } from '../core/planner';
import { readiness, streak } from '../core/stats';
import { SKILL_ICONS, SKILL_LABELS, type Lesson } from '../core/types';
import { navigate } from '../router';
import { useActive } from './common';

export function Dashboard() {
  const { pack, ps } = useActive();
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

  // atividade prática sugerida do dia: gira entre as práticas do nível atual
  const lvl = next ? pack.levels.find((l) => l.id === next.levelId) : pack.levels.find((l) => l.id === pr.targetLevel);
  const practicals = lvl?.units.flatMap((u) => u.practical) ?? [];
  const practical = practicals.length ? practicals[Math.abs(diffDays('2024-01-01', t)) % practicals.length] : undefined;

  return (
    <div className="page">
      <header className="page-head">
        <div>
          <h1>
            {greeting()}
            {pr.name ? `, ${pr.name}` : ''}!
          </h1>
          <p className="muted">{formatDate(t, { weekday: 'long', day: 'numeric', month: 'long' })}</p>
        </div>
        <div className="head-stats">
          <Stat label="dias seguidos" value={`🔥 ${st}`} />
          {daysToExam !== null && daysToExam >= 0 && <Stat label={`até o ${pack.exam.name}`} value={`${daysToExam} d`} />}
        </div>
      </header>

      {overdue.length > 0 && (
        <div className="alert">
          <div>
            <strong>Você tem {overdue.length} lição(ões) atrasada(s).</strong>
            <p>Sem problema! Replaneje para redistribuir o atraso nos próximos dias de estudo, ou faça as lições agora.</p>
          </div>
          <div className="row">
            <button className="btn btn-primary" onClick={() => replan(pack)}>
              Colocar em dia (replanejar)
            </button>
            <button className="btn btn-secondary" onClick={() => navigate(`/licao/${encodeURIComponent(overdue[0])}`)}>
              Fazer a próxima atrasada
            </button>
          </div>
        </div>
      )}

      <div className="grid-2">
        <Card title="Meta de hoje">
          <div className="goal">
            <Ring value={xp / goal} size={120} stroke={12}>
              <strong>{xp}</strong>
              <span>/ {goal} XP</span>
            </Ring>
            <div className="goal-text">
              <p>
                <strong>{minutes} min</strong> estudados hoje (meta: {pr.dailyMinutes} min)
              </p>
              <p className="muted">{xp >= goal ? '🎉 Meta cumprida! Tudo o que fizer agora é bônus.' : `Faltam ${goal - xp} XP para a meta de hoje.`}</p>
              <WeekStrip />
            </div>
          </div>
        </Card>

        <Card title="Revisão espaçada">
          <div className="srs-summary">
            <div className="big-number">{reviewCount}</div>
            <div>
              <p>
                {cards.due.length} revisões pendentes · {cards.fresh.length} cartões novos hoje
              </p>
              <p className="muted small">Revise todos os dias: são poucos minutos e é o que fixa o vocabulário.</p>
            </div>
          </div>
          <button className="btn btn-primary" disabled={!reviewCount} onClick={() => navigate('/flashcards')}>
            {reviewCount ? 'Revisar agora' : 'Nada para revisar ✔'}
          </button>
        </Card>
      </div>

      <Card
        title={todayPlan?.review ? 'Hoje: simulados e revisão' : 'Plano de hoje'}
        actions={
          <button className="btn btn-ghost small" onClick={() => navigate('/plano')}>
            Ver plano completo
          </button>
        }
      >
        {todayPlan?.review ? (
          <div>
            <p>Reta final! Faça um simulado cronometrado e revise seus erros.</p>
            <button className="btn btn-primary" onClick={() => navigate('/treino/simulado')}>
              🎯 Fazer simulado
            </button>
          </div>
        ) : todayLessons.length ? (
          <ul className="lesson-list">
            {todayLessons.map((l) => (
              <LessonRow key={l.id} lesson={l} done={completed.has(l.id)} />
            ))}
          </ul>
        ) : (
          <div>
            <p>{isStudyDay ? 'Nenhuma lição planejada para hoje.' : 'Hoje é seu dia de descanso. 😌'}</p>
            {upcoming && <p className="muted">Próximo dia de estudo: {formatDate(upcoming.date, { weekday: 'long', day: 'numeric', month: 'short' })}.</p>}
          </div>
        )}
        {next && (todayLessons.every((l) => completed.has(l.id)) || !todayLessons.length) && !todayPlan?.review && (
          <div className="next-up">
            <p className="muted">{todayLessons.length ? 'Plano de hoje concluído! Quer adiantar?' : 'Quer estudar mesmo assim?'}</p>
            <ul className="lesson-list">
              <LessonRow lesson={next} done={false} />
            </ul>
          </div>
        )}
        {!next && <p className="info-box">🏆 Você concluiu todas as lições da sua trilha! Mantenha as revisões e os simulados em dia.</p>}
      </Card>

      <div className="grid-2">
        {practical && (
          <Card title="🌍 Atividade prática do dia">
            <h3>{practical.title}</h3>
            <p>{practical.description}</p>
            <p className="muted small">⏱ ~{practical.minutes} min</p>
            <button
              className="btn btn-secondary"
              onClick={() => {
                const unit = lvl!.units.find((u) => u.practical.includes(practical))!;
                navigate(`/licao/${encodeURIComponent(`${unit.id}:practical:${practical.id}`)}`);
              }}
            >
              Fazer atividade
            </button>
          </Card>
        )}
        <Card title={`Prontidão para o ${pack.exam.name}`}>
          <div className="goal">
            <Ring value={ready} size={96}>
              <strong>{Math.round(ready * 100)}%</strong>
            </Ring>
            <div>
              <p className="small">
                Meta: <strong>{pack.levels.find((l) => l.id === pr.targetLevel)?.name}</strong>. A estimativa combina lições concluídas, notas e o último simulado.
              </p>
              <button className="btn btn-ghost small" onClick={() => navigate('/progresso')}>
                Ver progresso →
              </button>
            </div>
          </div>
        </Card>
      </div>

      {next && <UnitPeek />}
    </div>
  );
}

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite';
}

export function LessonRow({ lesson, done }: { lesson: Lesson; done: boolean }) {
  const { pack, ps } = useActive();
  const res = ps.lessons[lesson.id];
  const unit = findUnit(pack, lesson.unitId);
  return (
    <li className={`lesson-row ${done ? 'done' : ''}`}>
      <span className={`lesson-icon skill-${lesson.skill}`} aria-hidden>
        {done ? '✔' : SKILL_ICONS[lesson.skill]}
      </span>
      <span className="lesson-info">
        <strong>{lesson.title}</strong>
        <span className="muted small">
          {SKILL_LABELS[lesson.skill]} · {lesson.minutes} min · {unit?.level.name}
          {res && ` · melhor nota ${Math.round(res.bestScore * 100)}%`}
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
            <span className="day-dot">{state === 'met' ? '✔' : state === 'some' ? '•' : ''}</span>
            <span className="day-label">{WEEKDAY_SHORT[weekday(d)][0]}</span>
          </div>
        );
      })}
    </div>
  );
}

function UnitPeek() {
  const { pack, ps } = useActive();
  const next = nextLesson(pack, ps)!;
  const u = findUnit(pack, next.unitId)!;
  return (
    <Card title={`Unidade atual: ${u.unit.title}`} actions={<button className="btn btn-ghost small" onClick={() => navigate('/trilha')}>Abrir trilha</button>}>
      <p className="muted">
        {u.level.name} · {u.unit.subtitle}
      </p>
      <div className="vocab-peek">
        {u.unit.vocab.slice(0, 8).map((v) => (
          <span key={v.id} className="chip static" title={v.meaning}>
            <Target pack={pack}>{v.term}</Target>
          </span>
        ))}
      </div>
    </Card>
  );
}
