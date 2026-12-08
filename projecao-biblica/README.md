# Projeção bíblica — Brasil de Joelhos

Controle de telão para leituras bíblicas. É um **arquivo HTML único**: abra
`dist/projecao-biblica-bdj.html` no Chrome ou no Edge. Não precisa instalar nada.

| Pasta | Conteúdo |
|---|---|
| `dist/projecao-biblica-bdj.html` | **O arquivo para usar** (fontes embutidas; a busca funciona sem internet com a Bíblia offline) |
| `dist/projecao-biblica-para-colar.html` | Mesmo código, leve, para anexar ou colar em chats (fontes vêm da internet) |
| `src/index.html` | Código-fonte legível (é ele que se edita) |
| `src/fonts/` | Atkinson Hyperlegible Next, Lato e Cinzel (SIL Open Font License 1.1) |
| `build.mjs` | Gera o `dist/` a partir do `src/`: `node projecao-biblica/build.mjs` |
| `test/smoke.mjs` | Teste de ponta a ponta com a API simulada: `node projecao-biblica/test/smoke.mjs` |
| `legacy/` | A versão 1.1 original, para comparação |

## Como abrir no Windows (recebido pelo WhatsApp)
1. No WhatsApp, baixe o documento e salve em um lugar fácil (por exemplo, a Área de Trabalho).
2. Clique com o botão direito no arquivo → **Abrir com** → **Google Chrome**. O Microsoft Edge também funciona.
3. Se o arquivo chegar com outro nome, como `projecao-biblica-bdj (1).html`, não tem problema: a lista e a
   aparência salvas continuam valendo, porque ficam guardadas no navegador.
4. Na primeira vez que clicar em “Abrir tela do projetor”, permita pop-ups, se o Chrome pedir.

## Visual novo (v1.5): modo claro e escuro

- **Layout de aplicativo**, no padrão de ProPresenter e Linear: barra superior fina, coluna de preparação à esquerda e palco à direita, cada um com rolagem própria. O "No telão" é a maior imagem da tela, e o "Próximo" fica ao lado.
- **Modo claro (padrão) e escuro**: o botão de sol/lua no topo alterna e a escolha fica salva neste computador. O telão não muda.
- **Controles segmentados** para as abas (Leitura, Lista, Quiosque) e para o que o telão mostra (Leitura, Descanso, Tela preta, com o modo ativo em verde).
- **Fonte Atkinson Hyperlegible Next**, feita para leitura rápida, embutida no arquivo (SIL OFL).
- Cores com um papel cada: índigo para ação e seleção, verde para o que está no telão, âmbar para atenção e vermelho só para erro.
- O sistema visual está registrado em `DESIGN.md`, na raiz do repositório.

## Auditoria de UX/UI (v1.4)

Uma auditoria completa (critique + Web Interface Guidelines) levantou 35 itens, e todos foram corrigidos:

- **Palco mais simples:** um único botão "Projetar próximo →", que projeta e avança, e "← Anterior" ao lado. O modo ativo (Leitura, Descanso, Tela preta) fica em verde, a mesma cor de "no telão".
- **Telão fechado fica claro:** borda tracejada âmbar, "Nada na sala · ao abrir: X" e um aviso com o botão "Abrir telão" quando você projeta sem telão.
- **Primeiro uso:** uma checklist "Para começar" aparece no lugar do preview vazio.
- **Teclado:** PageDown/PageUp funcionam até dentro da busca. Espaço e Enter não projetam quando o foco está num botão ou numa caixa. Esc sai do campo, F3 liga e desliga a tela preta, "/" vai para a busca e as teclas 1–9 carregam itens da lista. Uma dica de teclas mostra se os atalhos estão ativos.
- **Desfazer em vez de perder:** limpar o texto, limpar o histórico, remover imagens, restaurar a aparência e "Encerrar reunião" podem ser desfeitos pelo aviso.
- **Avisos:** os avisos ficam no canto, têm botão ×, pausam quando o mouse está em cima, e os erros ficam até serem fechados. Leitores de tela recebem os anúncios.
- **Acessibilidade:** o conteúdo atrás das Configurações fica inerte, o anel de foco aparece sempre, os alvos de toque no celular têm 44 px, as setas têm descrições de valor e as mensagens de erro dizem como corrigir.
- **Desempenho:** o ajuste do tamanho da letra usa busca binária, a renderização é agrupada por quadro e as miniaturas do quiosque não são refeitas a cada tecla.

