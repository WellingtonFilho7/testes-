import type { LanguagePack } from '../../core/types';
import { aleph } from './aleph';
import { bet } from './bet';
import { dalet } from './dalet';
import { gimel } from './gimel';
import { hei, vav } from './hei-vav';

export const hebrewYael: LanguagePack = {
  id: 'hebrew-yael',
  title: 'Hebraico — YAEL',
  description: 'Trilha do alfabeto ao nível de isenção, alinhada aos níveis de hebraico (Aleph–Vav) usados na classificação pelo YAEL.',
  language: {
    code: 'he',
    name: 'Hebraico',
    nativeName: 'עברית',
    dir: 'rtl',
    speechLang: 'he-IL',
    flag: '🇮🇱',
    keyboard: [
      ['ק', 'ר', 'א', 'ט', 'ו', 'ן', 'ם', 'פ'],
      ['ש', 'ד', 'ג', 'כ', 'ע', 'י', 'ח', 'ל', 'ך', 'ף'],
      ['ז', 'ס', 'ב', 'ה', 'נ', 'מ', 'צ', 'ת', 'ץ'],
    ],
  },
  exam: {
    name: 'YAEL',
    fullName: 'יע"ל — exame de proficiência em hebraico (NITE, Israel)',
    description:
      'O YAEL é aplicado pelo Centro Nacional de Exames e Avaliação de Israel (NITE) a candidatos cuja língua materna não é o hebraico. É um exame de múltipla escolha que avalia o domínio da língua por meio de completar frases, reformulação e compreensão de textos. As universidades usam a nota para classificar o aluno nos cursos de hebraico (Aleph a Vav) ou isentá-lo.',
    sections: [
      { id: 'completion', name: 'Completar frases (השלמת משפטים)', description: 'Escolher a palavra ou expressão que completa a frase: vocabulário, gramática e conectivos.' },
      { id: 'restatement', name: 'Reformulação (ניסוח מחדש)', description: 'Escolher a frase que preserva o sentido da frase original.' },
      { id: 'reading', name: 'Compreensão de leitura (הבנת הנקרא)', description: 'Ler textos e responder perguntas sobre ideias, detalhes e vocabulário.' },
    ],
    minutesPerQuestion: 1.2,
    disclaimer:
      'As faixas de pontuação, a duração e o formato exato do YAEL podem mudar e as notas exigidas variam entre instituições. Confira sempre as informações oficiais do NITE e da sua universidade. O YAEL é escrito e de múltipla escolha; as atividades de escuta, fala e escrita deste app desenvolvem sua proficiência real e preparam para os cursos de hebraico.',
    tips: [
      'Nas questões de completar frases, identifique primeiro a relação lógica (causa, contraste, consequência, finalidade).',
      'Na reformulação, desconfie de opções que repetem palavras do original mas mudam o sentido.',
      'Atenção a quantificadores (כל, רוב, חלק) e modalidade (חייב, עשוי, ייתכן).',
      'Na leitura, leia as perguntas antes do texto e volte ao trecho relevante.',
      'Administre o tempo: não fique preso numa questão difícil.',
    ],
  },
  levels: [aleph, bet, gimel, dalet, hei, vav],
};
