import type { LanguagePack } from '../core/types';

/** Teclado virtual do idioma (insere caracteres no campo ativo). */
export function Keyboard({ pack, onKey, onBackspace }: { pack: LanguagePack; onKey: (ch: string) => void; onBackspace: () => void }) {
  const rows = pack.language.keyboard;
  if (!rows) return null;
  return (
    <div className="keyboard" dir={pack.language.dir} lang={pack.language.code} aria-label="Teclado virtual">
      {rows.map((row, i) => (
        <div className="kb-row" key={i}>
          {row.map((k) => (
            <button type="button" key={k} className="kb-key target" onMouseDown={(e) => e.preventDefault()} onClick={() => onKey(k)}>
              {k}
            </button>
          ))}
        </div>
      ))}
      <div className="kb-row">
        <button type="button" className="kb-key kb-wide" onMouseDown={(e) => e.preventDefault()} onClick={() => onKey(' ')}>
          espaço
        </button>
        <button type="button" className="kb-key" onMouseDown={(e) => e.preventDefault()} onClick={onBackspace} aria-label="Apagar">
          ⌫
        </button>
      </div>
    </div>
  );
}