## Correções da auditoria de design (v1.3)
Auditoria com as diretrizes de interface da Vercel e o Impeccable (nota 15/20 → sem pendências técnicas):
- Ajuda sem passos repetidos e com a informação de internet atualizada; teclas (`kbd`) com contraste ≥ 4,5:1.
- Prévias “Próximo” e “Ao vivo” descritas para leitor de tela; erros anunciados como alerta; atalho **Ir para o palco**
  (primeiro Tab); tabela de atalhos com cabeçalho; seletor “Dividir” com 44 px.
- Nome da tradução importada num campo da página (sem caixa do navegador).
- Controles deslizantes salvam ao soltar; ícones desenhados (SVG) no lugar de setas de texto; seleção, cursor e barra de rolagem
  na paleta; aviso com transição de entrada e saída (transitions.dev), desligada com “reduzir movimento”.
- O detector ainda aponta a fonte Lato e o fundo off-white como “comuns”: são escolhas do projeto e ficam.

## Importar outras traduções (v1.3)
Na seção *Bíblia offline → Outras traduções*, o botão **Importar tradução (JSON ou XML)** aceita:
- **JSON com lista de livros**: `[{"abbrev": "gn", "chapters": [["v1", "v2", …], …]}, …]`. Usa os 66 livros na ordem ou identifica pelo nome.
  Também aceita `{books: […]}` e versículos como `{text}`.
- **XML Zefania** (`<XMLBIBLE><BIBLEBOOK bnumber><CHAPTER cnumber><VERS vnumber>`), o formato do OpenLP e do Quelea.
- O arquivo gerado por **Exportar arquivo** (para levar a outro computador).

A tradução aparece em “Tradução”, no grupo **Importadas**, e a busca funciona sem internet, com o nome como crédito no telão.
O aplicativo não traz nenhum desses textos: quem importa é responsável pelos direitos da tradução.

## Segundo monitor (v1.3)
- A permissão “gerenciar janelas” agora é pedida **antes** de abrir o telão. Antes, o aviso do Chrome ficava escondido atrás da
  janela nova e ela nunca ia para o projetor. Com a permissão, a janela já abre no segundo monitor, no tamanho dele.
- Mensagens específicas: telas em **Duplicar** (Windows + P → **Estender**), permissão negada (cadeado → Gerenciamento de janelas → Permitir)
  e permissão concedida tarde demais (aparece o botão “Abrir telão”).
- Teste: `node projecao-biblica/test/screens.mjs`.

## Visual novo (v1.3) — "console quente" com abas
- **Paleta escura neutra, com um papel para cada cor:** fundo grafite `#111214`, cartões `#18191c`, texto `#ececee`.
  **Azul** (`#5b9bff`/`#7fb0ff`) é ação e seleção: botão Projetar, aba ativa, prévia Próximo, foco e links.
  **Verde** (`#4cc38a`) é "no telão" e telão conectado. **Âmbar** (`#f2b759`) é atenção. **Vermelho** aparece só em erro de verdade
  (avisos como "Prepare uma leitura primeiro" não são mais vermelhos). O selo "Ao vivo" virou **No telão**. Rótulos em letra normal, sem caixa-alta.
- **Imagem de descanso** fica agora na aba **Kiosque**, junto do carrossel.
- **Menos seções na tela.** A coluna da esquerda virou três abas: **Leitura** (busca, histórico, texto), **Lista**
  (com contador) e **Kiosque**. Setas ← → trocam de aba; a aba aberta é lembrada.
