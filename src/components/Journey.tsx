/** A jornada: estações (níveis) ligadas por um caminho, com o marcador na posição atual. */
import { levelProgress } from '../core/stats';
import type { PackState } from '../core/store';
import type { LanguagePack, Level } from '../core/types';

export function levelGlyph(level: Level): { glyph: string; label: string } {
  const [first, ...rest] = level.name.split(' ');
  return rest.length ? { glyph: first, label: rest.join(' ') } : { glyph: level.name, label: level.cefr };
}

export function Journey({ pack, ps, currentLevelId, selectedLevelId, onSelect, compact = false }: { pack: LanguagePack; ps: PackState; currentLevelId?: string; selectedLevelId?: string; onSelect?: (id: string) => void; compact?: boolean }) {
  const prog = levelProgress(pack, ps);
  const pr = ps.profile;
  const a = pr ? pack.levels.findIndex((l) => l.id === pr.startLevel) : 0;
  const b = pr ? pack.levels.findIndex((l) => l.id === pr.targetLevel) : pack.levels.length - 1;
  const cur = currentLevelId ? pack.levels.findIndex((l) => l.id === currentLevelId) : -1;
  // fração do caminho percorrida: níveis concluídos + parte do nível atual
  const n = pack.levels.length;
  const done = prog.reduce((s, p, i) => (i < cur ? s + 1 : i === cur ? s + p.done / Math.max(1, p.total) : s), 0);
  const fill = n > 1 ? Math.min(1, done / (n - 1)) : 1;

  return (
    <div className={`journey ${compact ? 'compact' : ''}`} style={{ ['--n' as string]: n }}>
      <div className="journey-track" aria-hidden>
        <div className="journey-fill" style={{ width: `${fill * 100}%` }} />
      </div>
      <ol className="journey-stations">
        {pack.levels.map((lv, i) => {
          const p = prog[i];
          const { glyph, label } = levelGlyph(lv);
          const complete = p.done === p.total;
          const state = complete ? 'done' : i === cur ? 'current' : i < a || i > b ? 'outside' : 'ahead';
          const Tag = onSelect ? 'button' : 'div';
          return (
            <li key={lv.id} className={`station st-${state} ${i === b ? 'goal' : ''} ${lv.id === selectedLevelId ? 'selected' : ''}`}>
              <Tag className="station-dot" {...(onSelect ? { onClick: () => onSelect(lv.id), type: 'button' as const, 'aria-pressed': lv.id === selectedLevelId } : {})} aria-label={`${lv.name}, ${p.done} de ${p.total} lições${i === b ? ', sua meta' : ''}`}>
                <span className="station-glyph" lang={pack.language.code}>
                  {glyph}
                </span>
                {i === cur && <span className="station-ring" aria-hidden />}
              </Tag>
              <span className="station-label">{label}</span>
              {!compact && (
                <span className="station-meta">
                  {lv.cefr}, {p.done}/{p.total}
                </span>
              )}
              {i === b && <span className="station-goal">meta</span>}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
