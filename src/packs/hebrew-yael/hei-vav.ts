import type { Level } from '../../core/types';
import { ex, fill, gmc, li, pr, qt, v } from '../helpers';

export const hei: Level = {
  id: 'hei',
  name: 'ה Hei',
  cefr: 'B2',
  description: 'Textos acadêmicos e argumentativos, registro formal, nominalização e estruturas de argumentação.',
  examInfo: 'Faixa avançada do YAEL (curso nível Hei). Exige leitura rápida de textos acadêmicos e reformulações.',
  canDo: [
    'Ler artigos de divulgação científica e identificar tese e argumentos.',
    'Usar o registro formal e nominalizações.',
    'Construir argumentos com estruturas como ככל ש… כך.',
  ],
  units: [
    {
      id: 'he-e1',
      title: 'Ciência e textos acadêmicos',
      subtitle: 'Registro formal e nominalização (שם פעולה)',
      vocab: [
        v('he-e1-v1', 'מחקר', 'mechkar', 'pesquisa'),
        v('he-e1-v2', 'חוקר', 'choker', 'pesquisador'),
        v('he-e1-v3', 'ממצאים', "mimtsa'im", 'achados; resultados'),
        v('he-e1-v4', 'השערה', "hash'ara", 'hipótese'),
        v('he-e1-v5', 'להוכיח', 'lehochiach', 'provar', 'verbo'),
        v('he-e1-v6', 'לנתח', 'lenateach', 'analisar', 'verbo'),
        v('he-e1-v7', 'נתונים', 'netunim', 'dados'),
        v('he-e1-v8', 'משמעותי', "mashma'uti", 'significativo', 'adj.'),
        v('he-e1-v9', 'מגמה', 'megama', 'tendência'),
        v('he-e1-v10', 'עלייה', 'aliya', 'aumento; subida'),
        v('he-e1-v11', 'ירידה', 'yerida', 'queda; diminuição'),
        v('he-e1-v12', 'תופעה', "tofa'a", 'fenômeno'),
        v('he-e1-v13', 'גורם', 'gorem', 'fator; causa'),
        v('he-e1-v14', 'במידה רבה', 'be-mida raba', 'em grande medida'),
        v('he-e1-v15', 'להסיק', 'lehasik', 'concluir; inferir', 'verbo'),
        v('he-e1-v16', 'שכן', 'shekken', 'pois; porque (formal)'),
      ],
      grammar: [
        {
          id: 'registro-formal',
          title: 'Construções impessoais do registro formal',
          explanation: [
            '**יש ל-** + infinitivo = "deve-se": יש לבדוק את הנתונים.',
            '**אין ל-** + infinitivo = "não se deve": אין להסיק מסקנות מהירות.',
            '**ניתן ל-** / **אפשר ל-** = "é possível": ניתן להסיק ש…',
            '**עשוי ל-** = "pode/tende a" (possibilidade): הגורם עשוי להשפיע.',
            '**על מנת ל-** = "a fim de" (formal de כדי).',
          ],
          examples: [
            { text: 'ניתן להסיק שהשינה משפיעה על הציונים.', meaning: 'Pode-se concluir que o sono influencia as notas.' },
            { text: 'יש להביא בחשבון גורמים נוספים.', meaning: 'Deve-se levar em conta outros fatores.' },
          ],
          exercises: [
            gmc('he-e1-g1', '"Pode-se concluir que…":', ['ניתן להסיק ש…', 'יש להסיק ש…', 'אין להסיק ש…'], 'ניתן = é possível; יש ל = é necessário.'),
            fill('he-e1-g2', 'יש ___ בחשבון את כל הנתונים. (levar)', ['להביא'], 'expressão fixa: להביא בחשבון'),
            gmc('he-e1-g3', 'על מנת ___ את ההשערה, נערך ניסוי.', ['להוכיח', 'הוכחה', 'מוכיח', 'הוכיחו'], 'על מנת + infinitivo.', true),
            gmc('he-e1-g4', '"Não se deve tirar conclusões precipitadas":', ['אין להסיק מסקנות נמהרות.', 'יש להסיק מסקנות נמהרות.', 'לא ניתן מסקנות נמהרות.']),
          ],
        },
        {
          id: 'nominalizacao',
          title: 'Nominalização (שם פעולה)',
          explanation: [
            'Textos acadêmicos transformam verbos em substantivos de ação. Cada binyan tem seu padrão:',
            '**Pa‘al** → בדיקה, כתיבה (לבדוק → בדיקה). **Pi‘el** → ניתוח, דיבור (לנתח → ניתוח). **Hif‘il** → החלטה, הוכחה (להחליט → החלטה). **Hitpa‘el** → התפתחות (להתפתח → התפתחות).',
          ],
          examples: [
            { text: 'ניתוח הנתונים נמשך שנה.', meaning: 'A análise dos dados durou um ano.' },
            { text: 'ההחלטה התקבלה אחרי דיון.', meaning: 'A decisão foi tomada após discussão.' },
          ],
          exercises: [
            gmc('he-e1-g5', 'Substantivo de לנתח:', ['ניתוח', 'נתיחה', 'התנתחות']),
            gmc('he-e1-g6', 'Substantivo de להחליט:', ['החלטה', 'חליטה', 'מחליט']),
            gmc('he-e1-g7', 'Substantivo de להשתמש:', ['שימוש', 'השתמשות', 'משמש']),
            gmc('he-e1-g8', 'Substantivo de לבדוק:', ['בדיקה', 'בידוק', 'הבדקה']),
          ],
        },
      ],
      reading: [
        {
          id: 'sono',
          title: 'Sono e desempenho acadêmico',
          text: 'מחקר שנערך לאחרונה באחת האוניברסיטאות בישראל בדק את הקשר בין שעות השינה לבין הישגים לימודיים. החוקרים ניתחו נתונים של כאלפיים סטודנטים ומצאו כי סטודנטים שישנו פחות משש שעות בלילה השיגו ציונים נמוכים במידה משמעותית לעומת חבריהם. עם זאת, החוקרים מדגישים כי אין להסיק מכך שהשינה היא הגורם היחיד להצלחה, שכן גורמים נוספים, כגון מצב כלכלי ועבודה במקביל ללימודים, עשויים להשפיע אף הם.',
          translation:
            'Uma pesquisa realizada recentemente numa universidade em Israel examinou a relação entre horas de sono e desempenho acadêmico. Os pesquisadores analisaram dados de cerca de dois mil estudantes e descobriram que estudantes que dormiam menos de seis horas por noite obtinham notas significativamente mais baixas em comparação com os colegas. Contudo, os pesquisadores enfatizam que não se deve concluir disso que o sono é o único fator de sucesso, pois outros fatores, como a situação econômica e trabalhar paralelamente aos estudos, também podem influenciar.',
          glossary: [
            { term: 'הישגים', meaning: 'desempenho; conquistas' },
            { term: 'במקביל ל-', meaning: 'paralelamente a' },
            { term: 'אף הם', meaning: 'também eles' },
          ],
          questions: [
            qt('he-e1-r1', 'מה בדק המחקר?', ['את הקשר בין שינה להישגים לימודיים', 'את המצב הכלכלי של סטודנטים', 'כמה שעות סטודנטים עובדים'], 'O que a pesquisa examinou?'),
            qt('he-e1-r2', 'על מה מדגישים החוקרים?', ['השינה איננה הגורם היחיד להצלחה', 'השינה איננה משפיעה כלל', 'יש לישון לפחות עשר שעות'], 'O que os pesquisadores enfatizam?'),
            qt('he-e1-r3', 'המילה "שכן" במשפט האחרון פירושה:', ['כי', 'אבל', 'לכן', 'אם'], 'A palavra "shekken" significa:'),
          ],
        },
      ],
      listening: [
        li('he-e1-l1', 'הממצאים מצביעים על מגמה ברורה', "ha-mimtsa'im matsbi'im al megama brura", 'os resultados apontam uma tendência clara'),
        li('he-e1-l2', 'יש לבדוק את ההשערה', "yesh livdok et ha-hash'ara", 'é preciso testar a hipótese'),
        li('he-e1-l3', 'החוקרים ניתחו את הנתונים', 'ha-chokrim nitchu et ha-netunim', 'os pesquisadores analisaram os dados'),
        li('he-e1-l4', 'חלה ירידה במספר הסטודנטים', 'chala yerida be-mispar ha-studentim', 'houve uma queda no número de estudantes'),
      ],
      pronunciation: [
        pr('he-e1-p1', 'משמעותי', "mashma'uti", 'significativo', 'mash-ma-U-ti.'),
        pr('he-e1-p2', 'ממצאים', "mimtsa'im", 'resultados'),
        pr('he-e1-p3', 'התופעה', "ha-tofa'a", 'o fenômeno'),
        pr('he-e1-p4', 'במידה רבה', 'be-mida raba', 'em grande medida'),
      ],
      writing: [
        {
          id: 'resumo-academico',
          title: 'Resumo acadêmico',
          instructions: 'Resuma o texto "Sono e desempenho acadêmico" em 40–60 palavras, em registro formal, usando nominalizações e ניתן / יש ל-.',
          minWords: 40,
          keywordGroups: [['המחקר', 'מחקר'], ['ניתן', 'יש ל', 'אין ל'], ['ממצא', 'ממצאים', 'נתונים']],
          checklist: ['Não copiei frases inteiras do texto.', 'Usei pelo menos 2 nominalizações.', 'Mantive o registro formal.'],
          model:
            'המחקר בחן את הקשר בין משך השינה לבין הישגים לימודיים. ניתוח הנתונים של כאלפיים סטודנטים הראה כי שינה של פחות משש שעות קשורה לציונים נמוכים. עם זאת, אין להסיק מן הממצאים כי השינה היא הגורם היחיד, שכן גם מצב כלכלי ועבודה עשויים להשפיע.',
        },
      ],
      practical: [
        {
          id: 'abstract',
          title: 'Termos da sua área',
          description: 'Leia o resumo (תקציר) de um artigo em hebraico da sua área e liste 10 termos técnicos.',
          steps: ['Encontre um artigo (ex.: repositórios de universidades israelenses).', 'Liste 10 termos com tradução.', 'Crie flashcards pessoais com eles.'],
          skill: 'leitura',
          minutes: 20,
        },
        {
          id: 'grafico',
          title: 'Explique um gráfico',
          description: 'Explique um gráfico qualquer em voz alta usando עלייה, ירידה e מגמה.',
          steps: ['Escolha um gráfico de notícias.', 'Descreva a tendência geral.', 'Cite um dado específico.'],
          skill: 'pronuncia',
          minutes: 8,
        },
      ],
      exam: [
        ex('he-e1-e1', 'completion', 'החוקרים ___ את הנתונים במשך שנה.', ['ניתחו', 'ניתוח', 'נותחו', 'לנתח']),
        ex('he-e1-e2', 'completion', 'ההשערה לא ___ בניסוי.', ['הוכחה', 'הוכיחה', 'להוכיח', 'מוכיחים'], 'A hipótese "não foi provada": passiva (Huf‘al).'),
        ex('he-e1-e3', 'restatement', 'אין להסיק מכך שהשינה היא הגורם היחיד.', ['לא נכון לקבוע שרק השינה משפיעה.', 'השינה היא הגורם היחיד.', 'אין קשר בין השינה להצלחה.', 'יש לישון יותר כדי להצליח.']),
      ],
    },
    {
      id: 'he-e2',
      title: 'Sociedade e argumentação',
      subtitle: 'Estruturas argumentativas e expressões idiomáticas',
      vocab: [
        v('he-e2-v1', 'אתגר', 'etgar', 'desafio'),
        v('he-e2-v2', 'שוויון', 'shivyon', 'igualdade'),
        v('he-e2-v3', 'זכויות', 'zchuyot', 'direitos'),
        v('he-e2-v4', 'לקדם', 'lekadem', 'promover', 'verbo'),
        v('he-e2-v5', 'מדיניות', 'mediniyut', 'política (diretrizes)'),
        v('he-e2-v6', 'דיון', 'diyun', 'discussão; debate'),
        v('he-e2-v7', 'לטעון', "lit'on", 'argumentar; afirmar', 'verbo'),
        v('he-e2-v8', 'טענה', "ta'ana", 'argumento; alegação'),
        v('he-e2-v9', 'להתמודד עם', 'lehitmoded im', 'lidar com; enfrentar', 'verbo'),
        v('he-e2-v10', 'לא זו בלבד ש… אלא', 'lo zo bilvad she… ela', 'não só… mas também'),
        v('he-e2-v11', 'אי לכך', 'i lechach', 'portanto (formal)'),
        v('he-e2-v12', 'בעקבות', "be-ikvot", 'em consequência de; após'),
        v('he-e2-v13', 'לרבות', 'lerabot', 'incluindo'),
        v('he-e2-v14', 'ככל ש… כך', 'kechol she… kach', 'quanto mais… mais'),
        v('he-e2-v15', 'שיתוף פעולה', "shituf pe'ula", 'cooperação'),
      ],
      grammar: [
        {
          id: 'argumentacao',
          title: 'Estruturas argumentativas',
          explanation: [
            '**לא זו בלבד ש… אלא (ש)גם…** = não só… mas também.',
            '**הן… והן…** = tanto… quanto.',
            '**ככל ש… כך…** = quanto mais… (tanto) mais.',
            '**אמנם… אולם/אך…** = é verdade que… porém.',
          ],
          examples: [
            { text: 'ככל שקוראים יותר, כך הכתיבה משתפרת.', meaning: 'Quanto mais se lê, mais a escrita melhora.' },
            { text: 'הן הסטודנטים והן המרצים השתתפו בדיון.', meaning: 'Tanto os estudantes quanto os professores participaram do debate.' },
          ],
          exercises: [
            fill('he-e2-g1', 'לא זו בלבד שהוא איחר, ___ שגם שכח את המסמכים.', ['אלא'], 'לא זו בלבד… אלא'),
            gmc('he-e2-g2', 'הן הסטודנטים ___ המרצים השתתפו בדיון.', ['והן', 'וגם', 'אלא', 'כך'], 'הן… והן', true),
            gmc('he-e2-g3', '"Quanto mais se treina, mais se melhora":', ['ככל שמתאמנים יותר, כך משתפרים.', 'כמה שמתאמנים, אז משתפרים.', 'אם מתאמנים יותר, כך משתפרים.']),
          ],
        },
        {
          id: 'expressoes',
          title: 'Expressões idiomáticas comuns',
          explanation: [
            'Expressões aparecem em textos jornalísticos e na fala. Aprenda-as como blocos.',
            '**לשבור את הראש** = quebrar a cabeça · **על רגל אחת** = resumidamente · **מתחת לאף** = debaixo do nariz · **לעשות חיים** = curtir a vida.',
          ],
          examples: [
            { text: 'תסביר לי את זה על רגל אחת.', meaning: 'Explique-me isso resumidamente.' },
            { text: 'שברתי את הראש על השאלה הזאת.', meaning: 'Quebrei a cabeça com essa questão.' },
          ],
          exercises: [
            gmc('he-e2-g4', '"על רגל אחת" significa:', ['resumidamente', 'com dificuldade', 'de pé']),
            gmc('he-e2-g5', '"לשבור את הראש" significa:', ['pensar muito para resolver algo', 'machucar-se', 'ficar com raiva']),
            gmc('he-e2-g6', '"זה קרה מתחת לאף שלו" significa:', ['aconteceu bem na frente dele sem que percebesse', 'aconteceu longe dele', 'ele causou aquilo']),
          ],
        },
      ],
      reading: [
        {
          id: 'remoto',
          title: 'O trabalho remoto',
          text: 'בעקבות משבר הקורונה, עובדים רבים החלו לעבוד מהבית. לא זו בלבד שהעבודה מרחוק חוסכת זמן נסיעה, אלא שהיא גם מאפשרת לעובדים לאזן טוב יותר בין העבודה למשפחה. אולם, יש הטוענים כי העבודה מהבית פוגעת בשיתוף הפעולה בין עמיתים ומקשה על עובדים חדשים להשתלב. אי לכך, ארגונים רבים מאמצים כיום מודל היברידי, הכולל ימי עבודה במשרד לצד ימי עבודה מהבית.',
          translation:
            'Em consequência da crise da covid, muitos trabalhadores passaram a trabalhar de casa. O trabalho remoto não só economiza tempo de deslocamento, como também permite equilibrar melhor trabalho e família. Porém, há quem argumente que o trabalho em casa prejudica a cooperação entre colegas e dificulta a integração de novos funcionários. Portanto, muitas organizações adotam hoje um modelo híbrido, que inclui dias de trabalho no escritório ao lado de dias de trabalho em casa.',
          glossary: [
            { term: 'לאזן', meaning: 'equilibrar' },
            { term: 'להשתלב', meaning: 'integrar-se' },
            { term: 'מאמצים', meaning: 'adotam' },
          ],
          questions: [
            qt('he-e2-r1', 'מהו יתרון של העבודה מרחוק לפי הקטע?', ['חיסכון בזמן נסיעה', 'שיפור שיתוף הפעולה', 'קליטה קלה של עובדים חדשים'], 'Qual é uma vantagem do trabalho remoto?'),
            qt('he-e2-r2', 'מה הפתרון שאימצו ארגונים רבים?', ['מודל היברידי', 'עבודה מהבית בלבד', 'חזרה מלאה למשרד'], 'Que solução muitas organizações adotaram?'),
            qt('he-e2-r3', 'הביטוי "אי לכך" פירושו:', ['לכן', 'למרות זאת', 'לדוגמה'], 'A expressão "i lechach" significa:'),
          ],
        },
      ],
      listening: [
        li('he-e2-l1', 'לא זו בלבד שהוא איחר, אלא שהוא גם שכח', 'lo zo bilvad she-hu icher, ela she-hu gam shachach', 'não só ele se atrasou, como também esqueceu'),
        li('he-e2-l2', 'ככל שמתאמנים יותר, כך משתפרים', "kechol she-mit'amnim yoter, kach mishtaprim", 'quanto mais se treina, mais se melhora'),
        li('he-e2-l3', 'תסביר לי על רגל אחת', 'tasbir li al regel achat', 'me explique resumidamente'),
        li('he-e2-l4', 'שברתי את הראש על השאלה הזאת', 'shavarti et ha-rosh al ha-she’ela ha-zot', 'quebrei a cabeça com essa pergunta'),
      ],
      pronunciation: [
        pr('he-e2-p1', 'שוויון', 'shivyon', 'igualdade'),
        pr('he-e2-p2', 'מדיניות', 'mediniyut', 'política', 'me-di-ni-YUT.'),
        pr('he-e2-p3', 'להתמודד', 'lehitmoded', 'lidar com'),
        pr('he-e2-p4', 'אי לכך', 'i lechach', 'portanto'),
      ],
      writing: [
        {
          id: 'argumentativo',
          title: 'Texto argumentativo',
          instructions: 'Escreva um texto argumentativo (120–150 palavras) sobre o trabalho remoto, com argumentos a favor, contra e uma conclusão.',
          minWords: 90,
          keywordGroups: [['לא זו בלבד', 'בנוסף', 'יתר על כן'], ['אולם', 'לעומת זאת', 'מנגד', 'אך'], ['אי לכך', 'לסיכום', 'לכן']],
          checklist: ['Introdução apresenta o tema.', 'Um parágrafo a favor e um contra.', 'Conclusão com posição clara.', 'Usei estruturas argumentativas avançadas.'],
          model:
            'בשנים האחרונות העבודה מרחוק הפכה לנפוצה מאוד. לא זו בלבד שהיא חוסכת זמן וכסף, אלא שהיא גם מאפשרת גמישות רבה יותר בשעות העבודה. יתר על כן, עובדים רבים מדווחים שהם מרוכזים יותר בבית. אולם, לעבודה מרחוק יש גם חסרונות: היא עלולה לגרום לבדידות ולפגוע בשיתוף הפעולה בצוות. מנגד, עובדים חדשים מתקשים להכיר את הארגון ואת התרבות שלו. לסיכום, נראה כי המודל ההיברידי הוא הפתרון המאוזן ביותר, שכן הוא משלב את היתרונות של שתי השיטות.',
        },
      ],
      practical: [
        {
          id: 'podcast',
          title: 'Podcast em hebraico',
          description: 'Ouça um episódio curto de podcast em hebraico e anote os argumentos principais.',
          steps: ['Escolha um episódio de 10–15 min.', 'Anote a tese e 2 argumentos.', 'Resuma em 3 frases.'],
          skill: 'audicao',
          minutes: 20,
        },
        {
          id: 'debate',
          title: 'Debate de 2 minutos',
          description: 'Debata (sozinho ou com parceiro) por 2 minutos usando ככל ש… כך e לא זו בלבד.',
          steps: ['Escolha um tema polêmico.', 'Defenda um lado por 1 minuto.', 'Defenda o outro lado por 1 minuto.'],
          skill: 'pronuncia',
          minutes: 10,
        },
      ],
      exam: [
        ex('he-e2-e1', 'completion', 'ככל שהמחיר עולה, ___ הביקוש יורד.', ['כך', 'אז', 'לכן', 'אולם']),
        ex('he-e2-e2', 'completion', '___ השינויים במדיניות, מספר הסטודנטים גדל.', ['בעקבות', 'למרות ש', 'כדי', 'אילו'], 'בעקבות + substantivo = em consequência de.'),
        ex('he-e2-e3', 'restatement', 'הוא הסביר את הנושא על רגל אחת.', ['הוא הסביר את הנושא בקצרה.', 'הוא הסביר את הנושא בעמידה.', 'הוא התקשה להסביר את הנושא.', 'הוא הסביר את הנושא בפירוט רב.']),
      ],
    },
  ],
};