- **Configurações** (botão ⚙ no topo) abre uma gaveta por cima da coluna da esquerda com Aparência, Bíblia offline,
  Outras traduções, Sessão e dados e Como usar. O palco continua visível e funcionando; Esc fecha.
- O **modo operador** saiu: as abas já deixam a tela limpa durante a reunião.

## Novidades da v1.3 — Bíblia offline, histórico e fundo das leituras
- **Bíblia offline.** Cada capítulo buscado fica salvo no navegador (IndexedDB) e volta a funcionar sem internet.
  Na seção *Bíblia offline* dá para baixar antes um livro, o NT, o AT ou a Bíblia inteira (1.189 capítulos), na tradução escolhida.
  Para o computador da igreja sem internet: **Exportar arquivo** em um computador com internet e **Importar arquivo** no outro.
  Sem internet e sem o trecho salvo, o aviso diz isso claramente.
  *Licença:* o texto vem da mesma fonte usada na busca (Midvash). Não embutimos nenhuma Bíblia no arquivo:
  não encontramos uma fonte de texto completo com licença livre verificável acessível daqui. Use traduções de licença livre (NVA, Almeida Livre, BPM, Almeida 1911).
- **Histórico de buscas:** as 8 últimas aparecem como botões abaixo da busca (um clique refaz a busca, na mesma tradução). Só entram buscas que deram certo.
- **Fundo das leituras:** imagem própria para as leituras, independente da imagem de descanso, com controle de **escurecimento** (padrão 55%)
  e aviso abaixo de 45%.
- **Sessão portátil:** “Salvar sessão” agora leva também o fundo das leituras, o escurecimento e o histórico.
  “Encerrar e apagar dados” apaga também fundo, histórico e Bíblia offline.
- Correção: depois de projetar a leitura inteira, editar o texto volta a deixar **Projetar** ativo (na primeira tela alterada).
- Teste automático: 83 verificações.

## Novidades da v1.3 — Modo kiosque
Carrossel de imagens em tela cheia, passando sem parar, separado das leituras (recepção, eventos, TV no saguão).
- **Adicionar várias imagens de uma vez**, reordenar (↑↓), remover (com desfazer) ou remover todas.
  As imagens são reduzidas ao tamanho de tela e guardadas no navegador (IndexedDB, que comporta dezenas de imagens).
- **Tempo único** por imagem (3 a 60 s), **transição suave**, **ordem aleatória** opcional (sem repetir a mesma imagem na virada)
  e opção de **preencher a tela** ou mostrar a imagem inteira.
- **Dois jeitos de rodar:** *Iniciar no telão* (janela do projetor) ou *Tela cheia neste computador*, para uma TV ligada
  direto no computador (sai com **Esc**).
- **À prova de acidentes:** durante o kiosque, setas, Espaço, Enter, B e passador não fazem nada; ninguém projeta uma leitura
  sem querer. F2, F3 e F4 (no painel) encerram o kiosque no telão.
- **A tela não apaga:** o aplicativo pede ao sistema para manter a tela ligada durante o kiosque e enquanto o telão está aberto
  (quando o navegador permite).
- As imagens do kiosque entram no **Salvar sessão** e são apagadas em **Encerrar e apagar dados**.

## Novidades da v1.2.1 (correções da revisão)
- **Uma busca lenta não sobrescreve mais o que você preparou.** Ela é cancelada se você editar o texto, escolher
  outra leitura da lista, limpar ou abrir uma sessão.
- **Editar e projetar logo em seguida envia o texto novo** (a edição pendente é aplicada antes de projetar).
- **Versículos individuais mantêm o número**, mesmo quando a API responde sem lista (`{data:{text}}`).
- **“Próximo” mostra o que vem a seguir**: depois de projetar, já aparece a próxima tela. No fim de uma leitura da
  lista, aparece a próxima leitura. **Avançar** (→/PageDown/passador) percorre a lista inteira, e **Anterior** volta,
  inclusive para a leitura anterior.
