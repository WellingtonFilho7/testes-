/**
 * Texto no idioma-alvo em que cada palavra pode ser tocada para ver
 * significado, transliteração e ouvir a pronúncia (glossário instantâneo).
 */
import { useEffect, useRef, useState } from 'react';
import { normalize } from '../core/text';
import type { LanguagePack } from '../core/types';
import { useAppState } from '../core/store';
import { Icon } from './Icon';
import { speak } from '../core/speech';

interface Entry {
  term: string;
  translit?: string;
  meaning: string;
}

const lexCache = new WeakMap<LanguagePack, Map<string, Entry>>();

function lexicon(pack: LanguagePack): Map<string, Entry> {
  const hit = lexCache.get(pack);
  if (hit) return hit;
  const m = new Map<string, Entry>();
  const add = (term: string, e: Entry) => {
    const k = normalize(term);
    if (k && !m.has(k)) m.set(k, e);
  };
  for (const l of pack.levels)
    for (const u of l.units) {
      for (const v of u.vocab) add(v.term, v);
      for (const r of u.reading) for (const g of r.glossary ?? []) add(g.term, { term: g.term, meaning: g.meaning });
      for (const p of [...u.listening, ...u.pronunciation]) if (!p.text.includes(' ')) add(p.text, { term: p.text, translit: p.translit, meaning: p.meaning });
    }
  lexCache.set(pack, m);
  return m;
}

// prefixos comuns do hebraico (conjunção, artigo, preposições), do mais longo ao mais curto
const HE_PREFIXES = ['וכש', 'ומה', 'וכשה', 'שב', 'של', 'שה', 'שמ', 'כש', 'וב', 'ול', 'ומ', 'וה', 'וש', 'וכ', 'מה', 'לה', 'בה', 'ו', 'ה', 'ב', 'ל', 'מ', 'ש', 'כ'];

export function lookup(pack: LanguagePack, word: string): { entry: Entry; prefix?: string } | undefined {
  const lex = lexicon(pack);
  const w = normalize(word);
  if (!w) return undefined;
  const direct = lex.get(w);
  if (direct) return { entry: direct };
  if (pack.language.code === 'he') {
    for (const p of HE_PREFIXES) {
      if (w.startsWith(p) && w.length - p.length >= 2) {
        const e = lex.get(w.slice(p.length)) ?? lex.get('ה' + w.slice(p.length));
        if (e) return { entry: e, prefix: p };
      }
    }
  }
  return undefined;
}

const PREFIX_HINT: Record<string, string> = {
  ו: 'ו- = "e"',
  ה: 'ה- = artigo "o/a"',
  ב: 'ב- = "em"',
  ל: 'ל- = "para/a"',
  מ: 'מ- = "de"',
  ש: 'ש- = "que"',
  כ: 'כ- = "como"',
};

export function GlossText({ pack, text, className = '', as = 'p' }: { pack: LanguagePack; text: string; className?: string; as?: 'p' | 'div' | 'span' }) {
  const [open, setOpen] = useState<number | null>(null);
  const ref = useRef<HTMLElement>(null);
  const { settings } = useAppState();

  useEffect(() => {
    if (open === null) return;
    const close = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(null);
    };
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null);
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('mousedown', close);
      document.removeEventListener('keydown', esc);
    };
  }, [open]);

  const tokens = text.split(/(\s+)/);
  const Tag = as;
  return (
    <Tag ref={ref as never} dir={pack.language.dir} lang={pack.language.code} className={`target gloss-text ${className}`}>
      {tokens.map((tok, i) => {
        if (/^\s+$/.test(tok) || !tok) return tok;
        const res = lookup(pack, tok);
        const isOpen = open === i;
        return (
          <span key={i} className="gloss-wrap">
            <button
              type="button"
              className={`gloss-word ${res ? 'known' : ''} ${isOpen ? 'open' : ''}`}
              onClick={() => {
                setOpen(isOpen ? null : i);
                if (!isOpen && settings.autoplayAudio) void speak(tok.replace(/[.,!?;:"]/g, ''), pack.language.speechLang);
              }}
              aria-expanded={isOpen}
            >
              {tok}
            </button>
            {isOpen && (
              <span className="gloss-pop" role="dialog" dir="ltr" lang="pt">
                {res ? (
                  <>
                    <span className="gp-term target" dir={pack.language.dir}>
                      {res.entry.term}
                    </span>
                    {res.entry.translit && <span className="gp-translit">{res.entry.translit}</span>}
                    <span className="gp-meaning">{res.entry.meaning}</span>
                    {res.prefix && (
                      <span className="gp-note">
                        Prefixo {res.prefix.split('').map((c) => PREFIX_HINT[c] ?? c).join(' + ')}
                      </span>
                    )}
                  </>
                ) : (
                  <span className="gp-meaning muted">Palavra fora do glossário. Ouça e tente pelo contexto.</span>
                )}
                <button type="button" className="gp-audio" onClick={() => speak(tok.replace(/[.,!?;:"]/g, ''), pack.language.speechLang)}>
                  <Icon name="speaker" size={16} /> Ouvir
                </button>
              </span>
            )}
          </span>
        );
      })}
    </Tag>
  );
}
