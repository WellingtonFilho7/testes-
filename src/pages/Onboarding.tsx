import { useMemo, useState } from 'react';
import { ExerciseRunner } from '../components/ExerciseRunner';
import { Card } from '../components/ui';
import { addDays, formatDate, today, WEEKDAY_SHORT } from '../core/dates';
import { placementResult, placementTest } from '../core/exercises';
import { lessonsInRange } from '../core/lessons';
import { FEASIBILITY_TEXT, generatePlan } from '../core/planner';
import { getState, setActivePack, updatePack, type Profile } from '../core/store';
import type { LanguagePack } from '../core/types';
import { getPack, PACKS } from '../packs';
import { navigate } from '../router';
import { Icon } from '../components/Icon';

export function Onboarding() {
  const existing = getState();
  const [packId, setPackId] = useState(existing.activePack ?? PACKS[0].id);
  const pack = getPack(packId)!;
  const prev = existing.packs[packId]?.profile;
  const [step, setStep] = useState(0);
  const [name, setName] = useState(prev?.name ?? '');
  const [startLevel, setStartLevel] = useState(prev?.startLevel ?? pack.levels[0].id);
  const [targetLevel, setTargetLevel] = useState(prev?.targetLevel ?? pack.levels[pack.levels.length - 1].id);
  const [examDate, setExamDate] = useState(prev?.examDate ?? '');
  const [dailyMinutes, setDailyMinutes] = useState(prev?.dailyMinutes ?? 30);
  const [studyDays, setStudyDays] = useState<number[]>(prev?.studyDays ?? [0, 1, 2, 3, 4]);
  const [test, setTest] = useState<ReturnType<typeof placementTest> | null>(null);
  const [placementMsg, setPlacementMsg] = useState<string | null>(null);

  const selectPack = (id: string) => {
    setPackId(id);
    const p = getPack(id)!;
    const pr = getState().packs[id]?.profile;
    setStartLevel(pr?.startLevel ?? p.levels[0].id);
    setTargetLevel(pr?.targetLevel ?? p.levels[p.levels.length - 1].id);
  };

  const startIdx = pack.levels.findIndex((l) => l.id === startLevel);
  const targetIdx = pack.levels.findIndex((l) => l.id === targetLevel);

  const plan = useMemo(() => {
    const completed = new Set(Object.keys(getState().packs[packId]?.lessons ?? {}));
    return generatePlan({
      lessons: lessonsInRange(pack, startLevel, targetLevel),
      completed,
      dailyMinutes,
      studyDays,
      examDate: examDate || undefined,
    });
  }, [pack, packId, startLevel, targetLevel, dailyMinutes, studyDays, examDate]);

  const finish = () => {
    const profile: Profile = {
      name: name.trim(),
      startLevel,
      targetLevel: targetIdx < startIdx ? startLevel : targetLevel,
      examDate: examDate || undefined,
      dailyMinutes,
      studyDays,
      dailyXpGoal: Math.round(dailyMinutes * 2),
      newCardsPerDay: prev?.newCardsPerDay ?? Math.max(5, Math.round(dailyMinutes / 3)),
      createdAt: prev?.createdAt ?? today(),
    };
    updatePack(packId, (p) => ({ ...p, profile, plan }));
    setActivePack(packId);
    navigate('/');
  };

  if (test) {
    return (
      <ExerciseRunner
        pack={pack}
        title="Teste de nivelamento"
        mode="exam"
        exercises={test.map((t) => t.exercise)}
        onExit={() => setTest(null)}
        onFinish={(r) => {
          const res: Record<string, { correct: number; total: number }> = {};
          r.answers.forEach((a, i) => {
            const lv = test[i].levelId;
            res[lv] ??= { correct: 0, total: 0 };
            res[lv].correct += a.score;
            res[lv].total += 1;
          });
          const lv = placementResult(pack, res);
          setStartLevel(lv);
          if (pack.levels.findIndex((l) => l.id === targetLevel) < pack.levels.findIndex((l) => l.id === lv)) setTargetLevel(lv);
          setPlacementMsg(`Resultado: ${Math.round(r.score * 100)}% de acertos. Nível sugerido: ${pack.levels.find((l) => l.id === lv)?.name}.`);
          setTest(null);
        }}
      />
    );
  }

  const steps = ['Idioma', 'Nível atual', 'Objetivo', 'Disponibilidade', 'Seu plano'];

  return (
    <div className="onboarding">
      <ol className="stepper" aria-label="Etapas">
        {steps.map((s, i) => (
          <li key={s} className={i === step ? 'current' : i < step ? 'done' : ''} aria-current={i === step ? 'step' : undefined}>
            <span>{i + 1}</span> {s}
          </li>
        ))}
      </ol>

      {step === 0 && (
        <Card title="O que você vai estudar?">
          <div className="pack-list">
            {PACKS.map((p) => (
              <button key={p.id} className={`pack-option ${p.id === packId ? 'selected' : ''}`} onClick={() => selectPack(p.id)}>
                <span className="flag">{p.language.flag}</span>
                <span>
                  <strong>{p.title}</strong>
                  <span className="muted block">{p.description}</span>
                </span>
              </button>
            ))}
          </div>
          <label className="field">
            Como podemos te chamar? (opcional)
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Seu nome" />
          </label>
          <ExamBlurb pack={pack} />
          <Nav onNext={() => setStep(1)} />
        </Card>
      )}

      {step === 1 && (
        <Card title="Qual é o seu nível atual?">
          <p className="muted">Escolha o nível em que você quer começar. Se não tiver certeza, faça o teste de nivelamento (cerca de {pack.levels.length * 3} questões).</p>
          <button className="btn btn-secondary" onClick={() => setTest(placementTest(pack, 3))}>
            <Icon name="target" size={18} /> Fazer teste de nivelamento
          </button>
          {placementMsg && <p className="info-box">{placementMsg}</p>}
          <LevelPicker pack={pack} value={startLevel} onChange={setStartLevel} />
          <Nav onBack={() => setStep(0)} onNext={() => setStep(2)} />
        </Card>
      )}

      {step === 2 && (
        <Card title="Qual é o seu objetivo?">
          <p className="muted">Nível que você quer alcançar no {pack.exam.name}:</p>
          <LevelPicker pack={pack} value={targetLevel} onChange={setTargetLevel} minIndex={startIdx} />
          <label className="field">
            Data da prova (opcional)
            <input type="date" value={examDate} min={addDays(today(), 7)} onChange={(e) => setExamDate(e.target.value)} />
          </label>
          <p className="muted small">Com uma data, o plano distribui o conteúdo até a prova e reserva a última semana para simulados e revisão.</p>
          <Nav onBack={() => setStep(1)} onNext={() => setStep(3)} />
        </Card>
      )}

      {step === 3 && (
        <Card title="Quanto tempo você tem?">
          <AvailabilityFields dailyMinutes={dailyMinutes} setDailyMinutes={setDailyMinutes} studyDays={studyDays} setStudyDays={setStudyDays} />
          <Nav onBack={() => setStep(2)} onNext={() => setStep(4)} disabled={!studyDays.length} />
        </Card>
      )}

      {step === 4 && (
        <Card title="Seu plano de estudos">
          <ul className="plan-summary">
            <li>
              <strong>Trilha:</strong> de {pack.levels[startIdx].name} até {pack.levels[Math.max(startIdx, targetIdx)].name} ({plan.pendingLessons} lições)
            </li>
            <li>
              <strong>Ritmo:</strong> {dailyMinutes} min/dia, {studyDays.length} dia(s) por semana ({studyDays.map((d) => WEEKDAY_SHORT[d]).join(', ')})
            </li>
            <li>
              <strong>Conclusão prevista:</strong> {formatDate(plan.endDate, { day: '2-digit', month: 'long', year: 'numeric' })}
              {examDate && ' (data da prova)'}
            </li>
            {examDate && (
              <li>
                <strong>Tempo necessário:</strong> ~{plan.requiredMinutes} min por dia de estudo
              </li>
            )}
          </ul>
          <p className={`info-box feas-${plan.feasibility}`}>{FEASIBILITY_TEXT[plan.feasibility]}</p>
          <p className="muted small">Cada dia combina lições novas (~75% do tempo) com revisão de flashcards (~25%). Se você atrasar, o app mostra o atraso e redistribui as lições com um toque.</p>
          <Nav onBack={() => setStep(3)} onNext={finish} nextLabel="Começar a estudar" />
        </Card>
      )}
    </div>
  );
}

