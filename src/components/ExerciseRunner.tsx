import { useEffect, useMemo, useRef, useState } from 'react';
import { isScored, type Exercise, type MCExercise, type OrderExercise, type TypeExercise } from '../core/exercises';
import { listenOnce, recognitionSupported, recorderSupported, startRecording, hasVoice } from '../core/speech';
import { useAppState } from '../core/store';
import { checkAnswer, keywordCoverage, shuffle, similarity, wordCount, type AnswerVerdict } from '../core/text';
import { SKILL_LABELS, type LanguagePack, type PracticalTask, type PronunciationItem, type Skill, type WritingPrompt } from '../core/types';
import { Keyboard } from './Keyboard';
import { ProgressBar, Rich, SpeakButton, Target } from './ui';
import { Icon, SkillIcon } from './Icon';
import { GlossText } from './Gloss';

export interface RunResult {
  score: number;
  correct: number;
  total: number;
  seconds: number;
  breakdown: Partial<Record<Skill, { correct: number; total: number }>>;
  answers: { exercise: Exercise; score: number }[];
}

interface Props {
  pack: LanguagePack;
  exercises: Exercise[];
  title: string;
  /** "exam": sem correção imediata, com cronômetro e revisão no final */
  mode?: 'practice' | 'exam';
  timeLimitMin?: number;
  onFinish: (r: RunResult) => void;
  onExit: () => void;
}

