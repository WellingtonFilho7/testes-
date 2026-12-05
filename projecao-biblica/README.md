# Projeção bíblica — Brasil de Joelhos

Controle de telão para leituras bíblicas. É um **arquivo HTML único**: abra
`dist/projecao-biblica-bdj.html` no Chrome ou no Edge. Não precisa instalar nada.

| Pasta | Conteúdo |
|---|---|
| `dist/projecao-biblica-bdj.html` | **O arquivo para usar** (fontes embutidas, funciona sem internet exceto a busca) |
| `src/index.html` | Código-fonte legível (é ele que se edita) |
| `src/fonts/` | Lato e Cinzel (SIL Open Font License 1.1) |
| `build.mjs` | Gera o `dist/` a partir do `src/`: `node projecao-biblica/build.mjs` |
| `test/smoke.mjs` | Teste de ponta a ponta com a API simulada: `node projecao-biblica/test/smoke.mjs` |
| `legacy/` | A versão 1.1 original, para comparação |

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
