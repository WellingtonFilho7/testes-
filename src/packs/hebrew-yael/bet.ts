import type { Level } from '../../core/types';
import { ex, fill, gmc, li, order, pr, q, v } from '../helpers';

export const bet: Level = {
  id: 'bet',
  name: 'ב Bet',
  cefr: 'A2',
  description: 'Rotina, presente e passado do binyan Pa‘al, compras, comida e verbos modais.',
  examInfo: 'Corresponde às faixas mais baixas de classificação do YAEL (curso de hebraico nível Bet).',
  canDo: [
    'Descrever a rotina diária no presente.',
    'Contar o que fez ontem usando o passado.',
    'Fazer compras e perguntar preços.',
  ],
  units: [
    {
      id: 'he-b1',
      title: 'Rotina e presente',
      subtitle: 'Binyan Pa‘al no presente e expressões de tempo',
      vocab: [
        v('he-b1-v1', 'לקום', 'lakum', 'levantar-se', 'verbo'),
        v('he-b1-v2', 'לאכול', "le'echol", 'comer', 'verbo'),
        v('he-b1-v3', 'לשתות', 'lishtot', 'beber', 'verbo'),
        v('he-b1-v4', 'ללכת', 'lalechet', 'ir; andar', 'verbo'),
        v('he-b1-v5', 'לעבוד', "la'avod", 'trabalhar', 'verbo'),
        v('he-b1-v6', 'ללמוד', 'lilmod', 'estudar; aprender', 'verbo'),
        v('he-b1-v7', 'לכתוב', 'lichtov', 'escrever', 'verbo'),
        v('he-b1-v8', 'לגור', 'lagur', 'morar', 'verbo'),
        v('he-b1-v9', 'בבוקר', 'ba-boker', 'de manhã'),
        v('he-b1-v10', 'בערב', "ba-'erev", 'à noite (início da noite)'),
        v('he-b1-v11', 'כל יום', 'kol yom', 'todo dia'),
        v('he-b1-v12', 'תמיד', 'tamid', 'sempre'),
        v('he-b1-v13', 'לפעמים', "lif'amim", 'às vezes'),
        v('he-b1-v14', 'אף פעם לא', "af pa'am lo", 'nunca'),
        v('he-b1-v15', 'עבודה', 'avoda', 'trabalho', 'subst. fem.'),
        v('he-b1-v16', 'ארוחת בוקר', 'aruchat boker', 'café da manhã'),
        v('he-b1-v17', 'אוטובוס', 'otobus', 'ônibus'),
      ],
      grammar: [
        {
          id: 'presente-paal',
          title: 'Presente do binyan Pa‘al',
          explanation: [
            'O presente varia em **gênero e número** (não em pessoa): כותב (m. sing.), כותבת (f. sing.), כותבים (m. pl.), כותבות (f. pl.).',
            'O padrão é **קוֹטֵל**: raiz כ-ת-ב → כותב. Verbos ocos como ל-ג-ו-ר fazem גר / גרה / גרים / גרות.',
            'Grupos mistos (homens e mulheres) usam o **masculino plural**.',
          ],
          examples: [
            { text: 'היא כותבת מכתב.', translit: 'hi kotevet michtav', meaning: 'Ela escreve uma carta.' },
            { text: 'הם גרים בתל אביב.', translit: 'hem garim be-Tel Aviv', meaning: 'Eles moram em Tel Aviv.' },
            { text: 'אנחנו לומדות עברית.', translit: 'anachnu lomdot ivrit', meaning: 'Nós (f.) estudamos hebraico.' },
          ],
          exercises: [
            fill('he-b1-g1', 'היא ___ מכתב. (escrever)', ['כותבת'], 'feminino singular'),
            fill('he-b1-g2', 'הם ___ בירושלים. (morar)', ['גרים'], 'masculino plural de גר'),
            gmc('he-b1-g3', '"Nós (mulheres) estudamos hebraico":', ['אנחנו לומדות עברית.', 'אנחנו לומדים עברית.', 'אנחנו לומדת עברית.']),
            gmc('he-b1-g4', 'Dani e Rina trabalham num banco:', ['דני ורינה עובדים בבנק.', 'דני ורינה עובדות בבנק.', 'דני ורינה עובד בבנק.'], 'Grupo misto → masculino plural.'),
            order('he-b1-g5', 'אני שותה קפה כל יום', 'Eu bebo café todo dia.'),
          ],
        },
        {
          id: 'preposicoes',
          title: 'Preposições e tempo: ל-, ב-, מ-, לפני, אחרי',
          explanation: [
            '**ל-** = para (direção): לעבודה. **ב-** = em: בעבודה. **מ-** = de (origem): מהעבודה.',
            '**לפני** = antes de, **אחרי** = depois de, **עם** = com.',
            'Quando ב-/ל- vêm antes do artigo ה-, ele "some" e a vogal muda: ב + הבית → **בבית**.',
          ],
          examples: [
            { text: 'אני הולך לעבודה.', translit: 'ani holech la-avoda', meaning: 'Vou para o trabalho.' },
            { text: 'אחרי ארוחת הבוקר אני שותה קפה.', translit: 'acharei aruchat ha-boker ani shote kafe', meaning: 'Depois do café da manhã bebo café.' },
          ],
          exercises: [
            gmc('he-b1-g6', '"Vou para o trabalho":', ['אני הולך לעבודה.', 'אני הולך בעבודה.', 'אני הולך מעבודה.']),
            gmc('he-b1-g7', '"Depois do trabalho":', ['אחרי העבודה', 'לפני העבודה', 'עם העבודה']),
            fill('he-b1-g8', 'נועה נוסעת לעבודה ___ אוטובוס. (de ônibus)', ['ב', 'באוטובוס'], 'meio de transporte → ב-'),
          ],
        },
      ],
      reading: [
        {
          id: 'noa',
          title: 'A manhã de Noa',
          text: 'נועה קמה כל יום בשש וחצי. היא שותה קפה ואוכלת ארוחת בוקר קטנה. בשמונה היא נוסעת לעבודה באוטובוס. היא עובדת בבנק. בערב היא לומדת אנגלית, ולפעמים היא הולכת לים עם חברים.',
          translation:
            'Noa se levanta todo dia às seis e meia. Ela toma café e come um café da manhã pequeno. Às oito vai ao trabalho de ônibus. Trabalha num banco. À noite estuda inglês e, às vezes, vai à praia com amigos.',
          glossary: [
            { term: 'נוסעת', meaning: 'viaja / vai (de veículo)' },
            { term: 'ים', meaning: 'mar; praia' },
          ],
          questions: [
            q('he-b1-r1', 'Como Noa vai ao trabalho?', ['De ônibus', 'De carro', 'A pé']),
            q('he-b1-r2', 'Onde Noa trabalha?', ['Num banco', 'Numa escola', 'Num hospital']),
            q('he-b1-r3', 'O que Noa faz à noite?', ['Estuda inglês', 'Trabalha no banco', 'Toma café da manhã']),
          ],
        },
      ],
      listening: [
        li('he-b1-l1', 'אני קם בשבע', 'ani kam be-sheva', 'eu me levanto às sete'),
        li('he-b1-l2', 'היא עובדת בבנק', 'hi ovedet ba-bank', 'ela trabalha num banco'),
        li('he-b1-l3', 'אנחנו לומדים עברית', 'anachnu lomdim ivrit', 'nós estudamos hebraico'),
        li('he-b1-l4', 'לפעמים אני הולך לים', "lif'amim ani holech la-yam", 'às vezes eu vou à praia'),
      ],
      pronunciation: [
        pr('he-b1-p1', 'ארוחת בוקר', 'aruchat boker', 'café da manhã'),
        pr('he-b1-p2', 'לפעמים', "lif'amim", 'às vezes', 'Acento no fim: lif-a-MIM.'),
        pr('he-b1-p3', 'עובדת', 'ovedet', 'trabalha (fem.)', 'Acento na penúltima: o-VE-det.'),
        pr('he-b1-p4', 'לשתות', 'lishtot', 'beber'),
      ],
      writing: [
        {
          id: 'rotina',
          title: 'Minha rotina',
          instructions: 'Descreva sua rotina diária em 5 frases, usando verbos no presente e expressões de tempo.',
          minWords: 20,
          keywordGroups: [['בבוקר'], ['בערב'], ['כל יום', 'תמיד', 'לפעמים']],
          checklist: ['Os verbos concordam com o sujeito.', 'Usei pelo menos 3 expressões de tempo.', 'Usei uma preposição de direção (ל-).'],
          model: 'אני קם כל יום בשבע. בבוקר אני שותה קפה ואוכל לחם. בשמונה אני נוסע לעבודה. בערב אני לומד עברית. לפעמים אני הולך לים.',
        },
      ],
      practical: [
        {
          id: 'narrar',
          title: 'Narre o que você está fazendo',
          description: 'Durante 5 minutos, descreva em voz alta o que você faz: אני שותה קפה, אני כותב…',
          steps: ['Escolha um momento da rotina.', 'Diga 5 frases no presente.', 'Repita amanhã com verbos diferentes.'],
          skill: 'pratica',
          minutes: 5,
        },
        {
          id: 'agenda',
          title: 'Agenda da semana em hebraico',
          description: 'Escreva sua agenda da semana em hebraico (dias: יום ראשון … שבת).',
          steps: ['Liste os dias da semana.', 'Anote 1 atividade por dia com um verbo.', 'Leia em voz alta.'],
          skill: 'escrita',
          minutes: 10,
        },
      ],
      exam: [
        ex('he-b1-e1', 'completion', 'דני לא ___ קפה, הוא שותה רק תה.', ['שותה', 'אוכל', 'קם', 'כותב']),
        ex('he-b1-e2', 'completion', 'הם ___ בירושלים כבר שנתיים.', ['גרים', 'גר', 'גרה', 'לגור'], 'Sujeito הם → masculino plural.'),
        ex('he-b1-e3', 'restatement', 'נועה תמיד קמה מוקדם.', ['נועה אף פעם לא קמה מאוחר.', 'נועה לפעמים קמה מוקדם.', 'נועה אף פעם לא קמה מוקדם.', 'נועה קמה מאוחר בבוקר.'], 'Sempre cedo = nunca tarde.'),
      ],
    },
    {
      id: 'he-b2',
      title: 'Compras, comida e passado',
      subtitle: 'Passado do Pa‘al e verbos modais + infinitivo',
      vocab: [
        v('he-b2-v1', 'לקנות', 'liknot', 'comprar', 'verbo'),
        v('he-b2-v2', 'שוק', 'shuk', 'mercado; feira'),
        v('he-b2-v3', 'כסף', 'kesef', 'dinheiro'),
        v('he-b2-v4', 'כמה זה עולה?', 'kama ze ole?', 'quanto custa?'),
        v('he-b2-v5', 'זול', 'zol', 'barato', 'adj.'),
        v('he-b2-v6', 'יקר', 'yakar', 'caro', 'adj.'),
        v('he-b2-v7', 'לחם', 'lechem', 'pão'),
        v('he-b2-v8', 'ירקות', 'yerakot', 'legumes; verduras'),
        v('he-b2-v9', 'פירות', 'perot', 'frutas'),
        v('he-b2-v10', 'מים', 'mayim', 'água'),
        v('he-b2-v11', 'חנות', 'chanut', 'loja', 'subst. fem.'),
        v('he-b2-v12', 'אתמול', 'etmol', 'ontem'),
        v('he-b2-v13', 'מחר', 'machar', 'amanhã'),
        v('he-b2-v14', 'רוצה', 'rotse', 'quer (m.)', 'verbo'),
        v('he-b2-v15', 'צריך', 'tsarich', 'precisa (m.)', 'verbo'),
        v('he-b2-v16', 'יכול', 'yachol', 'pode; consegue (m.)', 'verbo'),
        v('he-b2-v17', 'גבינה', 'gvina', 'queijo'),
      ],
      grammar: [
        {
          id: 'passado-paal',
          title: 'Passado do binyan Pa‘al',
          explanation: [
            'No passado, o verbo varia em **pessoa**, com sufixos: כתבתי (eu), כתבת (você), כתב (ele), כתבה (ela), כתבנו (nós), כתבתם (vocês), כתבו (eles/elas).',
            'Como o sufixo já indica a pessoa, o pronome é **opcional** na 1ª e 2ª pessoas: "כתבתי" = "eu escrevi".',
            'Verbos terminados em ה (raiz ל"ה), como לקנות, fazem: **קניתי, קנית, קנה, קנתה, קנינו, קנו**.',
          ],
          examples: [
            { text: 'אתמול כתבתי מכתב.', translit: 'etmol katavti michtav', meaning: 'Ontem escrevi uma carta.' },
            { text: 'הם הלכו לשוק.', translit: 'hem halchu la-shuk', meaning: 'Eles foram ao mercado.' },
            { text: 'קנינו לחם.', translit: 'kaninu lechem', meaning: 'Compramos pão.' },
          ],
          exercises: [
            fill('he-b2-g1', 'אתמול ___ מכתב. (eu, escrever)', ['כתבתי'], 'sufixo da 1ª pessoa: -תי'),
            fill('he-b2-g2', 'אתמול הם ___ לשוק. (ir)', ['הלכו'], 'sufixo de 3ª plural: -ו'),
            gmc('he-b2-g3', '"Nós estudamos ontem":', ['למדנו אתמול.', 'לומדים אתמול.', 'נלמד אתמול.']),
            gmc('he-b2-g4', '"Ela comprou pão":', ['היא קנתה לחם.', 'היא קנה לחם.', 'היא קניתי לחם.']),
          ],
        },
        {
          id: 'modais',
          title: 'Querer, precisar, poder + infinitivo',
          explanation: [
            'רוצה / צריך / יכול funcionam como adjetivos no presente (variam em gênero e número) e são seguidos do **infinitivo** (ל-…).',
            'רוצה, רוצה, רוצים, רוצות · צריך, צריכה, צריכים, צריכות · יכול, יכולה, יכולים, יכולות.',
          ],
          examples: [
            { text: 'אני רוצה לקנות לחם.', translit: 'ani rotse liknot lechem', meaning: 'Quero comprar pão.' },
            { text: 'היא צריכה ללמוד.', translit: 'hi tsricha lilmod', meaning: 'Ela precisa estudar.' },
          ],
          exercises: [
            fill('he-b2-g5', 'אני צריך ___ ירקות. (comprar)', ['לקנות'], 'infinitivo'),
            gmc('he-b2-g6', '"Ela quer beber água":', ['היא רוצה לשתות מים.', 'היא רוצה שותה מים.', 'היא רוצים לשתות מים.']),
            gmc('he-b2-g7', '"Nós podemos ir amanhã":', ['אנחנו יכולים ללכת מחר.', 'אנחנו יכול ללכת מחר.', 'אנחנו יכולים הולכים מחר.']),
            order('he-b2-g8', 'כמה זה עולה', 'Quanto custa isso?'),
          ],
        },
      ],
      reading: [
        {
          id: 'shuk',
          title: 'No mercado Machane Yehuda',
          text: 'אתמול הלכתי לשוק מחנה יהודה בירושלים. קניתי לחם, פירות וירקות. הפירות היו זולים, אבל הגבינה הייתה יקרה מאוד. שילמתי מאה שקל. בסוף ישבתי בבית קפה ושתיתי מיץ תפוזים.',
          translation:
            'Ontem fui ao mercado Machane Yehuda, em Jerusalém. Comprei pão, frutas e legumes. As frutas estavam baratas, mas o queijo estava muito caro. Paguei cem shekels. No fim, sentei num café e tomei suco de laranja.',
          glossary: [
            { term: 'שילמתי', meaning: 'paguei' },
            { term: 'ישבתי', meaning: 'sentei' },
            { term: 'מיץ תפוזים', meaning: 'suco de laranja' },
          ],
          questions: [
            q('he-b2-r1', 'O que estava caro?', ['O queijo', 'As frutas', 'O pão']),
            q('he-b2-r2', 'Quanto a pessoa pagou?', ['100 shekels', '50 shekels', '10 shekels']),
            q('he-b2-r3', 'O que ela bebeu no fim?', ['Suco de laranja', 'Café', 'Água']),
          ],
        },
      ],
      listening: [
        li('he-b2-l1', 'כמה זה עולה?', 'kama ze ole?', 'quanto custa?'),
        li('he-b2-l2', 'זה יקר מדי', 'ze yakar midai', 'é caro demais'),
        li('he-b2-l3', 'אני רוצה לקנות לחם', 'ani rotse liknot lechem', 'quero comprar pão'),
        li('he-b2-l4', 'אתמול הלכתי לשוק', 'etmol halachti la-shuk', 'ontem fui ao mercado'),
      ],
      pronunciation: [
        pr('he-b2-p1', 'ירקות', 'yerakot', 'legumes'),
        pr('he-b2-p2', 'כמה זה עולה?', 'kama ze ole?', 'quanto custa?', 'Entonação de pergunta sobe no fim.'),
        pr('he-b2-p3', 'מיץ תפוזים', 'mits tapuzim', 'suco de laranja', 'צ soa como "ts".'),
        pr('he-b2-p4', 'שילמתי', 'shilamti', 'paguei'),
      ],
      writing: [
        {
          id: 'compra',
          title: 'Uma compra de ontem',
          instructions: 'Conte, no passado, uma compra que você fez ontem: onde foi, o que comprou e quanto custou.',
          minWords: 20,
          keywordGroups: [['אתמול'], ['קניתי'], ['שקל', 'שקלים']],
          checklist: ['Usei o passado com o sufixo correto.', 'Disse onde foi e quanto pagou.', 'Usei um adjetivo (זול / יקר).'],
          model: 'אתמול הלכתי לחנות ליד הבית. קניתי לחם, גבינה ופירות. הלחם היה זול, אבל הגבינה הייתה יקרה. שילמתי חמישים שקל.',
        },
      ],
      practical: [
        {
          id: 'lista',
          title: 'Lista de compras em hebraico',
          description: 'Escreva a lista de compras real da semana em hebraico e use-a no mercado.',
          steps: ['Liste 8 itens.', 'Procure as palavras que não souber.', 'Leia a lista em voz alta.'],
          skill: 'vocabulario',
          minutes: 10,
        },
        {
          id: 'feira',
          title: 'Diálogo de feira',
          description: 'Simule (sozinho ou com parceiro) um diálogo de feira perguntando o preço de 3 itens.',
          steps: ['כמה זה עולה?', 'זה יקר מדי!', 'אני רוצה לקנות…'],
          skill: 'pratica',
          minutes: 8,
        },
      ],
      exam: [
        ex('he-b2-e1', 'completion', 'אתמול ___ לים עם חברים.', ['הלכנו', 'נלך', 'הולכים', 'ללכת'], 'אתמול → passado.'),
        ex('he-b2-e2', 'completion', 'אני ___ לקנות מתנה לאמא.', ['רוצה', 'קניתי', 'יקר', 'אתמול']),
        ex('he-b2-e3', 'restatement', 'המחיר גבוה מדי.', ['זה יקר מדי.', 'זה זול מאוד.', 'אין מחיר.', 'המחיר בסדר.']),
      ],
    },
  ],
};
