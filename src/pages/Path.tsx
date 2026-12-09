import { useState } from 'react';
import { Card, ProgressBar } from '../components/ui';
import { formatDate, today } from '../core/dates';
import { buildLessons, findLesson, levelIndex } from '../core/lessons';
import { nextLesson, replan } from '../core/planActions';
import { Journey, levelGlyph } from '../components/Journey';
import { Icon } from '../components/Icon';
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
  const next = nextLesson(pack, ps);
  const currentId = next?.levelId ?? pr.targetLevel;
  const [sel, setSel] = useState(currentId);
  const i = levelIndex(pack, sel);
  const lv = pack.levels[i];
  const ls = lessons.filter((l) => l.levelId === lv.id);
  const done = ls.filter((l) => ps.lessons[l.id]).length;
  const inRange = i >= a && i <= b;

  return (
    <div className="page">
      <header className="page-head">
        <div>
          <h1>Sua trilha até o {pack.exam.name}</h1>
          <p className="muted">Cada estação é um nível da prova. Toque numa estação para ver as unidades e as lições.</p>
        </div>
      </header>

      <Journey pack={pack} ps={ps} currentLevelId={currentId} selectedLevelId={sel} onSelect={setSel} />

      <section className={`level-section ${inRange ? '' : 'out-of-range'}`} aria-labelledby="lv-title">
        <div className="level-intro">
          <div className="level-glyph target" aria-hidden>
            {levelGlyph(lv).glyph}
          </div>
          <div className="grow">
            <h2 id="lv-title">
              {lv.name} <span className="badge">{lv.cefr}</span>
              {!inRange && <span className="badge muted-badge">{i < a ? 'revisão opcional' : 'além da sua meta'}</span>}
            </h2>
            <p>{lv.description}</p>
            <div className="level-progress">
              <ProgressBar value={done / ls.length} label={`Progresso em ${lv.name}`} tone={done === ls.length ? 'good' : 'accent'} />
              <span className="small muted">
                {done} de {ls.length} lições
              </span>
            </div>
          </div>
        </div>
        <p className="muted small exam-note">
          <Icon name="exame" size={16} /> <span>{lv.examInfo}</span>
        </p>
        <details className="can-do">
          <summary>Ao concluir este nível, você vai conseguir…</summary>
          <ul>
            {lv.canDo.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </details>
        {lv.units.map((u, ui) => {
          const ul = ls.filter((l) => l.unitId === u.id);
          const ud = ul.filter((l) => ps.lessons[l.id]).length;
          const hasNext = next?.unitId === u.id;
          return (
            <details key={u.id} className={`unit ${ud === ul.length ? 'unit-done' : ''}`} open={hasNext || undefined}>
              <summary className="unit-head">
                <span className="unit-num" aria-hidden>
                  {ud === ul.length ? <Icon name="check" size={18} /> : ui + 1}
                </span>
                <span className="grow">
                  <strong>{u.title}</strong>
                  <span className="muted small block">{u.subtitle}</span>
                </span>
                <span className="small muted">
                  {ud}/{ul.length}
                </span>
              </summary>
              <ul className="lesson-list">
                {ul.map((l) => (
                  <LessonRow key={l.id} lesson={l} done={!!ps.lessons[l.id]} showLevel={false} />
                ))}
              </ul>
            </details>
          );
        })}
      </section>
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
            <Icon name="refresh" size={18} /> Replanejar a partir de hoje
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
                      {status === 'done' ? 'feito' : status === 'late' ? 'atrasado' : status === 'today' ? 'hoje' : status === 'review' ? 'simulado' : ''}
                    </span>
                  </div>
                  <div className="pd-lessons">
                    {d.review ? (
                      <button className="link" onClick={() => navigate('/treino/simulado')}>
                        <Icon name="exame" size={16} /> Simulado cronometrado e revisão de erros
                      </button>
                    ) : (
                      ls.map((l) => (
                        <button key={l!.id} className={`link ${ps.lessons[l!.id] ? 'done' : ''}`} onClick={() => navigate(`/licao/${encodeURIComponent(l!.id)}`)}>
                          {ps.lessons[l!.id] ? <Icon name="check" size={14} label="feita" /> : null}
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