export function ExerciseRunner({ pack, exercises, title, mode = 'practice', timeLimitMin, onFinish, onExit }: Props) {
  const [index, setIndex] = useState(0);
  const [scores, setScores] = useState<Record<number, number>>({});
  const started = useRef(Date.now());
  const [now, setNow] = useState(Date.now());
  const finished = useRef(false);

  useEffect(() => {
    if (!timeLimitMin) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [timeLimitMin]);

  const finish = (finalScores: Record<number, number>) => {
    if (finished.current) return;
    finished.current = true;
    const breakdown: RunResult['breakdown'] = {};
    const answers: RunResult['answers'] = [];
    let correct = 0;
    let total = 0;
    exercises.forEach((e, i) => {
      if (!isScored(e)) return;
      const s = finalScores[i] ?? 0;
      const skill = (e as { skill: Skill }).skill;
      const b = (breakdown[skill] ??= { correct: 0, total: 0 });
      b.correct += s;
      b.total += 1;
      correct += s;
      total += 1;
      answers.push({ exercise: e, score: s });
    });
    onFinish({
      score: total ? correct / total : 1,
      correct: Math.round(correct * 10) / 10,
      total,
      seconds: Math.round((Date.now() - started.current) / 1000),
      breakdown,
      answers,
    });
  };

  const remaining = timeLimitMin ? Math.max(0, timeLimitMin * 60 - Math.floor((now - started.current) / 1000)) : null;
  useEffect(() => {
    if (remaining === 0) finish(scores);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remaining]);

  const ex = exercises[index];
  const next = (score?: number) => {
    const s = score === undefined ? scores : { ...scores, [index]: score };
    if (score !== undefined) setScores(s);
    if (index + 1 >= exercises.length) finish(s);
    else setIndex(index + 1);
  };

  if (!ex) return null;
  return (
    <div className="runner">
      <div className="runner-top">
        <button className="btn btn-ghost" onClick={onExit} aria-label="Sair da sessão">
          <Icon name="close" size={22} />
        </button>
        <div className="runner-progress">
          <div className="runner-title">{title}</div>
          <ProgressBar value={index / exercises.length} label="Progresso da sessão" />
        </div>
        {remaining !== null && (
          <div className={`timer ${remaining < 60 ? 'warn' : ''}`} aria-live="off">
            <Icon name="clock" size={16} /> {Math.floor(remaining / 60)}:{String(remaining % 60).padStart(2, '0')}
          </div>
        )}
        <div className="runner-count">
          {index + 1}/{exercises.length}
        </div>
      </div>
      <div className="runner-body" key={index}>
        <ExerciseView pack={pack} ex={ex} mode={mode} onDone={next} />
      </div>
    </div>
  );
}

function ExerciseView({ pack, ex, mode, onDone }: { pack: LanguagePack; ex: Exercise; mode: 'practice' | 'exam'; onDone: (score?: number) => void }) {
  switch (ex.type) {
    case 'learn':
      return <LearnView pack={pack} items={ex.items} onDone={() => onDone()} />;
    case 'grammar-intro':
      return (
        <div className="ex">
          <SkillTag skill="gramatica" />
          <h2>{ex.point.title}</h2>
          {ex.point.explanation.map((p, i) => (
            <p key={i}>
              <Rich text={p} />
            </p>
          ))}
          <div className="examples">
            {ex.point.examples.map((e, i) => (
              <div className="example" key={i}>
                <div className="example-line">
                  <Target pack={pack} className="big">
                    {e.text}
                  </Target>
                  <SpeakButton pack={pack} text={e.text} size="sm" />
                </div>
                {e.translit && <div className="translit">{e.translit}</div>}
                <div className="muted">{e.meaning}</div>
              </div>
            ))}
          </div>
          <button className="btn btn-primary" onClick={() => onDone()}>
            Praticar
          </button>
        </div>
      );
    case 'read-intro':
      return <ReadIntro pack={pack} ex={ex} onDone={() => onDone()} />;
    case 'mc':
      return <MCView pack={pack} ex={ex} mode={mode} onDone={onDone} />;
    case 'type':
      return <TypeView pack={pack} ex={ex} onDone={onDone} />;
    case 'order':
      return <OrderView pack={pack} ex={ex} onDone={onDone} />;
    case 'speak':
      return <SpeakView pack={pack} item={ex.item} onDone={onDone} />;
    case 'write':
      return <WriteView pack={pack} prompt={ex.prompt} onDone={onDone} />;
    case 'practical':
      return <PracticalView task={ex.task} onDone={onDone} />;
  }
}

function SkillTag({ skill }: { skill: Skill }) {
  return (
    <div className={`skill-tag skill-${skill}`}>
      <SkillIcon skill={skill} size={16} /> {SKILL_LABELS[skill]}
    </div>
  );
}

function Feedback({ verdict, children }: { verdict: 'correct' | 'wrong' | 'typo' | 'partial'; children?: React.ReactNode }) {
  const label = { correct: 'Correto!', wrong: 'Não foi dessa vez', typo: 'Quase: só um erro de digitação', partial: 'Parcialmente correto' }[verdict];
  return (
    <div className={`feedback fb-${verdict}`} role="status">
      <strong>{label}</strong>
      {children}
    </div>
  );
}

/* ---------------- aprender vocabulário ---------------- */

function LearnView({ pack, items, onDone }: { pack: LanguagePack; items: import('../core/types').VocabItem[]; onDone: () => void }) {
  const { settings } = useAppState();
  return (
    <div className="ex">
      <SkillTag skill="vocabulario" />
      <h2>Palavras novas</h2>
      <p className="muted">Ouça cada palavra e repita em voz alta. Elas entrarão nos seus flashcards de repetição espaçada.</p>
      <div className="learn-grid">
        {items.map((it) => (
          <div className="learn-card" key={it.id}>
            <div className="learn-term">
              <Target pack={pack} className="big">
                {it.term}
              </Target>
              <SpeakButton pack={pack} text={it.term} size="sm" />
            </div>
            {settings.showTranslit && it.translit && <div className="translit">{it.translit}</div>}
            <div>{it.meaning}</div>
            {it.pos && <div className="pos">{it.pos}</div>}
          </div>
        ))}
      </div>
      <button className="btn btn-primary" onClick={onDone}>
        Começar exercícios
      </button>
    </div>
  );
}

/* ---------------- texto de leitura ---------------- */

function ReadIntro({ pack, ex, onDone }: { pack: LanguagePack; ex: Extract<Exercise, { type: 'read-intro' }>; onDone: () => void }) {
  const [showTr, setShowTr] = useState(false);
  return (
    <div className="ex">
      <SkillTag skill="leitura" />
      <h2>{ex.text.title}</h2>
      <p className="muted">Leia com calma e tente entender sem a tradução. Toque numa palavra para ver o significado e ouvir.</p>
      <div className="passage">
        <GlossText pack={pack} text={ex.text.text} className="passage-text" />
        <SpeakButton pack={pack} text={ex.text.text} size="lg" label="Ouvir o texto" />
      </div>
      {ex.text.glossary && (
        <div className="glossary">
          <strong>Glossário:</strong>
          {ex.text.glossary.map((g) => (
            <span key={g.term} className="gloss">
              <Target pack={pack}>{g.term}</Target> — {g.meaning}
            </span>
          ))}
        </div>
      )}
      <button className="btn btn-ghost" onClick={() => setShowTr(!showTr)}>
        {showTr ? 'Ocultar tradução' : 'Mostrar tradução'}
      </button>
      {showTr && <p className="translation">{ex.text.translation}</p>}
      <button className="btn btn-primary" onClick={onDone}>
        Responder perguntas
      </button>
    </div>
  );
}

/* ---------------- múltipla escolha ---------------- */

function MCView({ pack, ex, mode, onDone }: { pack: LanguagePack; ex: MCExercise; mode: 'practice' | 'exam'; onDone: (s: number) => void }) {
  const { settings } = useAppState();
  const [chosen, setChosen] = useState<number | null>(null);
  const [showPassage, setShowPassage] = useState(true);
  const answered = chosen !== null;
  const correct = chosen === ex.answer;

  const choose = (i: number) => {
    if (answered) return;
    if (mode === 'exam') return onDone(i === ex.answer ? 1 : 0);
    setChosen(i);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const n = Number(e.key);
      if (!answered && n >= 1 && n <= ex.options.length) choose(n - 1);
      else if (answered && e.key === 'Enter') onDone(correct ? 1 : 0);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <div className="ex">
      <SkillTag skill={ex.skill} />
      {ex.passage && (
        <details className="passage" open={showPassage} onToggle={(e) => setShowPassage((e.target as HTMLDetailsElement).open)}>
          <summary>{ex.passage.title}</summary>
          <Target pack={pack} as="p" className="passage-text">
            {ex.passage.text}
          </Target>
        </details>
      )}
      <div className="prompt">
        {ex.audio && <SpeakButton pack={pack} text={ex.audio} size="lg" auto={settings.autoplayAudio} />}
        {ex.hidePrompt && !answered ? (
          <div className="muted">Ouça e escolha o significado.</div>
        ) : ex.promptInTarget ? (
          <Target pack={pack} className="prompt-text big">
            {ex.prompt}
          </Target>
        ) : (
          <div className="prompt-text">
            <Rich text={ex.prompt} />
          </div>
        )}
      </div>
      {ex.promptHint && (settings.showTranslit || !ex.promptInTarget || answered) && !(ex.hidePrompt && !answered) && <div className="translit">{ex.promptHint}</div>}
      <div className="options">
        {ex.options.map((o, i) => {
          const cls = !answered ? '' : i === ex.answer ? 'opt-correct' : i === chosen ? 'opt-wrong' : 'opt-dim';
          return (
            <button key={i} className={`option ${cls}`} onClick={() => choose(i)} disabled={answered}>
              <span className="opt-key">{i + 1}</span>
              {ex.optionsInTarget ? <Target pack={pack}>{o}</Target> : <span>{o}</span>}
            </button>
          );
        })}
      </div>
      {answered && (
        <>
          <Feedback verdict={correct ? 'correct' : 'wrong'}>{ex.explanation && <p><Rich text={ex.explanation} /></p>}</Feedback>
          <button className="btn btn-primary" onClick={() => onDone(correct ? 1 : 0)} autoFocus>
            Continuar
          </button>
        </>
      )}
    </div>
  );
}

/* ---------------- digitação ---------------- */

function useInsert(ref: React.RefObject<HTMLInputElement | HTMLTextAreaElement | null>, value: string, set: (v: string) => void) {
  return {
    onKey: (ch: string) => {
      const el = ref.current;
      const start = el?.selectionStart ?? value.length;
      const end = el?.selectionEnd ?? value.length;
      const nv = value.slice(0, start) + ch + value.slice(end);
      set(nv);
      requestAnimationFrame(() => {
        el?.focus();
        el?.setSelectionRange(start + ch.length, start + ch.length);
      });
    },
    onBackspace: () => {
      const el = ref.current;
      const start = el?.selectionStart ?? value.length;
      const end = el?.selectionEnd ?? value.length;
      const from = start === end ? Math.max(0, start - 1) : start;
      set(value.slice(0, from) + value.slice(end));
      requestAnimationFrame(() => {
        el?.focus();
        el?.setSelectionRange(from, from);
      });
    },
  };
}

function TypeView({ pack, ex, onDone }: { pack: LanguagePack; ex: TypeExercise; onDone: (s: number) => void }) {
  const { settings } = useAppState();
  const [value, setValue] = useState('');
  const [verdict, setVerdict] = useState<AnswerVerdict | null>(null);
  const [showKb, setShowKb] = useState(true);
  const [showHint, setShowHint] = useState(false);
  const ref = useRef<HTMLInputElement>(null);
  const kb = useInsert(ref, value, setValue);
  const score = verdict === 'correct' ? 1 : verdict === 'typo' ? 0.75 : 0;

  const check = () => {
    if (verdict) return onDone(score);
    setVerdict(checkAnswer(value, ex.answers));
  };

  return (
    <div className="ex">
      <SkillTag skill={ex.skill} />
      <div className="prompt">
        {ex.audio && <SpeakButton pack={pack} text={ex.audio} size="lg" auto={settings.autoplayAudio} />}
        {ex.promptInTarget ? (
          <Target pack={pack} className="prompt-text big">
            {ex.prompt}
          </Target>
        ) : (
          <div className="prompt-text">
            <Rich text={ex.prompt} />
          </div>
        )}
      </div>
      {ex.hint && (
        <button className="btn btn-ghost small" onClick={() => setShowHint(true)} disabled={showHint}>
          {showHint ? `Dica: ${ex.hint}` : <><Icon name="bulb" size={16} /> Ver dica</>}
        </button>
      )}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          check();
        }}
      >
        <input
          ref={ref}
          className={`answer-input ${ex.answerInTarget ? 'target' : ''} ${verdict ? `in-${verdict}` : ''}`}
          dir={ex.answerInTarget ? pack.language.dir : 'ltr'}
          lang={ex.answerInTarget ? pack.language.code : 'pt'}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          readOnly={!!verdict}
          autoFocus
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          aria-label="Sua resposta"
          placeholder="Digite sua resposta"
        />
        {ex.answerInTarget && pack.language.keyboard && !verdict && (
          <>
            <button type="button" className="btn btn-ghost small" onClick={() => setShowKb(!showKb)}>
              <Icon name="keyboard" size={18} /> {showKb ? 'Ocultar teclado' : 'Mostrar teclado'}
            </button>
            {showKb && <Keyboard pack={pack} {...kb} />}
          </>
        )}
        {verdict && (
          <Feedback verdict={verdict}>
            {verdict !== 'correct' && (
              <p>
                Resposta: <Target pack={pack}>{ex.answers[0]}</Target>
              </p>
            )}
            {ex.explanation && <p>{ex.explanation}</p>}
          </Feedback>
        )}
        <button type="submit" className="btn btn-primary" disabled={!value.trim() && !verdict}>
          {verdict ? 'Continuar' : 'Verificar'}
        </button>
        {!verdict && (
          <button type="button" className="btn btn-ghost" onClick={() => setVerdict('wrong')}>
            Não sei
          </button>
        )}
      </form>
    </div>
  );
}

