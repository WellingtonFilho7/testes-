import type { Level } from '../../core/types';
import { ex, fill, gmc, li, pr, qt, v } from '../helpers';

export const gimel: Level = {
  id: 'gimel',
  name: 'ג Gimel',
  cefr: 'B1',
  description: 'Futuro, orações condicionais, introdução aos binyanim e à raiz (שורש), saúde e trabalho.',
  examInfo: 'Faixa intermediária de classificação do YAEL (curso nível Gimel).',
  canDo: [
    'Falar de planos usando o futuro.',
    'Reconhecer a raiz e o binyan dos verbos mais comuns.',
    'Lidar com situações de saúde e trabalho.',
  ],
  units: [
    {
      id: 'he-c1',
      title: 'Planos e futuro',
      subtitle: 'Futuro do Pa‘al e frases com אם',
      vocab: [
        v('he-c1-v1', 'תוכנית', 'tochnit', 'plano; programa', 'subst. fem.'),
        v('he-c1-v2', 'חופשה', 'chufsha', 'férias', 'subst. fem.'),
        v('he-c1-v3', 'לטוס', 'latus', 'voar; viajar de avião', 'verbo'),
        v('he-c1-v4', 'לנסוע', "linso'a", 'viajar; ir (de veículo)', 'verbo'),
        v('he-c1-v5', 'בשבוע הבא', 'ba-shavua ha-ba', 'na semana que vem'),
        v('he-c1-v6', 'בעתיד', "ba-'atid", 'no futuro'),
        v('he-c1-v7', 'כרטיס', 'kartis', 'bilhete; passagem'),
        v('he-c1-v8', 'מלון', 'malon', 'hotel'),
        v('he-c1-v9', 'מזג אוויר', 'mezeg avir', 'tempo (clima)'),
        v('he-c1-v10', 'לתכנן', 'letachnen', 'planejar', 'verbo'),
        v('he-c1-v11', 'להזמין', 'lehazmin', 'reservar; encomendar; convidar', 'verbo'),
        v('he-c1-v12', 'אולי', 'ulai', 'talvez'),
        v('he-c1-v13', 'בטח', 'betach', 'claro; com certeza'),
        v('he-c1-v14', 'להחליט', 'lehachlit', 'decidir', 'verbo'),
        v('he-c1-v15', 'להעדיף', "leha'adif", 'preferir', 'verbo'),
        v('he-c1-v16', 'לנוח', 'lanuach', 'descansar', 'verbo'),
      ],
      grammar: [
        {
          id: 'futuro-paal',
          title: 'Futuro do binyan Pa‘al',
          explanation: [
            'O futuro usa **prefixos** (e alguns sufixos): אכתוב (eu), תכתוב (você m./ela), יכתוב (ele), נכתוב (nós), תכתבו (vocês), יכתבו (eles).',
            'Note que **תכתוב** serve para "você (m.)" e "ela" — o contexto ou o pronome desfaz a ambiguidade.',
            'Na fala, o futuro também é usado para pedidos educados: "תסגור את הדלת?" (Você fecha a porta?).',
          ],
          examples: [
            { text: 'מחר אכתוב לך.', translit: 'machar echtov lecha', meaning: 'Amanhã te escrevo.' },
            { text: 'בשבוע הבא נלמד את הפרק.', translit: 'ba-shavua ha-ba nilmad et ha-perek', meaning: 'Na semana que vem estudaremos o capítulo.' },
          ],
          exercises: [
            fill('he-c1-g1', 'מחר אני ___ מכתב. (escrever)', ['אכתוב'], 'prefixo א- para "eu"'),
            fill('he-c1-g2', 'מחר הוא ___ את המבחן. (escrever)', ['יכתוב'], 'prefixo י- para "ele"'),
            gmc('he-c1-g3', '"Nós estudaremos à noite":', ['נלמד בערב.', 'למדנו בערב.', 'ילמדו בערב.']),
            gmc('he-c1-g4', '"Eles vão voar para Eilat":', ['הם יטוסו לאילת.', 'הם טסו לאילת.', 'הם נטוס לאילת.']),
          ],
        },
        {
          id: 'condicional',
          title: 'Condicional real com אם',
          explanation: [
            '**אם** (se) + futuro, e a consequência também no futuro: "אם יהיה מזג אוויר טוב, נלך לים".',
            'Diferente do português ("se fizer"), o hebraico usa o **futuro simples** nas duas partes.',
            '**יהיה / תהיה / יהיו** são as formas de futuro de "ser/haver".',
          ],
          examples: [
            { text: 'אם ירד גשם, נישאר בבית.', translit: 'im yered geshem, nisha’er ba-bayit', meaning: 'Se chover, ficaremos em casa.' },
            { text: 'אם יהיה לי זמן, אבוא.', translit: 'im yihye li zman, avo', meaning: 'Se eu tiver tempo, virei.' },
          ],
          exercises: [
            gmc('he-c1-g5', '"Se chover, ficaremos em casa":', ['אם ירד גשם, נישאר בבית.', 'אם ירד גשם, נשארנו בבית.', 'כי ירד גשם, נישאר בבית.']),
            fill('he-c1-g6', '___ יהיה לי זמן, אבוא. (se)', ['אם']),
            gmc('he-c1-g7', 'Complete: "אם ___ חם, נלך לים."', ['יהיה', 'היה', 'הייתה'], 'Condição futura → יהיה.'),
          ],
        },
      ],
      reading: [
        {
          id: 'eilat',
          title: 'Férias em Eilat',
          text: 'בקיץ הבא אני ועמית נטוס לאילת. נזמין חדר במלון ליד הים. אם מזג האוויר יהיה חם מדי, נבקר במוזיאון בבוקר ונשחה בערב. עמית רוצה לצלול, אבל אני מעדיף לנוח על החוף. עוד לא החלטנו כמה ימים נישאר.',
          translation:
            'No próximo verão eu e Amit voaremos para Eilat. Reservaremos um quarto num hotel perto do mar. Se o tempo estiver quente demais, visitaremos um museu de manhã e nadaremos à noite. Amit quer mergulhar, mas eu prefiro descansar na praia. Ainda não decidimos quantos dias ficaremos.',
          glossary: [
            { term: 'לצלול', meaning: 'mergulhar' },
            { term: 'חוף', meaning: 'praia; costa' },
            { term: 'נשחה', meaning: 'nadaremos' },
          ],
          questions: [
            qt('he-c1-r1', 'מה עמית רוצה לעשות?', ['לצלול', 'לנוח על החוף', 'לבקר במוזיאון'], 'O que Amit quer fazer?'),
            qt('he-c1-r2', 'מה הם עוד לא החליטו?', ['כמה ימים יישארו', 'לאן ייסעו', 'איפה יישנו'], 'O que ainda não decidiram?'),
            qt('he-c1-r3', 'מה יעשו אם יהיה חם מדי?', ['יבקרו במוזיאון בבוקר', 'יחזרו הביתה', 'יישארו במלון כל היום'], 'O que farão se estiver quente demais?'),
          ],
        },
      ],
      listening: [
        li('he-c1-l1', 'מחר נטוס לאילת', 'machar natus le-Eilat', 'amanhã voaremos para Eilat'),
        li('he-c1-l2', 'אם יהיה לי זמן, אבוא', 'im yihye li zman, avo', 'se eu tiver tempo, virei'),
        li('he-c1-l3', 'עוד לא החלטנו', 'od lo hechlatnu', 'ainda não decidimos'),
        li('he-c1-l4', 'אני מעדיף לנוח', "ani ma'adif lanuach", 'eu prefiro descansar'),
      ],
      pronunciation: [
        pr('he-c1-p1', 'מזג אוויר', 'mezeg avir', 'tempo (clima)'),
        pr('he-c1-p2', 'להחליט', 'lehachlit', 'decidir', 'ה suave seguido de ח áspero: le-hach-LIT.'),
        pr('he-c1-p3', 'בשבוע הבא', 'ba-shavua ha-ba', 'na semana que vem'),
        pr('he-c1-p4', 'חופשה', 'chufsha', 'férias'),
      ],
      writing: [
        {
          id: 'planos',
          title: 'E-mail sobre as férias',
          instructions: 'Escreva um e-mail a um amigo contando seus planos para as próximas férias. Use o futuro e pelo menos uma frase com אם.',
          minWords: 35,
          keywordGroups: [['אם'], ['בקיץ', 'בחופשה', 'בשבוע הבא', 'בעתיד'], ['נטוס', 'אטוס', 'ניסע', 'אסע', 'נלך', 'אלך']],
          checklist: ['Comecei e terminei como um e-mail (saudação e despedida).', 'Usei o futuro corretamente.', 'Incluí uma frase condicional com אם.'],
          model: 'שלום דנה! בקיץ ניסע לצפון עם המשפחה. נזמין חדר בצימר ליד הכנרת. אם יהיה חם, נשחה באגם. אני רוצה גם לטייל בגליל. מה התוכניות שלך? להתראות, יוסי.',
        },
      ],
      practical: [
        {
          id: 'roteiro',
          title: 'Roteiro de viagem a Israel',
          description: 'Planeje uma viagem fictícia de 3 dias e escreva o roteiro em hebraico, no futuro.',
          steps: ['Escolha 3 cidades.', 'Para cada dia, escreva 2 frases no futuro.', 'Inclua o tempo previsto (מזג אוויר).'],
          skill: 'escrita',
          minutes: 15,
        },
        {
          id: 'previsao',
          title: 'Previsão do tempo em hebraico',
          description: 'Assista à previsão do tempo de um canal israelense e anote 3 palavras novas.',
          steps: ['Assista uma vez sem legendas.', 'Anote palavras que reconhecer.', 'Adicione as novas aos seus estudos.'],
          skill: 'audicao',
          minutes: 10,
        },
      ],
      exam: [
        ex('he-c1-e1', 'completion', 'אם ___ גשם מחר, לא נלך לטיול.', ['ירד', 'ירדו', 'לרדת', 'יורדים']),
        ex('he-c1-e2', 'completion', 'עמית רוצה לצלול, ___ אני מעדיף לנוח.', ['אבל', 'כי', 'לכן', 'אם']),
        ex('he-c1-e3', 'restatement', 'עוד לא החלטנו לאן ניסע.', ['אנחנו עדיין מתלבטים לאן לנסוע.', 'כבר קנינו כרטיסים.', 'אנחנו לא רוצים לנסוע.', 'נסענו למקום חדש.'], 'מתלבטים = estamos indecisos.'),
      ],
    },
    {
      id: 'he-c2',
      title: 'Saúde, trabalho e binyanim',
      subtitle: 'Pa‘al, Pi‘el, Hif‘il, Hitpa‘el e a raiz',
      vocab: [
        v('he-c2-v1', 'רופא', 'rofe', 'médico'),
        v('he-c2-v2', 'כואב לי', "ko'ev li", 'dói (em mim)'),
        v('he-c2-v3', 'חולה', 'chole', 'doente'),
        v('he-c2-v4', 'תרופה', 'trufa', 'remédio'),
        v('he-c2-v5', 'תור', 'tor', 'consulta marcada; fila'),
        v('he-c2-v6', 'קופת חולים', 'kupat cholim', 'plano de saúde (convênio)'),
        v('he-c2-v7', 'משרד', 'misrad', 'escritório; ministério'),
        v('he-c2-v8', 'מנהל', 'menahel', 'gerente; diretor'),
        v('he-c2-v9', 'ראיון עבודה', "re'ayon avoda", 'entrevista de emprego'),
        v('he-c2-v10', 'ניסיון', 'nisayon', 'experiência'),
        v('he-c2-v11', 'משכורת', 'maskoret', 'salário'),
        v('he-c2-v12', 'לדבר', 'ledaber', 'falar (Pi‘el)', 'verbo'),
        v('he-c2-v13', 'לספר', 'lesaper', 'contar; narrar (Pi‘el)', 'verbo'),
        v('he-c2-v14', 'להתחיל', 'lehatchil', 'começar (Hif‘il)', 'verbo'),
        v('he-c2-v15', 'להרגיש', 'lehargish', 'sentir (Hif‘il)', 'verbo'),
        v('he-c2-v16', 'להתלבש', 'lehitlabesh', 'vestir-se (Hitpa‘el)', 'verbo'),
      ],
      grammar: [
        {
          id: 'binyanim',
          title: 'Os binyanim no presente',
          explanation: [
            'O verbo hebraico combina uma **raiz** (geralmente 3 consoantes) com um **binyan** (padrão).',
            'Presente (m. sing.): **Pa‘al** כותב · **Pi‘el** מְדַבֵּר · **Hif‘il** מַתְחִיל · **Hitpa‘el** מִתְלַבֵּשׁ.',
            'Dica: Pi‘el, Hif‘il e Hitpa‘el começam com **מ-** no presente. Hitpa‘el é frequentemente reflexivo ("vestir-se").',
          ],
          examples: [
            { text: 'היא מדברת עברית.', translit: 'hi medaberet ivrit', meaning: 'Ela fala hebraico.' },
            { text: 'השיעור מתחיל בשמונה.', translit: 'ha-shi’ur matchil bi-shmone', meaning: 'A aula começa às oito.' },
            { text: 'הילדים מתלבשים.', translit: 'ha-yeladim mitlabshim', meaning: 'As crianças se vestem.' },
          ],
          exercises: [
            gmc('he-c2-g1', 'Em que binyan está מדברת?', ['Pi‘el', 'Pa‘al', 'Hitpa‘el'], 'מְדַבֶּרֶת: padrão מְ-ַ-ֵּ- do Pi‘el.'),
            fill('he-c2-g2', 'הוא ___ לעבוד בשמונה. (começar)', ['מתחיל'], 'Hif‘il, m. sing.'),
            fill('he-c2-g3', 'היא ___ טוב היום. (sentir-se)', ['מרגישה'], 'Hif‘il, f. sing.'),
            gmc('he-c2-g4', '"Eles se vestem rápido":', ['הם מתלבשים מהר.', 'הם לובשים מהר.', 'הם מתלבשות מהר.']),
          ],
        },
        {
          id: 'raiz',
          title: 'Encontrando a raiz (שורש)',
          explanation: [
            'Palavras da mesma família compartilham a raiz: כ-ת-ב → כותב (escreve), מכתב (carta), כתובת (endereço).',
            'Para achar a raiz, retire prefixos (מ-, ת-, ה-, ל-) e sufixos (-ים, -ות, -ה, -תי) e observe as consoantes que sobram.',
          ],
          examples: [
            { text: 'ל-מ-ד: ללמוד, תלמיד, מלמד', meaning: 'estudar, aluno, ensina' },
            { text: 'ד-ב-ר: לדבר, מדברים, דיבור', meaning: 'falar, falam, fala (subst.)' },
          ],
          exercises: [
            gmc('he-c2-g5', 'Raiz de מכתב (carta):', ['כ-ת-ב', 'מ-כ-ת', 'ת-ב-ה']),
            gmc('he-c2-g6', 'Raiz de מדברים:', ['ד-ב-ר', 'מ-ד-ב', 'ב-ר-י']),
            gmc('he-c2-g7', 'Raiz de תלמיד (aluno):', ['ל-מ-ד', 'ת-ל-מ', 'מ-י-ד']),
          ],
        },
      ],
      reading: [
        {
          id: 'yossi',
          title: 'Yossi está doente',
          text: 'יוסי הרגיש לא טוב כל הלילה. בבוקר הוא התקשר לקופת החולים וקבע תור לרופאה. הרופאה אמרה שיש לו שפעת ונתנה לו תרופה. היא המליצה לו לנוח שלושה ימים ולשתות הרבה מים. יוסי שלח הודעה למנהל שלו ואמר שהוא לא יגיע לעבודה.',
          translation:
            'Yossi não se sentiu bem a noite toda. De manhã, ligou para a kupat cholim e marcou consulta com a médica. A médica disse que ele está com gripe e lhe deu um remédio. Ela recomendou que ele descansasse três dias e bebesse muita água. Yossi mandou uma mensagem ao seu gerente e disse que não iria ao trabalho.',
          glossary: [
            { term: 'שפעת', meaning: 'gripe' },
            { term: 'המליצה', meaning: 'recomendou' },
            { term: 'קבע תור', meaning: 'marcou consulta' },
          ],
          questions: [
            qt('he-c2-r1', 'מה הבעיה של יוסי?', ['יש לו שפעת', 'כואבות לו השיניים', 'הוא שבר את הרגל'], 'Qual é o problema de Yossi?'),
            qt('he-c2-r2', 'כמה ימים הרופאה המליצה לו לנוח?', ['שלושה ימים', 'יום אחד', 'שבוע'], 'Quantos dias a médica recomendou descansar?'),
            qt('he-c2-r3', 'למי יוסי שלח הודעה?', ['למנהל שלו', 'לרופאה', 'לאמא שלו'], 'Para quem Yossi mandou mensagem?'),
          ],
        },
      ],
      listening: [
        li('he-c2-l1', 'כואב לי הראש', "ko'ev li ha-rosh", 'estou com dor de cabeça'),
        li('he-c2-l2', 'אני צריך תור לרופא', 'ani tsarich tor la-rofe', 'preciso de uma consulta com o médico'),
        li('he-c2-l3', 'יש לי ראיון עבודה מחר', "yesh li re'ayon avoda machar", 'tenho entrevista de emprego amanhã'),
        li('he-c2-l4', 'הוא מתחיל לעבוד בשמונה', 'hu matchil la-avod bi-shmone', 'ele começa a trabalhar às oito'),
      ],
      pronunciation: [
        pr('he-c2-p1', 'קופת חולים', 'kupat cholim', 'plano de saúde'),
        pr('he-c2-p2', 'להתלבש', 'lehitlabesh', 'vestir-se', 'le-hit-la-BESH.'),
        pr('he-c2-p3', 'משכורת', 'maskoret', 'salário', 'mas-KO-ret.'),
        pr('he-c2-p4', 'ניסיון', 'nisayon', 'experiência'),
      ],
      writing: [
        {
          id: 'mensagem-chefe',
          title: 'Mensagem ao chefe',
          instructions: 'Escreva uma mensagem ao seu chefe explicando que está doente e não irá trabalhar hoje.',
          minWords: 25,
          keywordGroups: [['מרגיש', 'מרגישה', 'חולה'], ['לא אגיע', 'לא אבוא'], ['רופא', 'רופאה', 'תור']],
          checklist: ['Tom educado e formal.', 'Expliquei o motivo e o que vou fazer.', 'Usei pelo menos um verbo no futuro.'],
          model: 'שלום רב, אני מרגיש לא טוב מאז אתמול ויש לי חום. היום אלך לרופא, ולכן לא אגיע לעבודה. אעדכן אותך מחר. תודה על ההבנה, דניאל.',
        },
      ],
      practical: [
        {
          id: 'consulta',
          title: 'Simule uma consulta médica',
          description: 'Descreva em voz alta 3 sintomas, como se estivesse no médico.',
          steps: ['כואב לי…', 'יש לי חום.', 'אני מרגיש עייף.'],
          skill: 'pronuncia',
          minutes: 6,
        },
        {
          id: 'curriculo',
          title: 'Mini-currículo (קורות חיים)',
          description: 'Escreva seu mini-currículo em hebraico, com 5 linhas.',
          steps: ['Nome e contato', 'Formação (השכלה)', 'Experiência (ניסיון)', 'Idiomas (שפות)', 'Habilidades'],
          skill: 'escrita',
          minutes: 15,
        },
      ],
      exam: [
        ex('he-c2-e1', 'completion', 'יוסי ___ לא טוב, ולכן הלך לרופא.', ['הרגיש', 'הרגישה', 'להרגיש', 'מרגישים']),
        ex('he-c2-e2', 'completion', '___ שהיה חולה, הוא הלך לעבודה.', ['למרות', 'בגלל', 'לכן', 'כדי'], 'Concessão: apesar de → למרות ש-.'),
        ex('he-c2-e3', 'restatement', 'הרופאה המליצה לו לנוח.', ['הרופאה אמרה שכדאי לו לנוח.', 'הרופאה אסרה עליו לנוח.', 'הרופאה נחה בבית.', 'הוא המליץ לרופאה לנוח.']),
      ],
    },
  ],
};
