/**
 * Modelo de conteúdo genérico. Um "pacote de idioma" (LanguagePack) descreve
 * o idioma, o exame de proficiência e a trilha de níveis → unidades.
 * Para estudar outro idioma/exame basta criar um novo pacote em src/packs/.
 */

export type Skill =
  | 'vocabulario'
  | 'gramatica'
  | 'leitura'
  | 'escrita'
  | 'audicao'
  | 'pronuncia'
  | 'pratica'
  | 'exame';

export const SKILLS: Skill[] = [
  'vocabulario',
  'gramatica',
  'leitura',
  'escrita',
  'audicao',
  'pronuncia',
  'pratica',
  'exame',
];

export const SKILL_LABELS: Record<Skill, string> = {
  vocabulario: 'Vocabulário',
  gramatica: 'Gramática',
  leitura: 'Leitura',
  escrita: 'Escrita',
  audicao: 'Compreensão auditiva',
  pronuncia: 'Pronúncia',
  pratica: 'Atividade prática',
  exame: 'Preparação para o exame',
};

export const SKILL_ICONS: Record<Skill, string> = {
  vocabulario: '🔤',
  gramatica: '🧩',
  leitura: '📖',
  escrita: '✍️',
  audicao: '🎧',
  pronuncia: '🗣️',
  pratica: '🌍',
  exame: '🎯',
};

/** Texto no idioma-alvo, com transliteração e tradução opcionais. */
export interface Phrase {
  text: string;
  translit?: string;
  meaning: string;
}

export interface VocabItem {
  id: string;
  term: string;
  translit?: string;
  meaning: string;
  /** classe gramatical / observação curta (ex.: "verbo", "fem.") */
  pos?: string;
  example?: Phrase;
}

export interface MCQuestion {
  id: string;
  prompt: string;
  /** o enunciado está no idioma-alvo? (define direção RTL e áudio) */
  promptInTarget?: boolean;
  /** dica/tradução do enunciado */
  promptHint?: string;
  options: string[];
  optionsInTarget?: boolean;
  answer: number;
  explanation?: string;
}

export interface FillQuestion {
  id: string;
  /** frase com "___" no lugar da lacuna */
  sentence: string;
  /** respostas aceitas */
  answers: string[];
  hint?: string;
  explanation?: string;
}

export interface OrderQuestion {
  id: string;
  /** palavras na ordem correta */
  words: string[];
  meaning: string;
}

export type GrammarExercise =
  | ({ kind: 'mc' } & MCQuestion)
  | ({ kind: 'fill' } & FillQuestion)
  | ({ kind: 'order' } & OrderQuestion);

export interface GrammarPoint {
  id: string;
  title: string;
  /** parágrafos de explicação (aceita **negrito**) */
  explanation: string[];
  examples: Phrase[];
  exercises: GrammarExercise[];
}

export interface ReadingText {
  id: string;
  title: string;
  text: string;
  translation: string;
  glossary?: { term: string; meaning: string }[];
  questions: MCQuestion[];
}

export type ListeningItem = Phrase & { id: string };

export interface PronunciationItem extends Phrase {
  id: string;
  tip?: string;
}

export interface WritingPrompt {
  id: string;
  title: string;
  instructions: string;
  minWords: number;
  /** cada grupo é uma lista de alternativas; basta uma aparecer no texto */
  keywordGroups: string[][];
  checklist: string[];
  model: string;
}

export interface PracticalTask {
  id: string;
  title: string;
  description: string;
  steps: string[];
  skill: Skill;
  minutes: number;
}

export type ExamSection = 'completion' | 'restatement' | 'reading' | 'vocabulary' | 'grammar';

export interface ExamQuestion extends MCQuestion {
  section: ExamSection;
  passage?: string;
}

export interface Unit {
  id: string;
  title: string;
  subtitle: string;
  vocab: VocabItem[];
  grammar: GrammarPoint[];
  reading: ReadingText[];
  listening: ListeningItem[];
  pronunciation: PronunciationItem[];
  writing: WritingPrompt[];
  practical: PracticalTask[];
  exam: ExamQuestion[];
}

export interface Level {
  id: string;
  /** rótulo curto (ex.: "א Aleph") */
  name: string;
  /** equivalência aproximada no QECR */
  cefr: string;
  description: string;
  /** como esse nível se relaciona com o exame */
  examInfo: string;
  /** perfil esperado ao concluir o nível */
  canDo: string[];
  units: Unit[];
}

export interface ExamInfo {
  name: string;
  fullName: string;
  description: string;
  sections: { id: ExamSection; name: string; description: string }[];
  /** minutos por questão no simulado */
  minutesPerQuestion: number;
  disclaimer: string;
  tips: string[];
}

export interface LanguageInfo {
  code: string;
  name: string;
  nativeName: string;
  dir: 'rtl' | 'ltr';
  /** código BCP-47 usado por síntese e reconhecimento de voz */
  speechLang: string;
  /** teclado virtual (linhas de teclas) */
  keyboard?: string[][];
  flag: string;
}

export interface LanguagePack {
  id: string;
  title: string;
  description: string;
  language: LanguageInfo;
  exam: ExamInfo;
  levels: Level[];
}

/* ------------------------------------------------------------------ */
/* Lições geradas a partir das unidades                                */
/* ------------------------------------------------------------------ */

export type LessonKind =
  | 'vocab'
  | 'grammar'
  | 'listening'
  | 'pronunciation'
  | 'reading'
  | 'writing'
  | 'practical'
  | 'exam';

export interface Lesson {
  id: string;
  kind: LessonKind;
  skill: Skill;
  levelId: string;
  unitId: string;
  /** id do item de conteúdo (gramática, leitura, etc.), quando aplicável */
  refId?: string;
  title: string;
  minutes: number;
  /** índice global na trilha (ordem recomendada) */
  order: number;
}