/* ---------------- ordenar palavras ---------------- */

function OrderView({ pack, ex, onDone }: { pack: LanguagePack; ex: OrderExercise; onDone: (s: number) => void }) {
  const bank = useMemo(() => {
    let s = shuffle(ex.words.map((w, i) => ({ w, i })));
    if (ex.words.length > 1 && s.every((x, i) => x.i === i)) s = [...s].reverse();
    return s;
  }, [ex]);
  const [picked, setPicked] = useState<number[]>([]);
  const [checked, setChecked] = useState<boolean | null>(null);
  const sentence = picked.map((i) => bank[i].w).join(' ');
  const correct = sentence === ex.words.join(' ');

  return (
    <div className="ex">
      <SkillTag skill={ex.skill} />
      <div className="prompt-text">
        Monte a frase: <strong>{ex.meaning}</strong>
      </div>
      <div className="order-line" dir={pack.language.dir}>
        {picked.length === 0 && <span className="muted">Toque nas palavras abaixo…</span>}
        {picked.map((bi, k) => (
          <button key={k} className="chip target" disabled={checked !== null} onClick={() => setPicked(picked.filter((_, j) => j !== k))}>
            {bank[bi].w}
          </button>
        ))}
      </div>
      <div className="order-bank" dir={pack.language.dir}>
        {bank.map((b, bi) => (
          <button key={bi} className="chip target" disabled={picked.includes(bi) || checked !== null} onClick={() => setPicked([...picked, bi])}>
            {b.w}
          </button>
        ))}
      </div>
      {checked !== null && (
        <Feedback verdict={correct ? 'correct' : 'wrong'}>
          {!correct && (
            <p>
              Resposta: <Target pack={pack}>{ex.words.join(' ')}</Target>
            </p>
          )}
        </Feedback>
      )}
      <button
        className="btn btn-primary"
        disabled={checked === null && picked.length !== bank.length}
        onClick={() => (checked === null ? setChecked(correct) : onDone(correct ? 1 : 0))}
      >
        {checked === null ? 'Verificar' : 'Continuar'}
      </button>
    </div>
  );
}

