import { useEffect, useState, type ReactNode } from 'react';
import { speak, ttsSupported } from '../core/speech';
import type { LanguagePack } from '../core/types';
import { Icon } from './Icon';

/** Renderiza **negrito** simples. */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith('**') && p.endsWith('**') ? (
          <strong key={i}>
            <Auto text={p.slice(2, -2)} />
          </strong>
        ) : (
          <Auto key={i} text={p} />
        ),
      )}
    </>
  );
}

const RTL_CHAR = /[֐-׿؀-ۿ]/;

/** Isola trechos em escrita da direita para a esquerda dentro de texto em português. */
function Auto({ text }: { text: string }) {
  if (!RTL_CHAR.test(text)) return <>{text}</>;
  // trechos que começam e terminam com letra hebraica (pontuação final fica no contexto LTR)
  const parts = text.split(/([֐-׿](?:[֐-׿\s"'׳״\-–.,?!()0-9]*[֐-׿])?)/g);
  return (
    <>
      {parts.map((p, i) =>
        RTL_CHAR.test(p) ? (
          <bdi key={i} dir="rtl" className="t-inline">
            {p}
          </bdi>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  );
}

/** Texto no idioma-alvo, com direção e fonte apropriadas. */
export function Target({ pack, children, className = '', as = 'span' }: { pack: LanguagePack; children: ReactNode; className?: string; as?: 'span' | 'div' | 'p' }) {
  const Tag = as;
  return (
    <Tag dir={pack.language.dir} lang={pack.language.code} className={`target ${className}`}>
      {children}
    </Tag>
  );
}

export function SpeakButton({ pack, text, label = 'Ouvir', size = 'md', auto = false }: { pack: LanguagePack; text: string; label?: string; size?: 'sm' | 'md' | 'lg'; auto?: boolean }) {
  const [playing, setPlaying] = useState(false);
  const play = async (rate?: number) => {
    setPlaying(true);
    await speak(text, pack.language.speechLang, rate);
    setPlaying(false);
  };
  useEffect(() => {
    if (auto) void play();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, auto]);
  if (!ttsSupported()) return null;
  return (
    <span className="speak-group">
      <button type="button" className={`btn btn-icon speak ${size} ${playing ? 'playing' : ''}`} onClick={() => play()} aria-label={`${label}: ${text}`} title={label}>
        <Icon name="speaker" size={size === 'lg' ? 26 : size === 'sm' ? 16 : 20} />
      </button>
      {size === 'lg' && (
        <button type="button" className="btn btn-ghost small" onClick={() => play(0.6)} title="Ouvir devagar">
          <Icon name="slow" size={18} /> Devagar
        </button>
      )}
    </span>
  );
}

export function ProgressBar({ value, label, tone = 'accent' }: { value: number; label?: string; tone?: 'accent' | 'good' | 'warn' }) {
  const pct = Math.max(0, Math.min(1, value)) * 100;
  return (
    <div className={`progress tone-${tone}`} role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
      <div className="progress-fill" style={{ width: `${pct}%` }} />
    </div>
  );
}

export function Ring({ value, size = 96, stroke = 10, children }: { value: number; size?: number; stroke?: number; children?: ReactNode }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const v = Math.max(0, Math.min(1, value));
  return (
    <div className="ring" style={{ width: size, height: size }}>
      <svg width={size} height={size} aria-hidden>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--track)" strokeWidth={stroke} />
        {v > 0 && <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={v >= 1 ? 'var(--good)' : 'var(--accent)'}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${c * v} ${c}`}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />}
      </svg>
      <div className="ring-label">{children}</div>
    </div>
  );
}

export function Card({ title, actions, children, className = '' }: { title?: ReactNode; actions?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={`card ${className}`}>
      {(title || actions) && (
        <header className="card-head">
          {title && <h2>{title}</h2>}
          {actions && <div className="card-actions">{actions}</div>}
        </header>
      )}
      {children}
    </section>
  );
}

export function Stat({ label, value, sub }: { label: string; value: ReactNode; sub?: ReactNode }) {
  return (
    <div className="stat">
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
      {sub && <div className="stat-sub">{sub}</div>}
    </div>
  );
}

export function Empty({ children }: { children: ReactNode }) {
  return <div className="empty">{children}</div>;
}

export function Toast({ message, onClose }: { message: string; onClose: () => void }) {
  useEffect(() => {
    const t = setTimeout(onClose, 8000);
    return () => clearTimeout(t);
  }, [message, onClose]);
  return (
    <div className="toast" role="status">
      <span>{message}</span>
      <button className="btn btn-ghost small" onClick={onClose} aria-label="Fechar">
        <Icon name="close" size={18} />
      </button>
    </div>
  );
}
