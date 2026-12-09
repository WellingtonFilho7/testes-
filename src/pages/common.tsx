import type { Exercise } from '../core/exercises';
import { emptyPackState, useAppState, type PackState } from '../core/store';
import { SKILL_LABELS, type LanguagePack, type Skill } from '../core/types';
import { getPack, PACKS } from '../packs';
import type { RunResult } from '../components/ExerciseRunner';
import { Rich, Ring, Target } from '../components/ui';
import { Icon } from '../components/Icon';

/** Elogio no idioma estudado, mostrado no fim de uma boa sessão. */
const PRAISE: Record<string, { text: string; translit: string; meaning: string }> = {
  he: { text: 'כָּל הַכָּבוֹד!', translit: 'kol ha-kavód', meaning: 'parabéns, mandou bem' },
  es: { text: '¡Muy bien!', translit: 'muy bien', meaning: 'muito bem' },
};

export function useActive(): { pack: LanguagePack; ps: PackState } {
  const s = useAppState();
  const pack = getPack(s.activePack) ?? PACKS[0];
  return { pack, ps: s.packs[pack.id] ?? emptyPackState() };
}

export function ResultScreen({
  pack,
  result,
  xp,
  onContinue,
  onRetry,
  title,
  showReview,
  extra,
}: {
  pack: LanguagePack;
  result: RunResult;
  xp: number;
  title: string;
  onContinue: () => void;
  onRetry?: () => void;
  showReview?: boolean;
  extra?: React.ReactNode;
}) {
  const pct = Math.round(result.score * 100);
  const msg = pct >= 90 ? 'Excelente!' : pct >= 70 ? 'Muito bem!' : pct >= 50 ? 'Bom progresso. Revise os pontos marcados abaixo.' : 'Vale a pena repetir esta atividade.';
  const praise = PRAISE[pack.language.code];
  const celebrate = !result.total || pct >= 70;
  const wrong = result.answers.filter((a) => a.score < 1);
  return (
    <div className="result">
      <h1>{title}</h1>
      <div className={`result-seal ${celebrate ? 'win' : ''}`}>
        <Ring value={result.total ? result.score : 1} size={148} stroke={12}>
          {result.total ? <strong>{pct}%</strong> : <Icon name="check" size={44} />}
        </Ring>
      </div>
      {celebrate && praise && (
        <p className="result-praise">
          <Target pack={pack}>{praise.text}</Target>
          <span className="muted small">
            {praise.translit}: {praise.meaning}
          </span>
        </p>
      )}
      <p className="lead">{result.total ? msg : 'Atividade concluída!'}</p>
      <div className="result-stats">
        {result.total > 0 && (
          <div>
            <strong>
              {result.correct}/{result.total}
            </strong>
            <span>acertos</span>
          </div>
        )}
        <div>
          <strong>+{xp}</strong>
          <span>XP</span>
        </div>
        <div>
          <strong>{Math.max(1, Math.round(result.seconds / 60))}</strong>
          <span>min</span>
        </div>
      </div>
      {Object.keys(result.breakdown).length > 1 && (
        <table className="table compact">
          <caption>Desempenho por habilidade</caption>
          <tbody>
            {(Object.entries(result.breakdown) as [Skill, { correct: number; total: number }][]).map(([s, b]) => (
              <tr key={s}>
                <th scope="row">{SKILL_LABELS[s]}</th>
                <td>{Math.round((b.correct / b.total) * 100)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {extra}
      {showReview && wrong.length > 0 && (
        <div className="review-list">
          <h2>Revise seus erros</h2>
          {wrong.map(({ exercise }, i) => (
            <ReviewItem key={i} pack={pack} ex={exercise} />
          ))}
        </div>
      )}
      <div className="row center">
        {onRetry && (
          <button className="btn btn-secondary" onClick={onRetry}>
            Refazer
          </button>
        )}
        <button className="btn btn-primary" onClick={onContinue} autoFocus>
          Continuar
        </button>
      </div>
    </div>
  );
}

function ReviewItem({ pack, ex }: { pack: LanguagePack; ex: Exercise }) {
  if (ex.type === 'mc')
    return (
      <div className="review-item">
        {ex.promptInTarget ? <Target pack={pack} as="div">{ex.prompt}</Target> : <div><Rich text={ex.prompt} /></div>}
        <div className="good-text">
          <Icon name="check" size={16} /> {ex.optionsInTarget ? <Target pack={pack}>{ex.options[ex.answer]}</Target> : ex.options[ex.answer]}
        </div>
        {ex.explanation && (
          <div className="muted">
            <Rich text={ex.explanation} />
          </div>
        )}
      </div>
    );
  if (ex.type === 'type')
    return (
      <div className="review-item">
        <div>{ex.prompt}</div>
        <div className="good-text">
          <Icon name="check" size={16} /> <Target pack={pack}>{ex.answers[0]}</Target>
        </div>
      </div>
    );
  if (ex.type === 'order')
    return (
      <div className="review-item">
        <div>{ex.meaning}</div>
        <div className="good-text">
          <Icon name="check" size={16} /> <Target pack={pack}>{ex.words.join(' ')}</Target>
        </div>
      </div>
    );
  return null;
}