function Nav({ onBack, onNext, nextLabel = 'Continuar', disabled }: { onBack?: () => void; onNext: () => void; nextLabel?: string; disabled?: boolean }) {
  return (
    <div className="row space nav-row">
      {onBack ? (
        <button className="btn btn-ghost" onClick={onBack}>
          <Icon name="back" size={18} /> Voltar
        </button>
      ) : (
        <span />
      )}
      <button className="btn btn-primary" onClick={onNext} disabled={disabled}>
        {nextLabel}
      </button>
    </div>
  );
}

export function ExamBlurb({ pack }: { pack: LanguagePack }) {
  return (
    <details className="exam-blurb">
      <summary>Sobre o {pack.exam.name}</summary>
      <p>{pack.exam.description}</p>
      <ul>
        {pack.exam.sections.map((s) => (
          <li key={s.id}>
            <strong>{s.name}:</strong> {s.description}
          </li>
        ))}
      </ul>
      <p className="muted small">{pack.exam.disclaimer}</p>
    </details>
  );
}

export function LevelPicker({ pack, value, onChange, minIndex = 0 }: { pack: LanguagePack; value: string; onChange: (id: string) => void; minIndex?: number }) {
  return (
    <div className="level-picker" role="radiogroup">
      {pack.levels.map((l, i) => (
        <button
          key={l.id}
          role="radio"
          aria-checked={l.id === value}
          disabled={i < minIndex}
          className={`level-option ${l.id === value ? 'selected' : ''}`}
          onClick={() => onChange(l.id)}
        >
          <span className="level-name">{l.name}</span>
          <span className="badge">{l.cefr}</span>
          <span className="muted block">{l.description}</span>
        </button>
      ))}
    </div>
  );
}

export function AvailabilityFields({
  dailyMinutes,
  setDailyMinutes,
  studyDays,
  setStudyDays,
}: {
  dailyMinutes: number;
  setDailyMinutes: (n: number) => void;
  studyDays: number[];
  setStudyDays: (d: number[]) => void;
}) {
  return (
    <>
      <div className="field">
        <span>Minutos por dia de estudo</span>
        <div className="chips">
          {[10, 15, 20, 30, 45, 60, 90].map((m) => (
            <button key={m} className={`chip ${dailyMinutes === m ? 'selected' : ''}`} onClick={() => setDailyMinutes(m)}>
              {m} min
            </button>
          ))}
        </div>
      </div>
      <div className="field">
        <span>Dias de estudo</span>
        <div className="chips">
          {WEEKDAY_SHORT.map((d, i) => (
            <button
              key={d}
              aria-pressed={studyDays.includes(i)}
              className={`chip ${studyDays.includes(i) ? 'selected' : ''}`}
              onClick={() => setStudyDays(studyDays.includes(i) ? studyDays.filter((x) => x !== i) : [...studyDays, i].sort())}
            >
              {d}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
