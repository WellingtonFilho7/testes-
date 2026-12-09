# Trilha de Idiomas — Hebraico (YAEL)

Aplicativo web de estudos que organiza o conteúdo numa **trilha estruturada pelos níveis usados na classificação do exame YAEL** (Aleph → Vav), monta um **plano de estudos personalizado** e ajuda a **colocar o atraso em dia**. A estrutura de conteúdo é genérica: outros idiomas e exames entram como "pacotes" (há um pacote de exemplo de espanhol/DELE).

Funciona inteiramente no navegador (sem servidor); o progresso fica salvo no `localStorage`, com exportação/importação de backup.

## Funcionalidades

| Área | O que faz |
|---|---|
| **Configuração inicial** | Escolha do idioma/exame, **teste de nivelamento**, nível-alvo, data da prova, minutos por dia e dias da semana. |
| **Plano de estudos** | Distribui as lições pendentes entre os dias de estudo até a prova, reserva a última semana para **simulados**, avalia se o prazo é viável e informa o tempo diário necessário. |
| **Colocar em dia** | Detecta lições atrasadas e **replaneja a partir de hoje** com um toque. |
| **Trilha** | 6 níveis (א Aleph … ו Vav), 12 unidades, 120 lições. Cada unidade tem vocabulário, gramática, escuta, pronúncia, leitura, escrita, atividades práticas e um checkpoint no estilo da prova. |
| **Flashcards** | Repetição espaçada (SM-2) com 4 botões, limite diário de cartões novos, modo reconhecimento ou produção e atalhos de teclado. |
| **Exercícios** | Múltipla escolha, digitação com **teclado hebraico virtual**, ordenar palavras, ditado, leitura com glossário, escrita guiada com palavras-chave, checklist e texto-modelo, pronúncia com **reconhecimento de voz** (ou gravação + autoavaliação). |
| **Simulados** | Questões nos formatos do YAEL (completar frases, reformulação, leitura), cronometradas, com revisão dos erros e histórico. |
| **Metas e lembretes** | Meta diária de XP/minutos, sequência de dias, notificações do navegador e exportação **.ics** para o calendário (alarmes mesmo com o app fechado). |
| **Progresso** | XP por dia com linha de meta, mapa de constância, acertos por habilidade, avanço por nível, evolução nos simulados e estimativa de prontidão. Todos os gráficos têm visão em tabela. |

> O YAEL é um exame escrito de múltipla escolha aplicado pelo NITE (Israel). As faixas de pontuação e as notas exigidas variam por instituição; confira as informações oficiais. As atividades de escuta, fala e escrita desenvolvem a proficiência real e preparam para os cursos de hebraico.

## Como rodar

```bash
npm install
npm run dev        # desenvolvimento em http://localhost:5173
npm run build      # gera dist/ (site estático, pode ir para qualquer hospedagem)
npm test           # testes (algoritmo SRS, planejador, integridade do conteúdo…)
```

O build usa caminhos relativos e roteamento por hash, então `dist/` funciona em GitHub Pages, Netlify, Vercel ou qualquer servidor estático. Um service worker simples permite uso offline após a primeira visita, e o app pode ser instalado na tela inicial (PWA).

**Áudio e voz:** a síntese e o reconhecimento de voz usam a Web Speech API do navegador. Para ouvir hebraico, o sistema precisa ter uma voz `he-IL` instalada; a avaliação automática de pronúncia funciona no Chrome/Edge (nos demais, use gravar e comparar).

## Adicionar outro idioma ou exame

1. Copie `src/packs/spanish-dele/` para `src/packs/<seu-pacote>/`.
2. Preencha o `LanguagePack` (tipos em `src/core/types.ts`):
   - `language`: código, direção (`rtl`/`ltr`), voz (`speechLang`) e teclado virtual;
   - `exam`: nome, seções, minutos por questão, dicas e aviso;
   - `levels[] → units[]`: `vocab`, `grammar`, `reading`, `listening`, `pronunciation`, `writing`, `practical`, `exam`.
3. Registre o pacote em `src/packs/index.ts`.

Lições, flashcards, plano, treinos, simulados e nivelamento são gerados automaticamente a partir do conteúdo. O teste `integridade do conteúdo` verifica ids duplicados, respostas e opções repetidas.

## Estrutura

```
src/
  core/        tipos, SRS, planejador, geração de exercícios, estado, voz, lembretes, estatísticas
  packs/       conteúdo (hebrew-yael/, spanish-dele/)
  components/  executor de exercícios, gráficos, teclado virtual, UI
  pages/       Hoje, Trilha/Plano, Lição, Flashcards, Treino, Progresso, Metas, Ajustes
```
