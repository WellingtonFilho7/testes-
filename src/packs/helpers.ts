/** Atalhos para escrever conteúdo de pacotes de forma compacta. */
import type { ExamQuestion, ExamSection, GrammarExercise, ListeningItem, MCQuestion, PronunciationItem, VocabItem } from '../core/types';

export const v = (id: string, term: string, translit: string, meaning: string, pos?: string): VocabItem => ({ id, term, translit, meaning, pos });

/** Pergunta de múltipla escolha; a primeira opção é a correta (as opções são embaralhadas na exibição). */
export function mc(
  id: string,
  prompt: string,
  options: string[],
  extra: Partial<Omit<MCQuestion, 'id' | 'prompt' | 'options' | 'answer'>> = {},
): MCQuestion {
  return { id, prompt, options, answer: 0, ...extra };
}

/** Exercício de gramática de múltipla escolha com opções no idioma-alvo. */
export const gmc = (id: string, prompt: string, options: string[], explanation?: string, promptInTarget = false): GrammarExercise => ({
  kind: 'mc',
  ...mc(id, prompt, options, { optionsInTarget: true, promptInTarget, explanation }),
});

export const fill = (id: string, sentence: string, answers: string[], hint?: string, explanation?: string): GrammarExercise => ({
  kind: 'fill',
  id,
  sentence,
  answers,
  hint,
  explanation,
});

export const order = (id: string, sentence: string, meaning: string): GrammarExercise => ({
  kind: 'order',
  id,
  words: sentence.split(' '),
  meaning,
});

export const li = (id: string, text: string, translit: string, meaning: string): ListeningItem => ({ id, text, translit, meaning });

export const pr = (id: string, text: string, translit: string, meaning: string, tip?: string): PronunciationItem => ({ id, text, translit, meaning, tip });

/** Questão no estilo do exame (opções no idioma-alvo; a primeira é a correta). */
export const ex = (
  id: string,
  section: ExamSection,
  prompt: string,
  options: string[],
  explanation?: string,
  promptHint?: string,
): ExamQuestion => ({
  id,
  section,
  prompt,
  options,
  answer: 0,
  promptInTarget: true,
  optionsInTarget: true,
  explanation,
  promptHint,
});

/** Pergunta de leitura com enunciado em português e opções em português. */
export const q = (id: string, prompt: string, options: string[], explanation?: string): MCQuestion => mc(id, prompt, options, { explanation });

/** Pergunta de leitura com enunciado e opções no idioma-alvo. */
export const qt = (id: string, prompt: string, options: string[], promptHint?: string, explanation?: string): MCQuestion =>
  mc(id, prompt, options, { promptInTarget: true, optionsInTarget: true, promptHint, explanation });
