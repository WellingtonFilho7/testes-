import { useState } from 'react';
import { Card, ProgressBar } from '../components/ui';
import { formatDate, today } from '../core/dates';
import { buildLessons, findLesson, levelIndex } from '../core/lessons';
import { replan } from '../core/planActions';
import { FEASIBILITY_TEXT } from '../core/planner';
import { navigate } from '../router';
import { useActive } from './common';
import { LessonRow } from './Dashboard';

export function PathPage() {
  const { pack, ps } = useActive();
  const pr = ps.profile!;
  const lessons = buildLessons(pack);
  const a = levelIndex(pack, pr.startLevel);
  const b = levelIndex(pack, pr.targetLevel);
  const [open, setOpen] = useState<Record<string, boolean>>({});

  return (
    <div className="page">
      <header className="page-head">
        <div>
          <h1>Trilha {pack.exam.name}</h1>
          <p className="muted">Siga a ordem recomendada: cada unidade combina vocabulário, gramática, escuta, pronúncia, leitura, escrita, prática e um checkpoint no estilo da prova.</p>
        </div>
      </header>
      {pack.levels.map((lv, i) => {
        const ls = lessons.filter((l) => l.levelId === lv.id);
        const done = ls.filter((l) => ps.lessons[l.id]).length;
        const inRange = i >= a && i <= b;
        const isOpen = open[lv.id] ?? inRange;
        return (
          <section key={lv.id} className={`level-section ${inRange ? '' : 'out-of-range'}`}>
            <button className="level-header" onClick={() => setOpen({ ...open, [lv.id]: !isOpen })} aria-expanded={isOpen}>
              <span className="level-name">{lv.name}</span>
              <span className="badge">{lv.cefr}</span>
              {!inRange && <span className="badge muted-badge">{i < a ? 'revisão opcional' : 'além da meta'}</span>}
              <span className="level-progress">
                <ProgressBar value={done / ls.length} label={`Progresso ${lv.name}`} tone={done === ls.length ? 'good' : 'accent'} />
                <span className="small muted">
                  {done}/{ls.length}
                </span>
              </span>
              <span aria-hidden>{isOpen ? '▾' : '▸'}</span>
            </button>
            {isOpen && (
              <div className="level-body">
                <p>{lv.description}</p>
                <p className="muted small">📌 {lv.examInfo}</p>
                <details>
                  <summary>Ao concluir este nível você conseguirá…</summary>
                  <ul>
                    {lv.canDo.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </details>
                {lv.units.map((u) => {
                  const ul = ls.filter((l) => l.unitId === u.id);
                  const ud = ul.filter((l) => ps.lessons[l.id]).length;
                  return (
                    <div key={u.id} className="unit">
                      <div className="unit-head">
                        <div>
                          <h3>{u.title}</h3>
                          <p className="muted small">{u.subtitle}</p>
                        </div>
                        <span className="small muted">
                          {ud}/{ul.length}
                        </span>
                      </div>
                      <ul className="lesson-list">
                        {ul.map((l) => (
                          <LessonRow key={l.id} lesson={l} done={!!ps.lessons[l.id]} />
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}

export function PlanPage() {
  const { pack, ps } = useActive();
  const plan = ps.plan;
  const t = today();
  if (!plan)
    return (
      <div className="page">
        <h1>Plano de estudos</h1>
        <button className="btn btn-primary" onClick={() => replan(pack)}>
          Gerar plano
        </button>
      </div>
    );
  const weeks = new Map<string, typeof plan.days>();
  for (const d of plan.days) {
    const dt = new Date(d.date + 'T00:00');
    const monday = new Date(dt);
    monday.setDate(dt.getDate() - ((dt.getDay() + 6) % 7));
    const key = monday.toISOString().slice(0, 10);
    weeks.set(key, [...(weeks.get(key) ?? []), d]);
  }
  return (
    <div className="page">
      <header className="page-head">
        <div>
          <h1>Plano de estudos</h1>
          <p className="muted">
            Gerado em {formatDate(plan.generatedAt, { day: '2-digit', month: 'long' })} · {plan.pendingLessons} lições pendentes na época · término em {formatDate(plan.endDate, { day: '2-digit', month: 'long', year: 'numeric' })}
          </p>
        </div>
        <div className="row">
          <button className="btn btn-secondary" onClick={() => replan(pack)}>
            ↻ Replanejar a partir de hoje
          </button>
          <button className="btn btn-ghost" onClick={() => navigate('/metas')}>
            Ajustar metas
          </button>
        </div>
      </header>
      <p className={`info-box feas-${plan.feasibility}`}>
        {FEASIBILITY_TEXT[plan.feasibility]}
        {plan.feasibility !== 'sem-prazo' && ` Necessário: ~${plan.requiredMinutes} min por dia de estudo.`}
      </p>
      {[...weeks.entries()].map(([wk, days]) => (
        <Card key={wk} title={`Semana de ${formatDate(wk, { day: '2-digit', month: 'short' })}`}>
          <ul className="plan-days">
            {days.map((d) => {
              const ls = d.lessonIds.map((id) => findLesson(pack, id)).filter((x) => !!x);
              const doneCount = d.lessonIds.filter((id) => ps.lessons[id]).length;
              const status = d.review ? 'review' : doneCount === d.lessonIds.length ? 'done' : d.date < t ? 'late' : d.date === t ? 'today' : 'future';
              return (
                <li key={d.date} className={`plan-day pd-${status}`}>
                  <div className="pd-date">
                    <strong>{formatDate(d.date, { weekday: 'short', day: '2-digit' })}</strong>
                    <span className="small">
                      {status === 'done' ? '✔ feito' : status === 'late' ? '⚠ atrasado' : status === 'today' ? 'hoje' : status === 'review' ? 'simulado' : ''}
                    </span>
                  </div>
                  <div className="pd-lessons">
                    {d.review ? (
                      <button className="link" onClick={() => navigate('/treino/simulado')}>
                        🎯 Simulado cronometrado + revisão de erros
                      </button>
                    ) : (
                      ls.map((l) => (
                        <button key={l!.id} className={`link ${ps.lessons[l!.id] ? 'done' : ''}`} onClick={() => navigate(`/licao/${encodeURIComponent(l!.id)}`)}>
                          {ps.lessons[l!.id] ? '✔ ' : ''}
                          {l!.title}
                        </button>
                      ))
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </Card>
      ))}
    </div>
  );
}