export const vav: Level = {
  id: 'vav',
  name: 'ו Vav',
  cefr: 'C1',
  description: 'Registro elevado, textos acadêmicos complexos, literatura, discurso indireto e linguagem figurada.',
  examInfo: 'Faixa mais alta do YAEL: costuma corresponder à isenção dos cursos de hebraico nas universidades (verifique a nota exigida pela sua instituição).',
  canDo: [
    'Ler textos acadêmicos densos com rapidez e precisão.',
    'Reconhecer nuances, ironia e linguagem figurada.',
    'Escrever ensaios e resenhas em registro elevado.',
  ],
  units: [
    {
      id: 'he-f1',
      title: 'Registro elevado e reformulação',
      subtitle: 'Conectivos formais e estratégias de ניסוח מחדש',
      vocab: [
        v('he-f1-v1', 'לפיכך', 'lefichach', 'portanto; por conseguinte'),
        v('he-f1-v2', 'אף על פי כן', 'af al pi chen', 'ainda assim; mesmo assim'),
        v('he-f1-v3', 'הואיל ו-', "ho'il ve-", 'visto que; uma vez que'),
        v('he-f1-v4', 'דהיינו', 'dehainu', 'isto é; ou seja'),
        v('he-f1-v5', 'זאת ועוד', "zot ve-od", 'além disso (formal)'),
        v('he-f1-v6', 'לכאורה', 'lichora', 'aparentemente; supostamente'),
        v('he-f1-v7', 'בהכרח', 'be-hechrach', 'necessariamente'),
        v('he-f1-v8', 'מובהק', 'muvhak', 'marcante; estatisticamente significativo', 'adj.'),
        v('he-f1-v9', 'ניכר', 'nikar', 'considerável; perceptível', 'adj.'),
        v('he-f1-v10', 'סוגיה', 'sugiya', 'questão; tema em debate'),
        v('he-f1-v11', 'שיח', "si'ach", 'discurso; diálogo'),
        v('he-f1-v12', 'להפריך', 'lehafrich', 'refutar', 'verbo'),
        v('he-f1-v13', 'לבסס', 'levases', 'fundamentar; consolidar', 'verbo'),
        v('he-f1-v14', 'היבט', 'hebet', 'aspecto'),
        v('he-f1-v15', 'אלמלא', 'ilmale', 'se não fosse; não fosse'),
      ],
      grammar: [
        {
          id: 'conectivos-elevados',
          title: 'Conectivos do registro elevado',
          explanation: [
            '**הואיל ו-** (visto que) = מכיוון ש- · **לפיכך** (por conseguinte) = לכן · **אף על פי כן** (ainda assim) = למרות זאת.',
            '**דהיינו** (isto é) introduz uma explicação ou definição.',
            '**אלמלא** (se não fosse) + substantivo/oração, seguido de condicional irreal: אלמלא עזרתו, לא היינו מסיימים.',
          ],
          examples: [
            { text: 'הואיל והנתונים חלקיים, אין להסיק מסקנות.', meaning: 'Visto que os dados são parciais, não se devem tirar conclusões.' },
            { text: 'אלמלא עזרתו, לא היינו מסיימים בזמן.', meaning: 'Não fosse a ajuda dele, não teríamos terminado a tempo.' },
          ],
          exercises: [
            gmc('he-f1-g1', '___ והנתונים חלקיים, אין להסיק מסקנות חד-משמעיות.', ['הואיל', 'אף על פי', 'אלמלא', 'דהיינו'], 'Causa formal.', true),
            gmc('he-f1-g2', 'המחקר היה קצר; ___, ממצאיו מעניינים.', ['אף על פי כן', 'לפיכך', 'הואיל ו', 'דהיינו'], 'Concessão: mesmo assim.', true),
            gmc('he-f1-g3', '___ עזרתו, לא היינו מסיימים בזמן.', ['אלמלא', 'הואיל', 'לפיכך', 'זאת ועוד'], 'Condição irreal negativa.', true),
            gmc('he-f1-g4', 'התופעה, ___ הירידה בשיעור הילודה, מעסיקה חוקרים רבים.', ['דהיינו', 'לפיכך', 'אלמלא', 'אף על פי כן'], 'Explicação: isto é.', true),
          ],
        },
        {
          id: 'reformulacao',
          title: 'Estratégias de reformulação (ניסוח מחדש)',
          explanation: [
            'Nas questões de reformulação, escolha a frase que **preserva exatamente o sentido** — nem mais, nem menos.',
            '1) Identifique a **ideia central** e a **relação lógica** (causa, contraste, condição).',
            '2) Atenção a **quantificadores** (כל, רוב, חלק, אף אחד) e **modalidade** (חייב, עשוי, ייתכן): "pode" ≠ "deve".',
            '3) Cuidado com **negações duplas** e com opções que copiam palavras do original mas mudam o sentido.',
          ],
          examples: [
            { text: 'לא כל הסטודנטים הצליחו.', meaning: '= Alguns estudantes não tiveram sucesso. (≠ nenhum teve sucesso)' },
            { text: 'ייתכן שהגורם משפיע.', meaning: '= É possível que o fator influencie. (≠ o fator influencia)' },
          ],
          exercises: [
            gmc('he-f1-g5', 'Qual reformula "לא כל המשתתפים הסכימו עם ההצעה"?', ['חלק מהמשתתפים לא הסכימו עם ההצעה.', 'אף אחד מהמשתתפים לא הסכים עם ההצעה.', 'כל המשתתפים התנגדו להצעה.']),
            gmc('he-f1-g6', 'Qual reformula "ייתכן שהתרופה תשפר את המצב"?', ['התרופה עשויה לשפר את המצב.', 'התרופה תשפר את המצב בוודאות.', 'התרופה לא תשפר את המצב.']),
            gmc('he-f1-g7', 'Qual reformula "אין זה נכון שהמחקר לא הצליח"?', ['המחקר הצליח.', 'המחקר נכשל.', 'אין מחקר כזה.']),
          ],
        },
      ],
      reading: [
        {
          id: 'sapir-whorf',
          title: 'Língua e pensamento',
          text: 'סוגיית השפעתה של השפה על דפוסי החשיבה העסיקה בלשנים ופילוסופים במשך דורות. לפי ההשערה המכונה "השערת ספיר-וורף", השפה שבה אדם מדבר מעצבת, ולו באופן חלקי, את הדרך שבה הוא תופס את המציאות. גרסתה החזקה של ההשערה, דהיינו הטענה שהשפה קובעת את החשיבה באופן מוחלט, הופרכה ברובה. אף על פי כן, מחקרים עדכניים מצביעים על השפעות מובהקות, אם כי מתונות, של השפה על תחומים כגון תפיסת צבעים והתמצאות במרחב.',
          translation:
            'A questão da influência da língua sobre os padrões de pensamento ocupou linguistas e filósofos por gerações. Segundo a chamada "hipótese de Sapir-Whorf", a língua que a pessoa fala molda, ao menos parcialmente, o modo como ela percebe a realidade. A versão forte da hipótese, isto é, a afirmação de que a língua determina o pensamento de forma absoluta, foi em grande parte refutada. Ainda assim, estudos recentes apontam efeitos significativos, embora moderados, da língua em áreas como a percepção de cores e a orientação espacial.',
          glossary: [
            { term: 'ולו באופן חלקי', meaning: 'ainda que parcialmente' },
            { term: 'אם כי', meaning: 'embora' },
            { term: 'התמצאות במרחב', meaning: 'orientação espacial' },
          ],
          questions: [
            qt('he-f1-r1', 'מה טוענת הגרסה החזקה של ההשערה?', ['שהשפה קובעת את החשיבה באופן מוחלט', 'שאין קשר בין שפה לחשיבה', 'שהשפה משפיעה רק על צבעים'], 'O que afirma a versão forte?'),
            qt('he-f1-r2', 'מה מעמדה של הגרסה החזקה כיום?', ['היא הופרכה ברובה', 'היא הוכחה לחלוטין', 'טרם נבדקה'], 'Qual é o status da versão forte hoje?'),
            qt('he-f1-r3', 'ההשפעות שנמצאו במחקרים העדכניים הן:', ['מובהקות אך מתונות', 'חזקות ומוחלטות', 'לא מובהקות'], 'Os efeitos encontrados nos estudos recentes são:'),
            qt('he-f1-r4', 'הביטוי "ולו באופן חלקי" פירושו:', ['לפחות במידה מסוימת', 'באופן מלא', 'בשום אופן'], 'A expressão "velu be-ofen chelki" significa:'),
          ],
        },
      ],
      listening: [
        li('he-f1-l1', 'הטענה הזאת הופרכה ברובה', "ha-ta'ana ha-zot hufrecha be-ruba", 'essa afirmação foi em grande parte refutada'),
        li('he-f1-l2', 'אף על פי כן, הממצאים מעניינים', "af al pi chen, ha-mimtsa'im me'anyenim", 'ainda assim, os resultados são interessantes'),
        li('he-f1-l3', 'הואיל והזמן קצר, נתמקד בעיקר', "ho'il ve-ha-zman katsar, nitmaked ba-ikar", 'visto que o tempo é curto, vamos focar no essencial'),
        li('he-f1-l4', 'יש לבחון את הסוגיה מכמה היבטים', 'yesh livchon et ha-sugiya mi-kama hebetim', 'é preciso examinar a questão sob vários aspectos'),
      ],
      pronunciation: [
        pr('he-f1-p1', 'לכאורה', 'lichora', 'aparentemente', 'li-cho-RA.'),
        pr('he-f1-p2', 'בהכרח', 'be-hechrach', 'necessariamente'),
        pr('he-f1-p3', 'פרדיגמה', 'paradigma', 'paradigma'),
        pr('he-f1-p4', 'אף על פי כן', 'af al pi chen', 'ainda assim'),
      ],
      writing: [
        {
          id: 'ensaio',
          title: 'Ensaio acadêmico',
          instructions: 'Escreva um ensaio curto (150–200 palavras): "A língua molda o pensamento?" Inclua introdução, argumentos, contra-argumento e conclusão, em registro elevado.',
          minWords: 120,
          keywordGroups: [['הואיל', 'לפיכך', 'זאת ועוד'], ['אף על פי כן', 'לעומת זאת', 'מנגד', 'אולם'], ['לסיכום', 'לפיכך', 'אי לכך']],
          checklist: ['Tese clara na introdução.', 'Pelo menos 2 argumentos fundamentados.', 'Contra-argumento e resposta a ele.', 'Conclusão retoma a tese.', 'Registro elevado do início ao fim.'],
          model:
            'השאלה האם השפה מעצבת את החשיבה מעסיקה חוקרים מתחומים שונים. במאמר זה אטען כי לשפה השפעה ממשית, אם כי מוגבלת, על דרך החשיבה. ראשית, מחקרים בתחום תפיסת הצבעים מראים כי דוברי שפות המבחינות בין גוונים מסוימים מזהים אותם מהר יותר. זאת ועוד, אופן התיאור של כיוונים במרחב משתנה משפה לשפה, ומשפיע על ההתמצאות של הדוברים. מנגד, ניתן לטעון כי בני אדם מסוגלים לחשוב על מושגים שאין להם מילה בשפתם, ולפיכך השפה אינה קובעת את החשיבה באופן מוחלט. אף על פי כן, אין בכך כדי לשלול השפעה חלקית. לסיכום, נראה כי השפה אינה כלא לחשיבה, אלא עדשה המכוונת את תשומת ליבנו.',
        },
      ],
      practical: [
        {
          id: 'coluna',
          title: 'Reescreva uma coluna de opinião',
          description: 'Leia uma coluna de opinião num jornal israelense e reescreva 3 frases num registro mais simples.',
          steps: ['Escolha uma coluna.', 'Sublinhe 3 frases difíceis.', 'Reescreva-as mantendo o sentido (treino de ניסוח מחדש).'],
          skill: 'escrita',
          minutes: 20,
        },
        {
          id: 'simulado',
          title: 'Simulado YAEL cronometrado',
          description: 'Faça um simulado completo na aba Treino, respeitando o tempo.',
          steps: ['Abra Treino → Simulado do exame.', 'Não pause o cronômetro.', 'Revise cada erro e anote o motivo.'],
          skill: 'exame',
          minutes: 30,
        },
      ],
      exam: [
        ex('he-f1-e1', 'restatement', 'הואיל והנתונים חלקיים, אין להסיק מסקנות.', ['מאחר שהמידע אינו שלם, אין לקבוע מסקנות.', 'למרות שהמידע חלקי, יש להסיק מסקנות.', 'הנתונים שלמים, ולכן ניתן להסיק מסקנות.', 'אין נתונים, ולכן אין מסקנות.']),
        ex('he-f1-e2', 'completion', 'החוקר ניסה ___ את הטענה, אך לא מצא ראיות נגדה.', ['להפריך', 'לבסס', 'לאשש', 'לקבל'], 'Procurar provas CONTRA = tentar refutar.'),
        ex('he-f1-e3', 'completion', '___ הגשם, היינו יוצאים לטיול.', ['אלמלא', 'למרות', 'הואיל', 'כיוון'], 'Condição irreal: não fosse a chuva.'),
      ],
    },
    {
      id: 'he-f2',
      title: 'Literatura e nuance',
      subtitle: 'Discurso indireto e linguagem figurada',
      vocab: [
        v('he-f2-v1', 'רמז', 'remez', 'alusão; pista'),
        v('he-f2-v2', 'לרמוז', 'lirmoz', 'insinuar; aludir', 'verbo'),
        v('he-f2-v3', 'משמעות כפולה', "mashma'ut kfula", 'duplo sentido'),
        v('he-f2-v4', 'עלילה', 'alila', 'enredo'),
        v('he-f2-v5', 'דמות', 'dmut', 'personagem; figura'),
        v('he-f2-v6', 'מספר', 'mesaper', 'narrador'),
        v('he-f2-v7', 'סגנון', 'signon', 'estilo'),
        v('he-f2-v8', 'ביקורת', 'bikoret', 'crítica; resenha'),
        v('he-f2-v9', 'לעורר', "le'orer", 'despertar; provocar', 'verbo'),
        v('he-f2-v10', 'מעורר מחשבה', "me'orer machshava", 'instigante'),
        v('he-f2-v11', 'בין השורות', 'bein ha-shurot', 'nas entrelinhas'),
        v('he-f2-v12', 'געגועים', "ga'agu'im", 'saudade'),
        v('he-f2-v13', 'להתרחש', 'lehitrachesh', 'acontecer; desenrolar-se', 'verbo'),
        v('he-f2-v14', 'סמטה', 'simta', 'beco; viela'),
        v('he-f2-v15', 'לטעמי', "le-ta'mi", 'a meu gosto; na minha opinião'),
      ],
      grammar: [
        {
          id: 'discurso-indireto',
          title: 'Discurso indireto: o tempo verbal se mantém',
          explanation: [
            'Em português, o discurso indireto "recua" o tempo ("Ele disse que **estava** cansado"). Em hebraico, **mantém-se o tempo da fala original**:',
            '"אני עייף" → **הוא אמר שהוא עייף** (presente!). "אבוא מחר" → **היא אמרה שהיא תבוא מחר** (futuro!).',
            'Perguntas indiretas de sim/não usam **אם**: שאלו אם אני יודע.',
          ],
          examples: [
            { text: 'הוא אמר שהוא עייף.', meaning: 'Ele disse que estava cansado.' },
            { text: 'היא אמרה שהיא תבוא מחר.', meaning: 'Ela disse que viria amanhã.' },
            { text: 'שאלו אותי אם אני יודע עברית.', meaning: 'Perguntaram-me se eu sabia hebraico.' },
          ],
          exercises: [
            gmc('he-f2-g1', '"Ele disse que estava cansado":', ['הוא אמר שהוא עייף.', 'הוא אמר שהוא היה עייף אז.', 'הוא אמר אם הוא עייף.'], 'Mantém o presente da fala original.'),
            gmc('he-f2-g2', '"Ela disse que viria amanhã":', ['היא אמרה שהיא תבוא מחר.', 'היא אמרה שהיא באה מחר אתמול.', 'היא אמרה שהיא הייתה באה מחר.']),
            fill('he-f2-g3', 'שאלו אותי ___ אני יודע את התשובה. (se)', ['אם'], 'pergunta indireta sim/não'),
          ],
        },
        {
          id: 'figurada',
          title: 'Linguagem figurada',
          explanation: [
            'Textos literários e jornalísticos usam metáforas fixas. Entender o sentido figurado é essencial para questões de compreensão.',
            '**על גג העולם** = extremamente feliz · **מקלחת קרה** = decepção súbita · **לפתוח דף חדש** = recomeçar · **לשים את הקלפים על השולחן** = ser transparente.',
          ],
          examples: [
            { text: 'אחרי הזכייה הוא הרגיש על גג העולם.', meaning: 'Depois da vitória ele se sentiu nas nuvens.' },
            { text: 'הם החליטו לפתוח דף חדש.', meaning: 'Eles decidiram recomeçar.' },
          ],
          exercises: [
            gmc('he-f2-g4', '"קיבלתי מקלחת קרה" significa:', ['tive uma decepção súbita', 'tomei banho frio', 'fiquei doente']),
            gmc('he-f2-g5', '"הוא שם את הקלפים על השולחן" significa:', ['foi totalmente transparente', 'perdeu no jogo', 'arrumou a mesa']),
            gmc('he-f2-g6', '"לפתוח דף חדש" significa:', ['recomeçar', 'escrever uma carta', 'mudar de emprego obrigatoriamente']),
          ],
        },
      ],
      reading: [
        {
          id: 'naama',
          title: 'O bairro da infância',
          text: 'כשחזרה נעמה לשכונת ילדותה, אחרי עשרים שנה, דבר לא נראה לה כפי שזכרה. העצים נראו נמוכים יותר, והרחוב, שבעיני הילדה היה עולם שלם, התכווץ לכדי סמטה צרה. רק ריח הלחם מהמאפייה הפינתית נותר בדיוק כשהיה, כאילו הזמן פסח עליו. היא עמדה מולה ארוכות, ולא ידעה אם היא מתגעגעת למקום, או לילדה שהייתה.',
          translation:
            'Quando Naama voltou ao bairro de sua infância, depois de vinte anos, nada lhe pareceu como ela lembrava. As árvores pareciam mais baixas, e a rua, que aos olhos da menina era um mundo inteiro, encolheu até virar uma viela estreita. Só o cheiro do pão da padaria da esquina permanecera exatamente como era, como se o tempo o tivesse poupado. Ela ficou diante dela longamente, sem saber se sentia saudade do lugar ou da menina que fora.',
          glossary: [
            { term: 'התכווץ', meaning: 'encolheu' },
            { term: 'פסח על', meaning: 'pulou; poupou' },
            { term: 'ארוכות', meaning: 'longamente' },
          ],
          questions: [
            qt('he-f2-r1', 'מה לא השתנה בשכונה?', ['ריח הלחם מהמאפייה', 'גובה העצים', 'רוחב הרחוב'], 'O que não mudou no bairro?'),
            qt('he-f2-r2', 'מדוע הרחוב נראה לנעמה קטן?', ['כי בילדותה הוא נראה לה עולם שלם', 'כי הרחוב נהרס', 'כי בנו בו בניינים'], 'Por que a rua pareceu pequena?'),
            qt('he-f2-r3', 'המשפט האחרון רומז ש:', ['ייתכן שהגעגוע הוא לעצמה בעבר', 'נעמה רוצה לקנות לחם', 'נעמה לא זוכרת את השכונה'], 'A última frase insinua que:'),
            qt('he-f2-r4', '"כאילו הזמן פסח עליו" פירושו:', ['הזמן לא השפיע עליו', 'הוא נעלם עם הזמן', 'הוא קשור לחג הפסח'], '"Como se o tempo o tivesse poupado" significa:'),
          ],
        },
      ],
      listening: [
        li('he-f2-l1', 'צריך לקרוא בין השורות', 'tsarich likro bein ha-shurot', 'é preciso ler nas entrelinhas'),
        li('he-f2-l2', 'הספר מעורר מחשבה', "ha-sefer me'orer machshava", 'o livro é instigante'),
        li('he-f2-l3', 'הוא אמר שהוא יבוא מחר', 'hu amar she-hu yavo machar', 'ele disse que viria amanhã'),
        li('he-f2-l4', 'העלילה מתרחשת בירושלים', 'ha-alila mitrachéshet bi-Yerushalayim', 'o enredo se passa em Jerusalém'),
      ],
      pronunciation: [
        pr('he-f2-p1', 'מעורר מחשבה', "me'orer machshava", 'instigante'),
        pr('he-f2-p2', 'עלילה', 'alila', 'enredo', 'a-li-LA.'),
        pr('he-f2-p3', 'בין השורות', 'bein ha-shurot', 'nas entrelinhas'),
        pr('he-f2-p4', 'געגועים', "ga'agu'im", 'saudade'),
      ],
      writing: [
        {
          id: 'resenha',
          title: 'Resenha crítica',
          instructions: 'Escreva uma resenha (150–200 palavras) de um livro ou filme: enredo, personagens, estilo e sua avaliação.',
          minWords: 120,
          keywordGroups: [['עלילה', 'העלילה'], ['דמות', 'דמויות', 'הדמות'], ['לדעתי', 'לטעמי'], ['סגנון', 'הסגנון']],
          checklist: ['Resumi o enredo sem contar o final.', 'Comentei personagens e estilo.', 'Dei uma avaliação justificada.', 'Usei discurso indireto ao menos uma vez.'],
          model:
            'הספר "סיפור על אהבה וחושך" מאת עמוס עוז הוא רומן אוטוביוגרפי המתרחש בירושלים בשנות הארבעים והחמישים. העלילה עוקבת אחר ילדותו של המספר ואחר משפחתו, ובמרכזה דמות האם, אישה רגישה ומסתורית. הסגנון עשיר ופיוטי, ולעיתים המשפטים הארוכים דורשים קריאה איטית וסבלנית. המספר מתאר את הוריו בחמלה, אך גם בכנות כואבת. לטעמי, כוחו של הספר טמון ביכולת לשלב סיפור משפחתי אישי עם תולדות המדינה. חברה שלי אמרה שהספר שינה את הדרך שבה היא רואה את העיר, ואני מבין למה. זהו ספר מעורר מחשבה, שכדאי לקרוא בין השורות.',
        },
      ],
      practical: [
        {
          id: 'conto',
          title: 'Leia um conto israelense',
          description: 'Leia um conto curto de autor israelense contemporâneo e escreva um resumo de 5 frases.',
          steps: ['Escolha um conto curto.', 'Leia uma vez sem dicionário.', 'Releia e escreva o resumo.'],
          skill: 'leitura',
          minutes: 25,
        },
        {
          id: 'serie',
          title: 'Série israelense com legendas em hebraico',
          description: 'Assista a um episódio com legendas em hebraico e anote 10 expressões.',
          steps: ['Ative legendas em hebraico.', 'Pause para anotar expressões.', 'Pesquise o sentido figurado delas.'],
          skill: 'audicao',
          minutes: 45,
        },
      ],
      exam: [
        ex('he-f2-e1', 'completion', 'הסופר ___ לאירועים היסטוריים מבלי לציין אותם במפורש.', ['רומז', 'מצהיר', 'מכריז', 'מתעלם'], '"Sem mencioná-los explicitamente" → alude.'),
        ex('he-f2-e2', 'restatement', 'הביקורת על הספר הייתה חיובית ברובה.', ['רוב המבקרים שיבחו את הספר.', 'כל המבקרים שנאו את הספר.', 'הספר לא זכה לביקורת.', 'המבקרים התעלמו מהספר.']),
        ex('he-f2-e3', 'completion', 'הדמות הראשית ___ שינוי עמוק במהלך הרומן.', ['עוברת', 'מעבירים', 'להעביר', 'מעבר']),
      ],
    },
  ],
};
