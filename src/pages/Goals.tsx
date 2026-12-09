import { useState } from 'react';
import { Card } from '../components/ui';
import { addDays, today, WEEKDAY_SHORT } from '../core/dates';
import { replan } from '../core/planActions';
import { buildICS, downloadFile, notificationsSupported, notify, requestNotificationPermission } from '../core/reminders';
import { updatePack, updateReminders, useAppState } from '../core/store';
import { navigate } from '../router';
import { useActive } from './common';
import { AvailabilityFields, LevelPicker } from './Onboarding';
import { Icon } from '../components/Icon';

export function GoalsPage() {
  const { pack, ps } = useActive();
  const { reminders } = useAppState();
  const pr = ps.profile!;
  const [dailyMinutes, setDailyMinutes] = useState(pr.dailyMinutes);
  const [studyDays, setStudyDays] = useState(pr.studyDays);
  const [xpGoal, setXpGoal] = useState(pr.dailyXpGoal);
  const [newCards, setNewCards] = useState(pr.newCardsPerDay);
  const [examDate, setExamDate] = useState(pr.examDate ?? '');
  const [target, setTarget] = useState(pr.targetLevel);
  const [saved, setSaved] = useState(false);
  const [perm, setPerm] = useState<string>(notificationsSupported() ? Notification.permission : 'unsupported');
  const [newTime, setNewTime] = useState('08:00');
  const startIdx = pack.levels.findIndex((l) => l.id === pr.startLevel);

  const save = () => {
    updatePack(pack.id, (p) => ({
      ...p,
      profile: { ...p.profile!, dailyMinutes, studyDays, dailyXpGoal: xpGoal, newCardsPerDay: newCards, examDate: examDate || undefined, targetLevel: target },
    }));
    replan(pack);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="page">
      <header className="page-head">
        <div>
          <h1>Metas e lembretes</h1>
          <p className="muted">Ajuste seu ritmo a qualquer momento: o plano é recalculado a partir de hoje.</p>
        </div>
      </header>

      <Card title="Metas diárias">
        <AvailabilityFields dailyMinutes={dailyMinutes} setDailyMinutes={(m) => { setDailyMinutes(m); setXpGoal(m * 2); }} studyDays={studyDays} setStudyDays={setStudyDays} />
        <div className="form-grid">
          <label className="field">
            Meta de XP por dia
            <input type="number" min={5} max={500} value={xpGoal} onChange={(e) => setXpGoal(Number(e.target.value) || 0)} />
            <span className="muted small">Referência: ~2 XP por minuto de estudo.</span>
          </label>
          <label className="field">
            Cartões novos por dia
            <input type="number" min={0} max={100} value={newCards} onChange={(e) => setNewCards(Number(e.target.value) || 0)} />
            <span className="muted small">Muitos novos de uma vez geram muitas revisões depois.</span>
          </label>
          <label className="field">
            Data da prova
            <input type="date" value={examDate} min={addDays(today(), 1)} onChange={(e) => setExamDate(e.target.value)} />
            {examDate && (
              <button className="btn btn-ghost small" onClick={() => setExamDate('')}>
                Remover data
              </button>
            )}
          </label>
        </div>
        <details>
          <summary>Nível-alvo: {pack.levels.find((l) => l.id === target)?.name}</summary>
          <LevelPicker pack={pack} value={target} onChange={setTarget} minIndex={startIdx} />
        </details>
        <div className="row">
          <button className="btn btn-primary" onClick={save} disabled={!studyDays.length}>
            Salvar e replanejar
          </button>
          <button className="btn btn-ghost" onClick={() => navigate('/onboarding')}>
            Refazer configuração inicial
          </button>
          {saved && <span className="good-text" role="status"><Icon name="check" size={16} /> Plano atualizado</span>}
        </div>
      </Card>

      <Card title="Lembretes">
        <label className="toggle">
          <input type="checkbox" checked={reminders.enabled} onChange={(e) => updateReminders({ enabled: e.target.checked })} /> Ativar lembretes
        </label>
        <div className="field">
          <span>Horários</span>
          <div className="chips">
            {reminders.times.map((t) => (
              <span key={t} className="chip static">
                {t}
                <button className="chip-x" aria-label={`Remover ${t}`} onClick={() => updateReminders({ times: reminders.times.filter((x) => x !== t) })}>
                  <Icon name="close" size={16} />
                </button>
              </span>
            ))}
            <input type="time" value={newTime} onChange={(e) => setNewTime(e.target.value)} aria-label="Novo horário" />
            <button className="btn btn-secondary small" onClick={() => !reminders.times.includes(newTime) && updateReminders({ times: [...reminders.times, newTime].sort() })}>
              + Adicionar
            </button>
          </div>
        </div>
        <div className="field">
          <span>Dias</span>
          <div className="chips">
            {WEEKDAY_SHORT.map((d, i) => (
              <button
                key={d}
                aria-pressed={reminders.days.includes(i)}
                className={`chip ${reminders.days.includes(i) ? 'selected' : ''}`}
                onClick={() => updateReminders({ days: reminders.days.includes(i) ? reminders.days.filter((x) => x !== i) : [...reminders.days, i].sort() })}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        <h3>Como os lembretes chegam até você</h3>
        <ol className="small">
          <li>
            <strong>Notificações do navegador</strong> — aparecem no horário enquanto o app estiver aberto (ou instalado na tela inicial) e só se a meta do dia ainda não foi cumprida.{' '}
            {perm === 'unsupported' ? (
              <span className="muted">Seu navegador não suporta notificações.</span>
            ) : perm === 'granted' ? (
              <>
                <span className="good-text"><Icon name="check" size={16} /> Permitidas</span>{' '}
                <button className="btn btn-ghost small" onClick={() => notify('Teste de lembrete', 'Assim chegarão seus lembretes de estudo.')}>
                  Testar
                </button>
              </>
            ) : (
              <button className="btn btn-secondary small" onClick={async () => setPerm(await requestNotificationPermission())}>
                Permitir notificações
              </button>
            )}
          </li>
          <li>
            <strong>Calendário (recomendado)</strong> — baixe um arquivo .ics e importe no Google Agenda, Apple Calendário ou Outlook. Os alarmes tocam mesmo com o app fechado.{' '}
            <button
              className="btn btn-secondary small"
              disabled={!reminders.times.length || !reminders.days.length}
              onClick={() =>
                downloadFile(
                  'lembretes-estudo.ics',
                  buildICS({
                    title: `Estudar ${pack.language.name} (${pack.exam.name})`,
                    description: `Meta: ${pr.dailyMinutes} min. Abra o app, faça as lições do dia e revise os flashcards.`,
                    times: reminders.times,
                    days: reminders.days,
                    minutes: pr.dailyMinutes,
                    startDate: today(),
                    until: pr.examDate,
                  }),
                  'text/calendar',
                )
              }
            >
              <Icon name="calendar" size={18} /> Baixar lembretes (.ics)
            </button>
          </li>
        </ol>
      </Card>
    </div>
  );
}
