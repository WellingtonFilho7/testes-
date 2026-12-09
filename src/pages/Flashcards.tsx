import { useEffect, useRef, useState } from 'react';
import { Card, Empty, SpeakButton, Target } from '../components/ui';
import { formatDate, today } from '../core/dates';
import { findVocab } from '../core/exercises';
import { dueCards } from '../core/planActions';
import { cardStage, GRADE_LABELS, previewIntervals, type Grade } from '../core/srs';
import { cardStages } from '../core/stats';
import { addCards, getState, reviewCard, updateSettings, useAppState } from '../core/store';
import { navigate } from '../router';
import { useActive } from './common';
import { Icon } from '../components/Icon';

export function FlashcardsPage() {
  const { pack, ps } = useActive();
  const { settings } = useAppState();
  const [queue, setQueue] = useState<string[] | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [done, setDone] = useState(0);
  const [tab, setTab] = useState<'review' | 'browse'>('review');
  const shownAt = useRef(Date.now());
  const { due, fresh, totalFresh } = dueCards(ps);
  const stages = cardStages(ps);

  const start = () => {
    setQueue([...due.map((c) => c.id), ...fresh.map((c) => c.id)]);
    setDone(0);
    setRevealed(false);
    shownAt.current = Date.now();
  };

  const currentId = queue?.[0];
  const item = currentId ? findVocab(pack, currentId) : undefined;
  const card = currentId ? ps.cards[currentId] : undefined;

  const grade = (g: Grade) => {
    if (!queue || !currentId) return;
    const secs = Math.min(60, (Date.now() - shownAt.current) / 1000);
    reviewCard(pack.id, currentId, g, secs);
    const rest = queue.slice(1);
    // cartões errados voltam ao fim da fila desta sessão
    setQueue(g === 0 ? [...rest, currentId] : rest);
    if (g !== 0) setDone((d) => d + 1);
    setRevealed(false);
    shownAt.current = Date.now();
  };

  useEffect(() => {
    if (!queue) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return;
      if (!revealed && (e.key === ' ' || e.key === 'Enter')) {
        e.preventDefault();
        setRevealed(true);
      } else if (revealed && ['1', '2', '3', '4'].includes(e.key)) grade((Number(e.key) - 1) as Grade);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (queue && item && card) {
    const reverse = settings.reverseCards;
    const prev = previewIntervals(card, today());
    return (
      <div className="page narrow">
        <div className="runner-top">
          <button className="btn btn-ghost" onClick={() => setQueue(null)} aria-label="Encerrar revisão">
            <Icon name="close" size={22} />
          </button>
          <div className="runner-title">Revisão: faltam {queue.length}</div>
        </div>
        <div className={`flashcard ${revealed ? 'revealed' : ''}`}>
          <div className="fc-front">
            {reverse ? (
              <div className="prompt-text">{item.meaning}</div>
            ) : (
              <>
                <Target pack={pack} className="huge">
                  {item.term}
                </Target>
                <SpeakButton pack={pack} text={item.term} auto={settings.autoplayAudio} />
              </>
            )}
            {!card.lastReview && <span className="badge">novo</span>}
          </div>
          {revealed && (
            <div className="fc-back">
              {reverse ? (
                <>
                  <Target pack={pack} className="huge">
                    {item.term}
                  </Target>
                  <SpeakButton pack={pack} text={item.term} auto />
                </>
              ) : (
                <div className="prompt-text">{item.meaning}</div>
              )}
              {item.translit && <div className="translit">{item.translit}</div>}
              {item.pos && <div className="pos">{item.pos}</div>}
            </div>
          )}
        </div>
        {!revealed ? (
          <button className="btn btn-primary wide" onClick={() => setRevealed(true)} autoFocus>
            Mostrar resposta <kbd>espaço</kbd>
          </button>
        ) : (
          <div className="grades">
            {([0, 1, 2, 3] as Grade[]).map((g) => (
              <button key={g} className={`btn grade grade-${g}`} onClick={() => grade(g)}>
                <strong>{GRADE_LABELS[g]}</strong>
                <span className="small">{g === 0 ? 'repetir' : `${prev[g]} d`}</span>
                <kbd>{g + 1}</kbd>
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="page">
      <header className="page-head">
        <div>
          <h1>Flashcards</h1>
          <p className="muted">Repetição espaçada (SM-2): quanto melhor você lembra, mais o cartão demora a voltar.</p>
        </div>
        <div className="tabs" role="tablist">
          <button role="tab" aria-selected={tab === 'review'} className={tab === 'review' ? 'active' : ''} onClick={() => setTab('review')}>
            Revisar
          </button>
          <button role="tab" aria-selected={tab === 'browse'} className={tab === 'browse' ? 'active' : ''} onClick={() => setTab('browse')}>
            Meus cartões ({Object.keys(ps.cards).length})
          </button>
        </div>
      </header>

      {tab === 'review' && (
        <>
          {queue && !currentId && (
            <div className="info-box">
              Sessão concluída: {done} cartão(ões) revisado(s). Volte amanhã para a próxima rodada!
            </div>
          )}
          <Card title="Hoje">
            <div className="stats-row">
              <div>
                <strong>{due.length}</strong> para revisar
              </div>
              <div>
                <strong>{fresh.length}</strong> novos (limite diário)
              </div>
              <div>
                <strong>{totalFresh}</strong> novos na fila
              </div>
            </div>
            <div className="row">
              <button className="btn btn-primary" disabled={!due.length && !fresh.length} onClick={start}>
                {due.length || fresh.length ? 'Começar revisão' : 'Tudo em dia'}
              </button>
              <label className="toggle">
                <input type="checkbox" checked={settings.reverseCards} onChange={(e) => updateSettings({ reverseCards: e.target.checked })} />
                Modo produção (ver em português, lembrar no idioma-alvo)
              </label>
            </div>
          </Card>
          <Card title="Estágios dos seus cartões">
            <div className="stats-row">
              <div>
                <strong>{stages.novo}</strong> novos
              </div>
              <div>
                <strong>{stages.aprendendo}</strong> aprendendo
              </div>
              <div>
                <strong>{stages.jovem}</strong> jovens (&lt;21 d)
              </div>
              <div>
                <strong>{stages.maduro}</strong> maduros (≥21 d)
              </div>
            </div>
          </Card>
          <Card title="Adicionar vocabulário">
            <p className="muted small">As palavras entram automaticamente ao concluir lições de vocabulário. Também é possível adicionar um nível inteiro de uma vez:</p>
            <div className="chips">
              {pack.levels.map((l) => {
                const ids = l.units.flatMap((u) => u.vocab.map((v) => v.id));
                const missing = ids.filter((id) => !getState().packs[pack.id]?.cards[id]).length;
                return (
                  <button key={l.id} className="chip" disabled={!missing} onClick={() => addCards(pack.id, ids)}>
                    {l.name} {missing ? `(+${missing})` : <Icon name="check" size={14} label="todas adicionadas" />}
                  </button>
                );
              })}
            </div>
          </Card>
        </>
      )}

      {tab === 'browse' &&
        (Object.keys(ps.cards).length ? (
          <table className="table">
            <thead>
              <tr>
                <th>Palavra</th>
                <th>Significado</th>
                <th>Estágio</th>
                <th>Próxima revisão</th>
              </tr>
            </thead>
            <tbody>
              {Object.values(ps.cards)
                .sort((a, b) => a.due.localeCompare(b.due))
                .map((c) => {
                  const v = findVocab(pack, c.id);
                  if (!v) return null;
                  return (
                    <tr key={c.id}>
                      <td>
                        <Target pack={pack}>{v.term}</Target>
                      </td>
                      <td>{v.meaning}</td>
                      <td>{cardStage(c)}</td>
                      <td>{c.lastReview ? formatDate(c.due) : '—'}</td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        ) : (
          <Empty>
            Nenhum cartão ainda. Faça uma lição de vocabulário na{' '}
            <button className="link" onClick={() => navigate('/trilha')}>
              trilha
            </button>
            .
          </Empty>
        ))}
    </div>
  );
}