- **Botão “Encerrar e apagar dados deste computador”**: apaga a lista, o rascunho, a aparência, a imagem e o cache de buscas
  (só os dados deste aplicativo) e fecha o telão.
- **Tokens do guia de estilo restaurados** (nomes e valores da v1.1). Exceções documentadas no CSS: vermelho para “ao vivo”,
  verde para “conectado” e borda dos campos em `--color-muted` (a borda original tem contraste 1,9:1, abaixo do mínimo de 3:1).
- Teste automático ampliado: 51 verificações, incluindo cada problema da revisão.

## Novidades da v1.2

### Correções críticas
- **A lista não se perde mais por causa da imagem de descanso.** A imagem é reduzida ao tamanho
  do telão (JPEG, ~1920×1080) e fica salva numa chave separada da lista. Se o navegador ficar sem espaço, aparece um aviso
  (antes o erro era engolido em silêncio).
- **Os atalhos funcionam na janela do telão** (antes só funcionavam no painel).
- **Passagens longas são divididas em várias telas** no tamanho escolhido. Antes, um capítulo
  inteiro encolhia para um tamanho ilegível.
- **Passadores de slides funcionam:** → ↓ PageDown Espaço avançam; ← ↑ PageUp voltam; `B` ou `.` liga/desliga a tela preta;
  Enter projeta. F5 é ignorado no telão (alguns passadores enviam F5, que recarregaria a janela).

### Experiência de uso
- **Próximo × Ao vivo:** duas prévias lado a lado. O que foi preparado só vai ao telão ao clicar em **Projetar**. Selos “Não projetado” e “No telão”
  avisam quando o texto foi editado depois de projetado.
- O **palco fica fixo** na tela: Projetar e Anterior/Próximo nunca ficam abaixo da dobra.
- Faixa de **telas numeradas**: clique para preparar e dê duplo clique para projetar.
- Botões de modo (Leitura, Descanso, Tela preta) **mostram qual está ativo**.
- **Lista de leituras:** reordenar (↑↓), editar (preparar → alterar → “Atualizar item”), desfazer a remoção e
  selos “Preparada” e “No telão”.
- **O rascunho é salvo:** recarregar a página não perde a leitura preparada.
- **Reconectar o telão** depois de recarregar o painel mantém o que estava no ar.
- No Chrome e no Edge com dois monitores, **a janela do telão abre sozinha no projetor**.
- A prévia usa **a mesma proporção do telão** (16:9, 4:3…).
- **Mensagens de erro em português**: sem internet, tempo esgotado, referência não encontrada.

### Busca
- Novos formatos: `Sl 23:1,4` (lista), `Jo 3:16-4:2` (entre capítulos), `Jo 3,16` e `Jo 3,16.18` (estilo católico),
  `Fl`/`Fil` para Filipenses, ponto em abreviações (`Sl.`).
- A referência de cada tela é calculada sozinha (`Salmos 119:3-4`).
- **Crédito da tradução editável**, e ele não some mais quando você corrige o texto.
- Marcar ou desmarcar “Mostrar números” passa a valer na hora.

### Visual
- Números dos versículos sobrescritos, em dourado (mudam para a cor do texto se o fundo for claro).
- Tamanho da referência ajustável; tamanho do texto mostrado em %, com botões A− e A+.
- Medidor de contraste entre fundo e texto, com aviso abaixo de 4,5:1.
- Dourado reservado para **Projetar**; bordas dos campos com contraste ≥ 3:1; selo de conexão com cor e `role="status"`.
- Fontes embutidas: sem Google Fonts, sem depender de internet e sem envio do IP a terceiros.
- Transição suave entre telas no telão (desligada se o sistema pede “reduzir movimento”); cursor escondido no telão.

## Observação sobre a API
O formato dos endereços enviados à API Midvash é o mesmo da v1.1 (`/v1/{tradução}/{livro}/{cap}/{ini-fim}`).
Os novos formatos de referência são montados com várias chamadas nesse mesmo formato. O teste automatizado usa
uma API simulada, então **confirme uma busca real antes do primeiro culto**.