/* ---------------- pronúncia ---------------- */

function SpeakView({ pack, item, onDone }: { pack: LanguagePack; item: PronunciationItem; onDone: (s: number) => void }) {
  const [state, setState] = useState<'idle' | 'listening' | 'recording'>('idle');
  const [best, setBest] = useState<number | null>(null);
  const [heard, setHeard] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [selfScore, setSelfScore] = useState<number | null>(null);
  const stopRef = useRef<(() => void) | null>(null);
  const recRef = useRef<{ stop: () => Promise<string> } | null>(null);
  const canRecognize = recognitionSupported();

  const tryRecognize = async () => {
    setError(null);
    setState('listening');
    const { promise, stop } = listenOnce(pack.language.speechLang);
    stopRef.current = stop;
    try {
      const r = await promise;
      const sims = r.alternatives.map((a) => similarity(a, item.text));
      const i = sims.indexOf(Math.max(...sims));
      setHeard(r.alternatives[i]);
      setBest((b) => Math.max(b ?? 0, sims[i]));
    } catch (e) {
      const msg = (e as Error).message;
      setError(
        msg === 'not-allowed'
          ? 'Permissão de microfone negada. Libere o microfone nas configurações do navegador.'
          : msg === 'no-speech'
            ? 'Não ouvi nada. Tente de novo, mais perto do microfone.'
            : `Não foi possível reconhecer a fala (${msg}). Use a gravação para se autoavaliar.`,
      );
    } finally {
      setState('idle');
    }
  };

  const toggleRecord = async () => {
    if (state === 'recording') {
      const url = await recRef.current?.stop();
      if (url) setAudioUrl(url);
      setState('idle');
      return;
    }
    try {
      recRef.current = await startRecording();
      setState('recording');
    } catch {
      setError('Não foi possível acessar o microfone.');
    }
  };

  const recognizedScore = best === null ? null : best >= 0.85 ? 1 : best >= 0.6 ? 0.7 : 0.3;
  const final = recognizedScore ?? selfScore;

  return (
    <div className="ex">
      <SkillTag skill="pronuncia" />
      <div className="prompt">
        <SpeakButton pack={pack} text={item.text} size="lg" />
        <Target pack={pack} className="prompt-text huge">
          {item.text}
        </Target>
      </div>
      <div className="translit">{item.translit}</div>
      <div className="muted">{item.meaning}</div>
      {item.tip && <p className="tip"><Icon name="bulb" size={18} /> <span>{item.tip}</span></p>}
      {!hasVoice(pack.language.speechLang) && (
        <p className="warn-box">Seu dispositivo não tem uma voz em {pack.language.name} instalada; o áudio pode soar estranho. Use a transliteração como guia.</p>
      )}

      <div className="speak-actions">
        {canRecognize && (
          <button className={`btn btn-primary ${state === 'listening' ? 'pulse' : ''}`} onClick={state === 'listening' ? () => stopRef.current?.() : tryRecognize}>
            <Icon name="mic" size={20} /> {state === 'listening' ? 'Ouvindo… (toque para parar)' : 'Falar e avaliar'}
          </button>
        )}
        {recorderSupported() && (
          <button className={`btn ${state === 'recording' ? 'btn-danger pulse' : 'btn-secondary'}`} onClick={toggleRecord} disabled={state === 'listening'}>
            {state === 'recording' ? <><Icon name="stop" size={16} /> Parar gravação</> : <><Icon name="record" size={16} /> Gravar e comparar</>}
          </button>
        )}
      </div>
      {error && <p className="warn-box">{error}</p>}
      {best !== null && (
        <Feedback verdict={best >= 0.85 ? 'correct' : best >= 0.6 ? 'partial' : 'wrong'}>
          <p>
            Entendi: <Target pack={pack}>{heard}</Target> — semelhança {Math.round(best * 100)}%
          </p>
          {best < 0.85 && <p>Ouça de novo (experimente o modo devagar) e repita.</p>}
        </Feedback>
      )}
      {audioUrl && (
        <div className="self-eval">
          <p>Ouça sua gravação e compare com o áudio original:</p>
          <audio src={audioUrl} controls />
          {recognizedScore === null && (
            <div className="row">
              <span>Como foi?</span>
              {[
                ['Precisa melhorar', 0.3],
                ['Quase', 0.7],
                ['Igual ao modelo', 1],
              ].map(([l, s]) => (
                <button key={l as string} className={`btn small ${selfScore === s ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setSelfScore(s as number)}>
                  {l}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
      {!canRecognize && !recorderSupported() && <p className="muted">Seu navegador não permite usar o microfone aqui. Repita em voz alta e avalie você mesmo.</p>}
      <div className="row">
        <button className="btn btn-primary" onClick={() => onDone(final ?? 0.5)} disabled={final === null && (canRecognize || recorderSupported())}>
          Continuar
        </button>
        {final === null && (
          <button className="btn btn-ghost" onClick={() => onDone(0.5)}>
            Pular (repeti em voz alta)
          </button>
        )}
      </div>
    </div>
  );
}

/* ---------------- produção escrita ---------------- */

function WriteView({ pack, prompt, onDone }: { pack: LanguagePack; prompt: WritingPrompt; onDone: (s: number) => void }) {
  const draftKey = `rascunho:${prompt.id}`;
  const [text, setText] = useState(() => localStorage.getItem(draftKey) ?? '');
  const [evaluated, setEvaluated] = useState(false);
  const [checks, setChecks] = useState<boolean[]>(prompt.checklist.map(() => false));
  const [showKb, setShowKb] = useState(false);
  const ref = useRef<HTMLTextAreaElement>(null);
  const kb = useInsert(ref, text, setText);
  const words = wordCount(text);
  const coverage = keywordCoverage(text, prompt.keywordGroups);

  useEffect(() => {
    localStorage.setItem(draftKey, text);
  }, [draftKey, text]);

  const kwScore = coverage.filter(Boolean).length / Math.max(1, coverage.length);
  const checkScore = checks.filter(Boolean).length / Math.max(1, checks.length);
  const lenScore = Math.min(1, words / prompt.minWords);
  const score = 0.35 * kwScore + 0.4 * checkScore + 0.25 * lenScore;

  return (
    <div className="ex">
      <SkillTag skill="escrita" />
      <h2>{prompt.title}</h2>
      <p>{prompt.instructions}</p>
      <textarea
        ref={ref}
        className="writing target"
        dir={pack.language.dir}
        lang={pack.language.code}
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={8}
        aria-label="Seu texto"
        placeholder="Escreva aqui…"
      />
      <div className="row space">
        <span className={words >= prompt.minWords ? 'good-text' : 'muted'}>
          {words} palavra(s) · mínimo {prompt.minWords}
        </span>
        {pack.language.keyboard && (
          <button type="button" className="btn btn-ghost small" onClick={() => setShowKb(!showKb)}>
            <Icon name="keyboard" size={18} /> {showKb ? 'Ocultar teclado' : 'Teclado'}
          </button>
        )}
      </div>
      {showKb && <Keyboard pack={pack} {...kb} />}

      {!evaluated ? (
        <button className="btn btn-primary" disabled={words < Math.ceil(prompt.minWords / 2)} onClick={() => setEvaluated(true)}>
          Avaliar meu texto
        </button>
      ) : (
        <div className="write-eval">
          <h3>Elementos esperados</h3>
          <ul className="checks">
            {prompt.keywordGroups.map((g, i) => (
              <li key={i} className={coverage[i] ? 'ok' : 'miss'}>
                <span className={`cov ${coverage[i] ? 'on' : ''}`} aria-label={coverage[i] ? 'usada' : 'ainda não usada'}>{coverage[i] ? <Icon name="check" size={14} /> : null}</span> <Target pack={pack}>{g.join(' / ')}</Target>
              </li>
            ))}
          </ul>
          <h3>Autoavaliação</h3>
          <p className="muted">Compare com o texto-modelo e marque o que você cumpriu:</p>
          <ul className="checks">
            {prompt.checklist.map((c, i) => (
              <li key={i}>
                <label>
                  <input type="checkbox" checked={checks[i]} onChange={(e) => setChecks(checks.map((x, j) => (j === i ? e.target.checked : x)))} /> {c}
                </label>
              </li>
            ))}
          </ul>
          <h3>Texto-modelo</h3>
          <div className="passage">
            <Target pack={pack} as="p" className="passage-text">
              {prompt.model}
            </Target>
            <SpeakButton pack={pack} text={prompt.model} size="sm" />
          </div>
          <p className="muted">Dica: peça a um professor ou falante nativo para corrigir seu texto, ou cole-o num corretor. Seu rascunho fica salvo neste dispositivo.</p>
          <div className="row space">
            <strong>Nota estimada: {Math.round(score * 100)}%</strong>
            <button className="btn btn-primary" onClick={() => onDone(score)}>
              Concluir
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------------- atividade prática ---------------- */

function PracticalView({ task, onDone }: { task: PracticalTask; onDone: (s: number) => void }) {
  const [done, setDone] = useState<boolean[]>(task.steps.map(() => false));
  const count = done.filter(Boolean).length;
  return (
    <div className="ex">
      <SkillTag skill="pratica" />
      <h2>{task.title}</h2>
      <p>{task.description}</p>
      <p className="muted meta"><span><Icon name="clock" size={16} /> cerca de {task.minutes} min</span><span><SkillIcon skill={task.skill} size={16} /> {SKILL_LABELS[task.skill]}</span></p>
      <ul className="checks">
        {task.steps.map((s, i) => (
          <li key={i}>
            <label>
              <input type="checkbox" checked={done[i]} onChange={(e) => setDone(done.map((x, j) => (j === i ? e.target.checked : x)))} /> <Rich text={s} />
            </label>
          </li>
        ))}
      </ul>
      <div className="row">
        <button className="btn btn-primary" disabled={count === 0} onClick={() => onDone(count / task.steps.length)}>
          {count === task.steps.length ? 'Concluí a atividade' : `Concluir (${count}/${task.steps.length} etapas)`}
        </button>
      </div>
    </div>
  );
}
