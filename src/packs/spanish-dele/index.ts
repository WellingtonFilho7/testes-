/**
 * Pacote de exemplo: mostra como adaptar o app a outro idioma e exame.
 * Copie esta pasta, troque o conteúdo e registre o pacote em src/packs/index.ts.
 */
import type { LanguagePack } from '../../core/types';
import { ex, fill, gmc, li, order, pr, q, v } from '../helpers';

export const spanishDele: LanguagePack = {
  id: 'spanish-dele',
  title: 'Espanhol — DELE (exemplo)',
  description: 'Pacote demonstrativo (A1–A2) que mostra como a mesma estrutura serve para outro idioma e exame.',
  language: {
    code: 'es',
    name: 'Espanhol',
    nativeName: 'Español',
    dir: 'ltr',
    speechLang: 'es-ES',
    flag: '🇪🇸',
    keyboard: [['á', 'é', 'í', 'ó', 'ú', 'ñ', 'ü', '¿', '¡']],
  },
  exam: {
    name: 'DELE',
    fullName: 'Diplomas de Español como Lengua Extranjera (Instituto Cervantes)',
    description:
      'Os DELE certificam o nível de espanhol do A1 ao C2 do Quadro Europeu (QECR), avaliando compreensão de leitura, compreensão auditiva, expressão escrita e expressão oral.',
    sections: [
      { id: 'reading', name: 'Comprensión de lectura', description: 'Textos e perguntas de compreensão.' },
      { id: 'vocabulary', name: 'Léxico', description: 'Vocabulário em contexto.' },
      { id: 'grammar', name: 'Gramática', description: 'Formas e estruturas.' },
    ],
    minutesPerQuestion: 1.5,
    disclaimer: 'Pacote de demonstração com conteúdo reduzido. Consulte o Instituto Cervantes para o formato oficial de cada nível.',
    tips: ['Leia as instruções de cada tarefa com atenção.', 'Cuidado com os falsos cognatos entre português e espanhol.'],
  },
  levels: [
    {
      id: 'a1',
      name: 'A1',
      cefr: 'A1',
      description: 'Apresentações, ser/estar, números e rotina básica.',
      examInfo: 'Corresponde ao DELE A1.',
      canDo: ['Apresentar-se.', 'Fazer perguntas simples.', 'Usar ser e estar em frases básicas.'],
      units: [
        {
          id: 'es-a1',
          title: 'Presentaciones',
          subtitle: 'Ser, estar e pronomes',
          vocab: [
            v('es-a1-v1', 'hola', 'hola', 'olá'),
            v('es-a1-v2', 'buenos días', 'buenos días', 'bom dia'),
            v('es-a1-v3', 'llamarse', 'llamarse', 'chamar-se', 'verbo'),
            v('es-a1-v4', 'vivir', 'vivir', 'morar; viver', 'verbo'),
            v('es-a1-v5', 'trabajar', 'trabajar', 'trabalhar', 'verbo'),
            v('es-a1-v6', 'encantado/a', 'encantado/a', 'muito prazer'),
            v('es-a1-v7', 'apellido', 'apellido', 'sobrenome', 'falso cognato'),
            v('es-a1-v8', 'oficina', 'oficina', 'escritório', 'falso cognato'),
          ],
          grammar: [
            {
              id: 'ser-estar',
              title: 'Ser x estar',
              explanation: ['**Ser**: identidade, origem, profissão. **Estar**: localização e estados passageiros.'],
              examples: [
                { text: 'Soy brasileño.', meaning: 'Sou brasileiro.' },
                { text: 'Estoy cansado.', meaning: 'Estou cansado.' },
              ],
              exercises: [
                gmc('es-a1-g1', '"Eu sou professora":', ['Soy profesora.', 'Estoy profesora.', 'Es profesora.']),
                fill('es-a1-g2', 'Madrid ___ en España. (estar)', ['está']),
                order('es-a1-g3', 'Me llamo Ana', 'Eu me chamo Ana.'),
              ],
            },
          ],
          reading: [
            {
              id: 'lucia',
              title: 'Lucía',
              text: 'Hola, me llamo Lucía. Soy de Sevilla, pero vivo en Madrid. Trabajo en una oficina en el centro. Hoy estoy un poco cansada.',
              translation: 'Olá, eu me chamo Lucía. Sou de Sevilha, mas moro em Madri. Trabalho num escritório no centro. Hoje estou um pouco cansada.',
              questions: [
                q('es-a1-r1', 'Onde Lucía mora?', ['Em Madri', 'Em Sevilha', 'Em Barcelona']),
                q('es-a1-r2', 'Onde ela trabalha?', ['Num escritório', 'Numa oficina mecânica', 'Numa escola'], '"Oficina" em espanhol = escritório.'),
              ],
            },
          ],
          listening: [li('es-a1-l1', 'Mucho gusto', 'mucho gusto', 'muito prazer'), li('es-a1-l2', '¿De dónde eres?', 'de dónde eres', 'de onde você é?')],
          pronunciation: [pr('es-a1-p1', 'Me llamo', 'me yamo', 'eu me chamo', 'O "ll" soa como "i" ou "j" suave, conforme a região.')],
          writing: [
            {
              id: 'presentate',
              title: 'Preséntate',
              instructions: 'Escreva 3 frases: nome, origem e onde mora.',
              minWords: 8,
              keywordGroups: [['me llamo', 'soy'], ['vivo']],
              checklist: ['Usei "ser" para a origem.', 'Usei "vivir" para onde moro.'],
              model: 'Hola, me llamo Pedro. Soy de Brasil. Vivo en Recife.',
            },
          ],
          practical: [
            {
              id: 'tandem',
              title: 'Apresente-se a um nativo',
              description: 'Use um app de intercâmbio de idiomas e apresente-se em espanhol.',
              steps: ['Hola, me llamo…', 'Soy de…', '¿Y tú?'],
              skill: 'pratica',
              minutes: 10,
            },
          ],
          exam: [
            ex('es-a1-e1', 'grammar', 'Yo ___ en Buenos Aires.', ['vivo', 'vive', 'vivimos', 'vivir']),
            ex('es-a1-e2', 'vocabulary', '¿Cuál es tu ___? — Gómez.', ['apellido', 'nombre de pila', 'oficina', 'edad']),
          ],
        },
      ],
    },
    {
      id: 'a2',
      name: 'A2',
      cefr: 'A2',
      description: 'Passado (pretérito perfecto/indefinido), compras e planos.',
      examInfo: 'Corresponde ao DELE A2.',
      canDo: ['Contar o que fez.', 'Fazer compras.'],
      units: [
        {
          id: 'es-a2',
          title: 'De compras',
          subtitle: 'Pretérito indefinido',
          vocab: [
            v('es-a2-v1', 'comprar', 'comprar', 'comprar', 'verbo'),
            v('es-a2-v2', 'barato', 'barato', 'barato'),
            v('es-a2-v3', 'caro', 'caro', 'caro'),
            v('es-a2-v4', 'ayer', 'ayer', 'ontem'),
            v('es-a2-v5', '¿cuánto cuesta?', 'cuánto cuesta', 'quanto custa?'),
          ],
          grammar: [
            {
              id: 'indefinido',
              title: 'Pretérito indefinido',
              explanation: ['Ações concluídas num momento passado: compré, compraste, compró, compramos, comprasteis, compraron.'],
              examples: [{ text: 'Ayer compré pan.', meaning: 'Ontem comprei pão.' }],
              exercises: [fill('es-a2-g1', 'Ayer yo ___ un libro. (comprar)', ['compré', 'compre'])],
            },
          ],
          reading: [],
          listening: [li('es-a2-l1', '¿Cuánto cuesta?', 'cuánto cuesta', 'quanto custa?')],
          pronunciation: [pr('es-a2-p1', 'barato', 'barato', 'barato')],
          writing: [],
          practical: [],
          exam: [ex('es-a2-e1', 'grammar', 'Ayer nosotros ___ al mercado.', ['fuimos', 'vamos', 'iremos', 'ir'])],
        },
      ],
    },
  ],
};
