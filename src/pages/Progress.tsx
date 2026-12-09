import { useState } from 'react';
import { BarChart, HBars, Heatmap, LineChart } from '../components/charts';
import { Card, Stat } from '../components/ui';
import { addDays, formatDate, today, weekday } from '../core/dates';
import { bestStreak, cardStages, dailyMinutesSeries, levelProgress, readiness, skillAccuracy, streak, totalXp } from '../core/stats';
import { SKILL_LABELS, SKILLS } from '../core/types';
import { useActive } from './common';
import { Icon, SkillIcon } from '../components/Icon';

export function ProgressPage() {
  const { pack, ps } = useActive();
  const pr = ps.profile!;
  const [range, setRange] = useState<14 | 30>(14);
  const [tableView, setTableView] = useState(false);
  const t = today();
  const series = dailyMinutesSeries(ps, range);
  const acc = skillAccuracy(ps);
  const levels = levelProgress(pack, ps);
  const stages = cardStages(ps);
  const lessonsDone = Object.keys(ps.lessons).length;
  const totalLessons = levels.reduce((s, l) => s + l.total, 0);
  const goalDays = Object.values(ps.log).filter((d) => d.xp >= pr.dailyXpGoal).length;

  // 20 semanas, começando num domingo
  const weeks = 20;
  const start = addDays(t, -(weeks - 1) * 7 - weekday(t));
  const heat = Array.from({ length: (weeks - 1) * 7 + weekday(t) + 1 }, (_, i) => {
    const d = addDays(start, i);
    const m = Math.round(ps.log[d]?.minutes ?? 0);
    return { date: d, value: m, label: `${formatDate(d, { day: '2-digit', month: 'short' })}: ${m} min · ${ps.log[d]?.xp ?? 0} XP` };
  });

  return (
    <div className="page">
      <header className="page-head">
        <div>
          <h1>Progresso</h1>
          <p className="muted">Acompanhe sua constância, seu desempenho por habilidade e o avanço na trilha.</p>
        </div>
        <label className="toggle">
          <input type="checkbox" checked={tableView} onChange={(e) => setTableView(e.target.checked)} /> Ver dados em tabela
        </label>
      </header>

      <div className="stat-grid">
        <Stat label="XP total" value={totalXp(ps)} />
        <Stat label="sequência atual" value={<><Icon name="flame" size={22} className="gold" /> {streak(ps)}</>} sub={`recorde: ${bestStreak(ps)} dias`} />
        <Stat label="dias com meta cumprida" value={goalDays} />
        <Stat label="lições concluídas" value={`${lessonsDone}/${totalLessons}`} />
        <Stat label="palavras em revisão" value={Object.keys(ps.cards).length} sub={`${stages.maduro} maduras`} />
        <Stat label={`prontidão ${pack.exam.name}`} value={`${Math.round(readiness(pack, ps) * 100)}%`} />
      </div>

      <Card
        title="XP por dia"
        actions={
          <div className="tabs small" role="tablist">
            {[14, 30].map((r) => (
              <button key={r} role="tab" aria-selected={range === r} className={range === r ? 'active' : ''} onClick={() => setRange(r as 14 | 30)}>
                {r} dias
              </button>
            ))}
          </div>
        }
      >
        {tableView ? (
          <table className="table compact">
            <thead>
              <tr>
                <th>Dia</th>
                <th>XP</th>
                <th>Minutos</th>
              </tr>
            </thead>
            <tbody>
              {series.map((d) => (
                <tr key={d.date}>
                  <td>{formatDate(d.date)}</td>
                  <td>{d.xp}</td>
                  <td>{d.minutes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <BarChart
            ariaLabel={`XP por dia nos últimos ${range} dias`}
            data={series.map((d) => ({
              label: formatDate(d.date, { day: '2-digit' }),
              value: d.xp,
              tooltip: (
                <>
                  <strong>{formatDate(d.date, { weekday: 'short', day: '2-digit', month: 'short' })}</strong>
                  <br />
                  {d.xp} XP · {d.minutes} min
                </>
              ),
            }))}
            reference={pr.dailyXpGoal}
            referenceLabel={`meta ${pr.dailyXpGoal} XP`}
          />
        )}
      </Card>

      <Card title="Constância (últimas 20 semanas)">
        <Heatmap days={heat} ariaLabel="Minutos estudados por dia nas últimas 20 semanas" />
      </Card>

      <div className="grid-2">
        <Card title="Acertos por habilidade">
          <HBars
            rows={SKILLS.filter((s) => s !== 'pratica').map((s) => {
              const a = acc[s];
              const pct = a.total ? a.correct / a.total : 0;
              return {
                label: (
                  <>
                    <SkillIcon skill={s} size={16} /> {SKILL_LABELS[s]}
                  </>
                ),
                value: pct,
                display: a.total ? `${Math.round(pct * 100)}%` : '—',
                note: `${Math.round(a.correct)} de ${a.total} itens · ${Math.round(a.minutes)} min`,
              };
            })}
          />
          <p className="muted small">Baseado em todas as atividades registradas. Habilidades abaixo de 70% merecem treino extra na aba Treino.</p>
        </Card>
        <Card title="Avanço por nível">
          <HBars
            rows={levels.map((l) => ({
              label: (
                <>
                  {l.level.name} <span className="muted small">{l.level.cefr}</span>
                </>
              ),
              value: l.total ? l.done / l.total : 0,
              display: `${l.done}/${l.total}`,
              note: l.done ? `nota média ${Math.round(l.avgScore * 100)}%` : 'não iniciado',
            }))}
          />
        </Card>
      </div>

      <Card title="Simulados">
        {ps.exams.length >= 2 ? (
          <LineChart
            ariaLabel="Percentual de acertos nos simulados"
            data={ps.exams.slice(-12).map((e) => ({ label: formatDate(e.date, { day: '2-digit', month: '2-digit' }), value: Math.round((e.score / e.total) * 100) }))}
          />
        ) : ps.exams.length === 1 ? (
          <p>
            Primeiro simulado: <strong>{Math.round((ps.exams[0].score / ps.exams[0].total) * 100)}%</strong>. Faça outro para ver a evolução.
          </p>
        ) : (
          <p className="muted">Nenhum simulado ainda. Faça um na aba Treino para acompanhar sua evolução no formato da prova.</p>
        )}
      </Card>
    </div>
  );
}
