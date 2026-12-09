import type { Level } from '../../core/types';
import { ex, fill, gmc, li, pr, qt, v } from '../helpers';

export const dalet: Level = {
  id: 'dalet',
  name: 'ד Dalet',
  cefr: 'B1+/B2',
  description: 'Textos de opinião e notícias, conectivos lógicos, orações relativas, voz passiva e smichut.',
  examInfo: 'Faixa intermediária-superior do YAEL (curso nível Dalet). Questões de completar frases com conectivos ficam frequentes.',
  canDo: [
    'Entender a ideia principal de reportagens e textos de opinião.',
    'Usar conectivos de contraste, causa e consequência.',
    'Reconhecer e formar a voz passiva.',
  ],
  units: [
    {
      id: 'he-d1',
      title: 'Mídia, opinião e conectivos',
      subtitle: 'מילות קישור e orações relativas',
      vocab: [
        v('he-d1-v1', 'לדעתי', "le-da'ati", 'na minha opinião'),
        v('he-d1-v2', 'להסכים', 'lehaskim', 'concordar', 'verbo'),
        v('he-d1-v3', 'ויכוח', 'vikuach', 'discussão; debate'),
        v('he-d1-v4', 'עיתון', 'iton', 'jornal'),
        v('he-d1-v5', 'כתבה', 'katava', 'reportagem; matéria'),
        v('he-d1-v6', 'חדשות', 'chadashot', 'notícias'),
        v('he-d1-v7', 'בעיה', "be'aya", 'problema'),
        v('he-d1-v8', 'פתרון', 'pitaron', 'solução'),
        v('he-d1-v9', 'אמנם… אבל', 'amnam… aval', 'é verdade que… mas'),
        v('he-d1-v10', 'לעומת זאת', "le'umat zot", 'por outro lado; em contrapartida'),
        v('he-d1-v11', 'בנוסף', 'benosaf', 'além disso'),
        v('he-d1-v12', 'כתוצאה מכך', "ke-totsa'a mi-kach", 'como resultado disso'),
        v('he-d1-v13', 'השפעה', "hashpa'a", 'influência'),
        v('he-d1-v14', 'ציבור', 'tsibur', 'público; sociedade'),
        v('he-d1-v15', 'אולם', 'ulam', 'contudo; porém (formal)'),
        v('he-d1-v16', 'מכיוון ש-', 'mikeivan she-', 'uma vez que; porque'),
      ],
      grammar: [
        {
          id: 'conectivos',
          title: 'Conectivos lógicos (מילות קישור)',
          explanation: [
            '**Contraste:** אבל, אולם, אך, לעומת זאת, אמנם… אבל. **Concessão:** למרות ש-, אף על פי ש-.',
            '**Causa:** כי, מפני ש-, מכיוון ש-, בגלל (+ substantivo). **Consequência:** לכן, משום כך, כתוצאה מכך.',
            '**Finalidade:** כדי (+ infinitivo), כדי ש- (+ futuro). **Adição:** בנוסף, גם, יתר על כן.',
            'No YAEL, muitas questões de completar frases testam exatamente a **relação lógica** entre as orações. Pergunte-se: é contraste, causa, consequência ou finalidade?',
          ],
          examples: [
            { text: 'הוא עייף, לכן הוא הולך לישון.', meaning: 'Ele está cansado, por isso vai dormir.' },
            { text: 'למרות שירד גשם, יצאנו לטייל.', meaning: 'Apesar de ter chovido, saímos para passear.' },
          ],
          exercises: [
            gmc('he-d1-g1', 'התחבורה הציבורית יקרה, ___ רבים נוסעים במכונית.', ['לכן', 'למרות', 'כדי', 'אולם'], 'Consequência.', true),
            gmc('he-d1-g2', '___ שהמחירים עלו, אנשים ממשיכים לקנות.', ['למרות', 'בגלל', 'לכן', 'כדי'], 'Concessão.', true),
            gmc('he-d1-g3', 'הוא לא בא לפגישה ___ היה חולה.', ['כי', 'אולם', 'לכן', 'אף על פי'], 'Causa.', true),
            gmc('he-d1-g4', 'המוצר זול. ___, האיכות שלו נמוכה.', ['אולם', 'לכן', 'כי', 'כדי'], 'Contraste.', true),
            fill('he-d1-g5', 'הוא לומד הרבה ___ להצליח במבחן. (para)', ['כדי'], 'finalidade + infinitivo'),
          ],
        },
        {
          id: 'relativas',
          title: 'Orações relativas com ש- / אשר',
          explanation: [
            'O pronome relativo é **ש-** (coloquial e padrão) ou **אשר** (formal), sempre grudado ou antes do verbo: הספר שקראתי.',
            'Quando o relativo exerce função de complemento com preposição, o hebraico repete um **pronome de retomada**: האישה שדיברתי **איתה** (a mulher com quem falei — lit. "que falei com ela").',
          ],
          examples: [
            { text: 'הכתבה שפורסמה אתמול מעניינת.', meaning: 'A reportagem que foi publicada ontem é interessante.' },
            { text: 'זה האיש שסיפרתי לך עליו.', meaning: 'Este é o homem de quem te falei.' },
          ],
          exercises: [
            gmc('he-d1-g6', '"O livro que li":', ['הספר שקראתי', 'הספר קראתי', 'הספר שקראתי אותה']),
            gmc('he-d1-g7', '"A mulher com quem falei":', ['האישה שדיברתי איתה', 'האישה שדיברתי איתו', 'האישה דיברתי איתה']),
            gmc('he-d1-g8', 'Forma formal equivalente a "הכתבה שפורסמה":', ['הכתבה אשר פורסמה', 'הכתבה אשר שפורסמה', 'הכתבה כאשר פורסמה']),
          ],
        },
      ],
      reading: [
        {
          id: 'smartphones',
          title: 'Os smartphones e a nossa vida',
          text: 'לדעת חוקרים רבים, לטלפונים החכמים יש השפעה גדולה על חיינו. אמנם הם מאפשרים לנו לקבל מידע במהירות ולשמור על קשר עם חברים, אבל הם גם גורמים לכך שאנחנו מבלים פחות זמן בשיחות פנים אל פנים. בנוסף, מחקרים מראים שילדים שמשתמשים בטלפון שעות רבות ישנים פחות. לעומת זאת, יש מומחים הטוענים שהבעיה איננה הטכנולוגיה עצמה, אלא האופן שבו אנחנו משתמשים בה.',
          translation:
            'Segundo muitos pesquisadores, os smartphones têm grande influência em nossas vidas. É verdade que eles nos permitem obter informação rapidamente e manter contato com amigos, mas também fazem com que passemos menos tempo em conversas cara a cara. Além disso, pesquisas mostram que crianças que usam o telefone por muitas horas dormem menos. Por outro lado, há especialistas que argumentam que o problema não é a tecnologia em si, mas a forma como a usamos.',
          glossary: [
            { term: 'מבלים', meaning: 'passamos (tempo)' },
            { term: 'פנים אל פנים', meaning: 'cara a cara' },
            { term: 'הטוענים', meaning: 'que argumentam' },
          ],
          questions: [
            qt('he-d1-r1', 'מה טוענים המומחים בסוף הקטע?', ['הבעיה היא באופן השימוש בטכנולוגיה', 'צריך לאסור טלפונים חכמים', 'הטלפונים לא משפיעים על החיים'], 'O que os especialistas argumentam no fim?'),
            qt('he-d1-r2', 'מה מראים המחקרים על ילדים?', ['שהם ישנים פחות', 'שהם קוראים יותר', 'שיש להם יותר חברים'], 'O que as pesquisas mostram sobre as crianças?'),
            qt('he-d1-r3', 'המילה "אמנם" בקטע מציגה:', ['הודאה בצד אחד לפני ניגוד', 'מסקנה סופית', 'דוגמה נוספת'], 'A palavra "amnam" introduz…', '"אמנם… אבל" reconhece um ponto antes de contrastá-lo.'),
          ],
        },
      ],
      listening: [
        li('he-d1-l1', 'לדעתי זה פתרון טוב', "le-da'ati ze pitaron tov", 'na minha opinião é uma boa solução'),
        li('he-d1-l2', 'אני לא מסכים איתך', 'ani lo maskim itcha', 'não concordo com você'),
        li('he-d1-l3', 'לעומת זאת, המחירים ירדו', "le'umat zot, ha-mechirim yardu", 'por outro lado, os preços caíram'),
        li('he-d1-l4', 'קראתי כתבה מעניינת בעיתון', "karati katava me'anyenet ba-iton", 'li uma reportagem interessante no jornal'),
      ],
      pronunciation: [
        pr('he-d1-p1', 'לעומת זאת', "le'umat zot", 'por outro lado'),
        pr('he-d1-p2', 'השפעה', "hashpa'a", 'influência', 'hash-pa-A.'),
        pr('he-d1-p3', 'כתוצאה מכך', "ke-totsa'a mi-kach", 'como resultado disso'),
        pr('he-d1-p4', 'ויכוח', 'vikuach', 'debate', 'Termina com ח áspero: vi-KU-ach.'),
      ],
      writing: [
        {
          id: 'opiniao-redes',
          title: 'Parágrafo de opinião',
          instructions: 'Escreva um parágrafo (80–100 palavras): "As redes sociais aproximam ou afastam as pessoas?" Use pelo menos 3 conectivos.',
          minWords: 60,
          keywordGroups: [['לדעתי', 'לטעמי'], ['אמנם', 'אולם', 'לעומת זאת', 'אבל'], ['לכן', 'בנוסף', 'כתוצאה']],
          checklist: ['Apresentei minha opinião logo no início.', 'Dei um argumento e um contra-argumento.', 'Terminei com uma conclusão.', 'Usei 3 conectivos diferentes.'],
          model:
            'לדעתי, הרשתות החברתיות גם מקרבות וגם מרחיקות בין אנשים. אמנם הן מאפשרות לנו לשמור על קשר עם חברים שגרים רחוק, אבל לעיתים קרובות אנחנו מעדיפים לכתוב הודעה במקום להיפגש. בנוסף, אנשים מציגים ברשת רק את הצדדים הטובים של חייהם, וכתוצאה מכך אחרים מרגישים בודדים. לכן, כדאי להשתמש ברשתות במידה ולא לוותר על מפגשים אמיתיים.',
        },
      ],
      practical: [
        {
          id: 'manchete',
          title: 'Resuma uma notícia',
          description: 'Leia uma notícia em hebraico fácil (sites de "עברית קלה") e resuma em 2 frases.',
          steps: ['Leia o título e o primeiro parágrafo.', 'Sublinhe quem / o quê / onde / quando.', 'Escreva 2 frases de resumo.'],
          skill: 'leitura',
          minutes: 15,
        },
        {
          id: 'defender-opiniao',
          title: '1 minuto de opinião',
          description: 'Grave 1 minuto defendendo uma opinião com לדעתי e אמנם… אבל.',
          steps: ['Escolha um tema do dia.', 'Grave sem roteiro.', 'Ouça e conte quantos conectivos usou.'],
          skill: 'pronuncia',
          minutes: 8,
        },
      ],
      exam: [
        ex('he-d1-e1', 'completion', '___ שהוא עבד קשה, הוא לא הצליח במבחן.', ['למרות', 'מכיוון', 'כדי', 'לכן']),
        ex('he-d1-e2', 'completion', 'החברה החליטה להוריד מחירים ___ למשוך לקוחות חדשים.', ['כדי', 'למרות', 'מפני', 'אולם'], 'Finalidade + infinitivo.'),
        ex('he-d1-e3', 'restatement', 'בגלל הגשם, המשחק נדחה.', ['המשחק נדחה מפני שירד גשם.', 'המשחק התקיים למרות הגשם.', 'ירד גשם אחרי המשחק.', 'הגשם נדחה בגלל המשחק.']),
      ],
    },
    {
      id: 'he-d2',
      title: 'Cultura israelense e voz passiva',
      subtitle: 'Nif‘al, Pu‘al, Huf‘al e smichut',
      vocab: [
        v('he-d2-v1', 'חג', 'chag', 'festa; feriado'),
        v('he-d2-v2', 'מסורת', 'masoret', 'tradição'),
        v('he-d2-v3', 'נבנה', 'nivna', 'foi construído (Nif‘al)', 'verbo'),
        v('he-d2-v4', 'פורסם', 'pursam', 'foi publicado (Pu‘al)', 'verbo'),
        v('he-d2-v5', 'הוקם', 'hukam', 'foi fundado (Huf‘al)', 'verbo'),
        v('he-d2-v6', 'מדינה', 'medina', 'país; estado'),
        v('he-d2-v7', 'עלייה', 'aliya', 'imigração judaica para Israel; subida'),
        v('he-d2-v8', 'עולה חדש', 'ole chadash', 'novo imigrante'),
        v('he-d2-v9', 'אוכלוסייה', 'uchlusiya', 'população'),
        v('he-d2-v10', 'מגוון', 'megvan', 'variedade; diverso'),
        v('he-d2-v11', 'לחגוג', 'lachgog', 'celebrar', 'verbo'),
        v('he-d2-v12', 'טקס', 'tekes', 'cerimônia'),
        v('he-d2-v13', 'להתקיים', 'lehitkayem', 'acontecer; realizar-se', 'verbo'),
        v('he-d2-v14', 'תוסס', 'tose', 'vibrante; cheio de vida', 'adj.'),
        v('he-d2-v15', 'בית ספר', 'beit sefer', 'escola'),
      ],
      grammar: [
        {
          id: 'passiva',
          title: 'Voz passiva: Nif‘al, Pu‘al, Huf‘al',
          explanation: [
            'Cada binyan ativo tem um par passivo: **Pa‘al → Nif‘al** (כתב → נכתב), **Pi‘el → Pu‘al** (פרסם → פורסם), **Hif‘il → Huf‘al** (הקים → הוקם).',
            'O agente é introduzido por **על ידי** ("por"): "הגשר נבנה על ידי העירייה".',
            'A passiva é muito comum em notícias e textos acadêmicos — e, portanto, no YAEL.',
          ],
          examples: [
            { text: 'המכתב נכתב בעברית.', meaning: 'A carta foi escrita em hebraico.' },
            { text: 'הספר פורסם ב-1990.', meaning: 'O livro foi publicado em 1990.' },
            { text: 'תל אביב הוקמה ב-1909.', meaning: 'Tel Aviv foi fundada em 1909.' },
          ],
          exercises: [
            gmc('he-d2-g1', 'Passiva de "העירייה בנתה גשר":', ['הגשר נבנה על ידי העירייה.', 'הגשר בנה את העירייה.', 'העירייה נבנתה על ידי הגשר.']),
            gmc('he-d2-g2', '"A cidade foi fundada em 1909":', ['העיר הוקמה ב-1909.', 'העיר הקימה ב-1909.', 'העיר קמה את 1909.']),
            fill('he-d2-g3', 'המכתב ___ בעברית. (foi escrito)', ['נכתב'], 'Nif‘al de כ-ת-ב'),
            gmc('he-d2-g4', '"Os resultados foram publicados ontem":', ['התוצאות פורסמו אתמול.', 'התוצאות פרסמו אתמול.', 'התוצאות פורסם אתמול.']),
          ],
        },
        {
          id: 'smichut',
          title: 'Smichut (estado construto)',
          explanation: [
            'Dois substantivos em sequência formam um conceito: **בית ספר** (escola, lit. "casa de livro"), **ארוחת ערב** (jantar).',
            'O primeiro substantivo pode mudar de forma: ארוחה → **ארוחת**; חגים → **חגי**.',
            'O artigo ה- vai **apenas no segundo** substantivo: **בית הספר** (a escola), **ארוחת הערב** (o jantar).',
          ],
          examples: [
            { text: 'בית הספר נמצא במרכז העיר.', meaning: 'A escola fica no centro da cidade.' },
            { text: 'חגי ישראל', meaning: 'as festas de Israel' },
          ],
          exercises: [
            gmc('he-d2-g5', '"a escola" (definida):', ['בית הספר', 'הבית ספר', 'הבית הספר']),
            gmc('he-d2-g6', '"o jantar":', ['ארוחת הערב', 'הארוחת ערב', 'ארוחה הערב']),
            gmc('he-d2-g7', '"as festas de Israel":', ['חגי ישראל', 'החגים ישראל', 'חגים של הישראל']),
          ],
        },
      ],
      reading: [
        {
          id: 'telaviv',
          title: 'A história de Tel Aviv',
          text: 'תל אביב הוקמה בשנת 1909 על החולות שליד יפו. בתחילה נבנו בה כמה עשרות בתים בלבד, אך תוך שנים ספורות היא הפכה לעיר העברית הגדולה ביותר. במהלך השנים הגיעו אליה עולים מארצות רבות, וכל קבוצה הביאה איתה מסורות, מאכלים ומוזיקה. כיום תל אביב ידועה כעיר תוססת ומגוונת, שבה מתקיימים פסטיבלים וטקסים לאורך כל השנה.',
          translation:
            'Tel Aviv foi fundada em 1909 sobre as dunas próximas a Jafa. No início foram construídas nela apenas algumas dezenas de casas, mas em poucos anos ela se tornou a maior cidade hebraica. Ao longo dos anos chegaram imigrantes de muitos países, e cada grupo trouxe consigo tradições, comidas e música. Hoje Tel Aviv é conhecida como uma cidade vibrante e diversa, onde acontecem festivais e cerimônias durante todo o ano.',
          glossary: [
            { term: 'חולות', meaning: 'dunas de areia' },
            { term: 'ספורות', meaning: 'poucos (contáveis)' },
            { term: 'מאכלים', meaning: 'pratos; comidas' },
          ],
          questions: [
            qt('he-d2-r1', 'מתי הוקמה תל אביב?', ['ב-1909', 'ב-1948', 'ב-1880'], 'Quando Tel Aviv foi fundada?'),
            qt('he-d2-r2', 'מה הביאו העולים לעיר?', ['מסורות, מאכלים ומוזיקה', 'בתים וחולות', 'רק מוזיקה'], 'O que os imigrantes trouxeram?'),
            qt('he-d2-r3', 'המילה "תוססת" בקטע פירושה:', ['מלאת חיים', 'שקטה ורגועה', 'עתיקה מאוד'], 'A palavra "tosesset" significa:'),
          ],
        },
      ],
      listening: [
        li('he-d2-l1', 'העיר הוקמה לפני יותר ממאה שנה', 'ha-ir hukma lifnei yoter mi-mea shana', 'a cidade foi fundada há mais de cem anos'),
        li('he-d2-l2', 'המכתב נכתב בעברית', 'ha-michtav nichtav be-ivrit', 'a carta foi escrita em hebraico'),
        li('he-d2-l3', 'אנחנו חוגגים את החג עם המשפחה', 'anachnu chogegim et ha-chag im ha-mishpacha', 'celebramos a festa com a família'),
        li('he-d2-l4', 'בית הספר נמצא במרכז העיר', 'beit ha-sefer nimtsa be-merkaz ha-ir', 'a escola fica no centro da cidade'),
      ],
      pronunciation: [
        pr('he-d2-p1', 'אוכלוסייה', 'uchlusiya', 'população', 'uch-lu-SI-ya.'),
        pr('he-d2-p2', 'מסורת', 'masoret', 'tradição', 'ma-SO-ret.'),
        pr('he-d2-p3', 'להתקיים', 'lehitkayem', 'acontecer'),
        pr('he-d2-p4', 'עולה חדש', 'ole chadash', 'novo imigrante'),
      ],
      writing: [
        {
          id: 'tradicao',
          title: 'Uma tradição do meu país',
          instructions: 'Descreva uma festa ou tradição do seu país (80–100 palavras), usando pelo menos 2 verbos na voz passiva ou com להתקיים.',
          minWords: 60,
          keywordGroups: [['נחגג', 'נחגגת', 'מתקיים', 'מתקיימת', 'נערך', 'נערכת', 'הוקם'], ['מסורת', 'חג']],
          checklist: ['Expliquei quando e onde acontece.', 'Usei voz passiva ao menos 2 vezes.', 'Usei uma smichut (ex.: ארוחת ערב).'],
          model:
            'בברזיל נחגג בכל שנה הקרנבל, אחד החגים המפורסמים בעולם. החג מתקיים בפברואר או במרץ, ונמשך כמה ימים. בערים רבות נערכים מצעדים של בתי ספר לסמבה, ואנשים רוקדים ברחובות עד הבוקר. לכל עיר יש מסורת משלה: בריו דה ז׳ניירו המצעדים מתקיימים באצטדיון מיוחד, ואילו בסלבדור החגיגה עוברת ברחובות העיר.',
        },
      ],
      practical: [
        {
          id: 'feriado',
          title: 'Explique um feriado israelense',
          description: 'Pesquise sobre um feriado (פסח, סוכות, יום העצמאות…) e explique em 4 frases em hebraico.',
          steps: ['Leia sobre o feriado.', 'Anote 5 palavras-chave.', 'Explique em voz alta ou por escrito.'],
          skill: 'escrita',
          minutes: 15,
        },
        {
          id: 'receita',
          title: 'Cozinhe lendo em hebraico',
          description: 'Escolha uma receita israelense escrita em hebraico (ex.: שקשוקה) e prepare-a seguindo o texto.',
          steps: ['Traduza os ingredientes.', 'Identifique os verbos no imperativo/infinitivo.', 'Cozinhe!'],
          skill: 'leitura',
          minutes: 30,
        },
      ],
      exam: [
        ex('he-d2-e1', 'completion', 'הבניין החדש ___ בשנה שעברה.', ['נבנה', 'בנה', 'בונה', 'לבנות'], 'O prédio não construiu nada: passiva.'),
        ex('he-d2-e2', 'completion', '___ העיר הוא אדם עסוק מאוד.', ['ראש', 'הראש', 'ראשי', 'בראש'], 'Smichut: ראש העיר (o prefeito).'),
        ex('he-d2-e3', 'restatement', 'הספר תורגם לעשר שפות.', ['ניתן לקרוא את הספר בעשר שפות.', 'הספר נכתב בעשר שפות שונות.', 'הסופר דובר עשר שפות.', 'עשרה ספרים תורגמו.']),
      ],
    },
  ],
};
