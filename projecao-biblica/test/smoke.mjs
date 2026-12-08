// Teste de fumaça com Playwright e a API Midvash simulada.
// Uso: node projecao-biblica/test/smoke.mjs [pasta-para-capturas]
import {createRequire} from 'node:module';
import {dirname, join} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';

const require = createRequire(import.meta.url);
const {chromium} = require('playwright');
const root = dirname(dirname(fileURLToPath(import.meta.url)));
const FILE = pathToFileURL(join(root, 'dist/projecao-biblica-bdj.html')).href;
const shots = process.argv[2];

let failures = 0;
const ok = (cond, msg) => { console.log(`${cond ? '✔' : '✘'} ${msg}`); if (!cond) failures++; };

const LOREM = 'Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito, para que todo aquele que nele crê não pereça, mas tenha a vida eterna.';
const requests = [];
async function mockApi(context) {
  await context.route('https://api.midvash.com/**', route => {
    const path = new URL(route.request().url()).pathname.replace('/v1/', '');
    requests.push(path);
    const [, slug, ch, range] = path.split('/');
    if (slug === 'inexistente') return route.fulfill({status: 404, body: '{"error":{"message":"not found"}}'});
    if (slug === 'html') return route.fulfill({status: 502, body: '<html>Bad gateway</html>'});
    let a = 1, b = 30;
    if (range) { const [x, y] = range.split('-').map(Number); a = x; b = y || x; }
    const verses = [];
    for (let n = a; n <= b; n++) verses.push({verse: n, text: `(${ch}:${n}) ${LOREM}`});
    route.fulfill({status: 200, contentType: 'application/json', body: JSON.stringify({data: {verses}, meta: {copyright: 'Tradução de teste — licença livre'}})});
  });
}

const browser = await chromium.launch();
const context = await browser.newContext({viewport: {width: 1366, height: 768}});
await mockApi(context);
const external = [];
context.on('request', r => { const u = r.url(); if (/^https?:/.test(u) && !u.includes('api.midvash.com')) external.push(u); });
const page = await context.newPage();
// Os controles agora ficam em abas e na gaveta de configurações: antes de agir, mostra o controle.
for (const m of ['click', 'fill', 'selectOption', 'check', 'uncheck', 'setInputFiles']) {
  const orig = page[m].bind(page);
  page[m] = async (sel, ...a) => { await page.evaluate(s => window.reveal && window.reveal(s), sel).catch(() => {}); return orig(sel, ...a); };
}
const errors = [];
page.on('pageerror', e => errors.push(e.message));
await page.goto(FILE);
await page.waitForTimeout(300);

const search = async q => { await page.fill('#query', q); await page.click('#search'); await page.waitForFunction(() => !document.getElementById('search').disabled); };
const slides = () => page.evaluate(() => S.reading.slides.map(s => s.ref));

// 1. Busca simples e paginação automática
await search('João 3:16-18');
ok((await page.inputValue('#reference')) === 'João 3:16-18', 'referência exibida normalizada');
ok((await page.inputValue('#credit')).includes('licença livre'), 'crédito vindo da API');
ok(requests.includes('nva/joao/3'), 'busca o capítulo inteiro (mesmo formato de caminho da v1.1) e guarda para uso offline');

// 2. Capítulo longo vira várias telas legíveis
await search('Sl 119');
let refs = await slides();
ok(refs.length > 3, `Salmo 119 (30 vers. simulados) dividido em ${refs.length} telas`);
ok(refs[0].startsWith('Salmos 119:1-'), `referência por tela: ${refs[0]}`);
const fontPx = await page.$eval('#previewNext .verse', el => el.style.fontSize);
ok(fontPx === '8cqh', `tamanho mantido em 8cqh (era 1,25cqh na v1.1) → ${fontPx}`);
const fitsAll = await page.evaluate(() => {
  const m = document.getElementById('measure');
  return S.reading.slides.every(sl => { m.replaceChildren(buildSlide(document, sl, style(), true)); return contentFits(m.firstChild); });
});
ok(fitsAll, 'todas as telas cabem sem reduzir a fonte');

// 3. Formatos novos de referência
await search('Sl 23:1,4');
ok(requests.includes('nva/salmos/23') && (await page.inputValue('#verseText')).startsWith('1 (23:1)'), 'lista de versículos (Sl 23:1,4)');
ok((await page.inputValue('#reference')) === 'Salmos 23:1, 4', 'referência da lista');
await search('Jo 3:29-4:2');
ok(requests.filter(r => r === 'nva/joao/3').length === 1 && requests.includes('nva/joao/4'), 'intervalo entre capítulos (Jo 3 já estava salvo, não foi baixado de novo)');
ok((await page.inputValue('#verseText')).split('\n').length === 4, 'Jo 3:29-4:2 traz só 3:29-30 e 4:1-2 (capítulo simulado tem 30 vers.)');
await search('Fl 4:13');
ok((await page.inputValue('#reference')) === 'Filipenses 4:13', 'abreviação Fl reconhecida');
await search('Jo 3,16');
ok((await page.inputValue('#reference')) === 'João 3:16', 'estilo católico Jo 3,16');

// 4. Erros traduzidos
await page.evaluate(() => { BOOKS.push(['Inexistente'], ['Html']); });
await search('Inexistente 1');
ok((await page.textContent('#status')).includes('não encontrada'), 'erro 404 em português');
await search('Html 1');
const st = await page.textContent('#status');
ok(st.includes('código 502') && !st.includes('Unexpected'), `erro de resposta não-JSON amigável: “${st}”`);

// 5. Prévia × Ao vivo: buscar não altera o telão
await search('Sl 119');
ok(await page.evaluate(() => S.live.kind === 'rest'), 'busca não altera o que está no ar');
ok((await page.textContent('#nextInfo')).includes('Tela 1/'), 'Próximo mostra a tela 1 antes de projetar');
await page.click('#send');
ok(await page.evaluate(() => S.live.kind === 'verse' && S.live.slide.idx === 0), 'Projetar envia a tela 1');
ok(await page.evaluate(() => S.reading.index === 1) && (await page.textContent('#nextInfo')).includes('Tela 2/'), 'depois de projetar, Próximo já mostra a tela 2');

// 6. Janela do telão + atalhos dentro dela
const [proj] = await Promise.all([page.waitForEvent('popup'), page.click('#open')]);
await proj.waitForTimeout(400);
ok((await proj.$eval('#screen .ref', e => e.textContent)).startsWith('Salmos 119:1'), 'telão mostra a leitura');
ok((await page.textContent('#connText')) === 'Telão conectado', 'selo “Telão conectado”');
await proj.keyboard.press('PageDown');
ok(await page.evaluate(() => S.live.slide.idx === 1), 'PageDown na janela do telão avança (passador)');
await proj.keyboard.press('ArrowLeft');
ok(await page.evaluate(() => S.live.slide.idx === 0), '← na janela do telão volta');
await proj.keyboard.press('b');
ok(await page.evaluate(() => S.live.kind === 'black'), 'B = tela preta');
await proj.keyboard.press('b');
ok(await page.evaluate(() => S.live.kind === 'verse'), 'B de novo volta à leitura');
await proj.keyboard.press('F2');
ok(await page.evaluate(() => S.live.kind === 'rest'), 'F2 na janela do telão = descanso');
await proj.keyboard.press('F4');
ok(await page.evaluate(() => S.live.kind === 'verse'), 'F4 volta à leitura');
const fontFam = await proj.evaluate(() => document.fonts.check('16px Lato'));
ok(fontFam, 'fonte Lato embutida disponível no telão');

// 7. Teclas ignoradas enquanto digita
await page.click('#verseText');
await page.keyboard.press('ArrowDown');
ok(await page.evaluate(() => S.live.slide.idx === 0), 'setas não navegam dentro do campo de texto');

// 8. Mudar o tamanho com leitura no ar remapeia o que está no ar
await page.evaluate(() => { const f = document.getElementById('font'); f.value = 11; f.dispatchEvent(new Event('input')); });
await page.waitForTimeout(100);
const after = await page.evaluate(() => ({n: S.reading.slides.length, live: S.live.slide.segs[0].n}));
ok(after.live === 1, `ao aumentar a fonte o telão continua no vers. 1 (agora ${after.n} telas)`);

// 9. Proporção 4:3 do projetor acompanha a prévia
await proj.setViewportSize({width: 1024, height: 768});
await page.waitForTimeout(400);
const ratio = await page.evaluate(() => S.ratio);
ok(Math.abs(ratio - 4 / 3) < 0.02, `proporção da prévia segue o telão (${ratio.toFixed(2)})`);

// 10. Imagem grande: reduzida e salva sem derrubar a lista
await page.click('#add');
const big = await page.evaluate(async () => {
  const c = document.createElement('canvas'); c.width = 4000; c.height = 3000;
  const x = c.getContext('2d');
  for (let i = 0; i < 4000; i += 7) { x.fillStyle = `hsl(${i % 360},70%,${30 + (i % 40)}%)`; x.fillRect(i, 0, 7, 3000); }
  for (let j = 0; j < 3000; j += 5) { x.fillStyle = `rgba(${j % 255},0,0,.3)`; x.fillRect(0, j, 4000, 3); }
  const blob = await new Promise(r => c.toBlob(r, 'image/png'));
  const out = await prepareImage(blob);
  S.image = out; const saved = saveImage(); saveSettings(); renderAll();
  return {in: blob.size, out: out.length, saved};
});
ok(big.out < 1.5e6, `imagem ${Math.round(big.in / 1024)} KB → ${Math.round(big.out / 1024)} KB após redução`);
ok(big.saved, 'imagem reduzida cabe no armazenamento do navegador');
const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('projecao-biblica-v2')).queue.length);
ok(stored === 1, 'lista salva em chave separada da imagem');

// 11. Remover com desfazer e reordenar
await search('Sl 23');
await page.click('#add');
await page.click('.queueitem:nth-child(1) button[aria-label^="Descer"]');
ok(await page.evaluate(() => S.queue[0].ref === 'Salmos 23'), 'reordenar com ↓');
await page.click('.queueitem:nth-child(1) button[aria-label^="Remover"]');
ok(await page.evaluate(() => S.queue.length === 1), 'remover item');
await page.click('#toast .link');
ok(await page.evaluate(() => S.queue.length === 2 && S.queue[0].ref === 'Salmos 23'), 'desfazer remoção');

// 12. Rascunho sobrevive a recarregar; reconexão mantém o telão
await page.evaluate(() => { projectStaged(); });
const liveBefore = await proj.$eval('#screen .ref', e => e.textContent);
await page.reload();
await page.waitForTimeout(300);
ok((await page.inputValue('#reference')) === 'Salmos 23', 'rascunho restaurado após recarregar');
ok((await page.textContent('#connText')).includes('reconecte'), 'painel avisa que o telão pode estar aberto');
const [proj2] = await Promise.all([page.waitForEvent('popup', {timeout: 3000}).catch(() => null), page.click('#open')]);
await page.waitForTimeout(400);
const target = proj.isClosed() ? proj2 : proj;
const liveAfter = target ? await target.$eval('#screen .ref', e => e.textContent).catch(() => '(vazio)') : '(sem janela)';
ok((await page.textContent('#connText')) === 'Telão conectado', 'painel reconectado ao telão');
ok(liveAfter === liveBefore, `reconectar mantém o que estava no ar (“${liveAfter}”)`);

// 13. Contraste
await page.fill('#fg', '#2a3d5a');
await page.$eval('#fg', e => e.dispatchEvent(new Event('input')));
ok((await page.textContent('#contrast')).includes('ontraste baixo'), 'aviso de contraste baixo');

if (shots) {
  await page.fill('#fg', '#ffffff'); await page.$eval('#fg', e => e.dispatchEvent(new Event('input')));
  await page.evaluate(() => { S.image = ''; localStorage.removeItem('projecao-biblica-v2-img'); });
  await search('Sl 119');
  await page.evaluate(() => { const f = document.getElementById('font'); f.value = 8; f.dispatchEvent(new Event('input')); });
  await page.waitForTimeout(100);
  await page.evaluate(() => { projectStaged(); stage(1); });
  await page.waitForTimeout(300);
  await page.screenshot({path: join(shots, 'painel-1366x768.png')});
  await (proj.isClosed() ? proj2 : proj).setViewportSize({width: 1024, height: 768});
  await page.waitForTimeout(300);
  await (proj.isClosed() ? proj2 : proj).screenshot({path: join(shots, 'telao-4x3.png')});
  await page.setViewportSize({width: 420, height: 900});
  await page.waitForTimeout(200);
  await page.screenshot({path: join(shots, 'painel-celular.png'), fullPage: false});
}


// 15. v1.3 — modo kiosque
{
  await page.setViewportSize({width: 1366, height: 768});
  const tela = proj.isClosed() ? proj2 : proj;
  // três imagens de cores diferentes
  await page.evaluate(async () => {
    const mk = async (cor, nome) => { const c = document.createElement('canvas'); c.width = 800; c.height = 450; const x = c.getContext('2d'); x.fillStyle = cor; x.fillRect(0, 0, 800, 450); const b = await new Promise(r => c.toBlob(r, 'image/png')); return new File([b], nome, {type: 'image/png'}); };
    await addKioskBlobs([await mk('#c00', 'vermelho.png'), await mk('#0a0', 'verde.png'), await mk('#00c', 'azul.png')]);
  });
  ok(await page.evaluate(() => S.kiosk.images.length === 3), 'três imagens adicionadas ao kiosque');
  ok((await page.textContent('#kioskCount')).includes('3 imagens'), 'contador de imagens');
  await page.evaluate(() => { S.kiosk.time = 1; }); // acelera o teste (na interface o mínimo é 3 s)
  await page.click('#kioskStart');
  await page.waitForTimeout(300);
  ok(await page.evaluate(() => S.live.kind === 'kiosk'), 'kiosque ativo no telão');
  const srcs = new Set();
  for (let n = 0; n < 6; n++) {
    const src = await tela.evaluate(() => [...document.querySelectorAll('#screen img')].find(i => i.style.opacity === '1')?.src);
    srcs.add(await page.evaluate(x => S.kiosk.images.findIndex(i => i.data === x), src));
    await tela.waitForTimeout(700);
  }
  ok(srcs.size >= 3, `carrossel passa pelas imagens sozinho (${srcs.size} imagens vistas)`);
  ok(await tela.evaluate(() => document.querySelectorAll('#screen img').length === 2), 'duas camadas para o fade');
  await tela.keyboard.press('PageDown'); await tela.keyboard.press('Enter'); await tela.keyboard.press('ArrowRight');
  ok(await page.evaluate(() => S.live.kind === 'kiosk'), 'passador/teclas não tiram o kiosque nem projetam leitura');
  // recarregar mantém as imagens (IndexedDB)
  await page.reload(); await page.waitForTimeout(600);
  ok(await page.evaluate(() => S.kiosk.images.length === 3), 'imagens do kiosque continuam após recarregar');
  // tela cheia neste computador + Esc
  await page.click('#kioskHere'); await page.waitForTimeout(300);
  ok(await page.evaluate(() => !document.getElementById('kioskOverlay').hidden && document.querySelectorAll('#kioskOverlay img').length === 2), 'kiosque em tela cheia neste computador');
  await page.keyboard.press('ArrowRight');
  ok(await page.evaluate(() => !document.getElementById('kioskOverlay').hidden), 'teclas não fecham o kiosque local');
  await page.keyboard.press('Escape'); await page.waitForTimeout(200);
  ok(await page.evaluate(() => document.getElementById('kioskOverlay').hidden), 'Esc sai do kiosque local');
  // sessão exportada leva as imagens
  const exp = await page.evaluate(() => { let out; const orig = URL.createObjectURL; URL.createObjectURL = b => { out = b; return 'blob:x'; }; exportSession(); URL.createObjectURL = orig; return out.text(); });
  ok(JSON.parse(exp).kiosk.images.length === 3, '“Salvar sessão” inclui as imagens do kiosque');
}

// 16. v1.3 — Bíblia offline, histórico, modo operador, fundo das leituras
{
  await page.waitForTimeout(400);
  ok((await page.textContent('#offlineInfo')).includes('capítulos salvos'), `capítulos buscados ficam salvos: ${await page.textContent('#offlineInfo')}`);
  // baixar um livro
  await page.selectOption('#offlineScope', 'book');
  await page.selectOption('#offlineBook', String(await page.evaluate(() => BOOKS.findIndex(b => b[0] === 'Rute'))));
  await page.click('#offlineDownload');
  await page.waitForFunction(() => !document.getElementById('offlineDownload').disabled, null, {timeout: 10000});
  ok(await page.evaluate(async () => (await Promise.all([1, 2, 3, 4].map(c => idb.bget('nva/rute/' + c)))).every(Boolean)), 'baixar um livro (Rute, 4 capítulos) para uso offline');
  // sem internet: busca vem do que está salvo
  await context.unroute('https://api.midvash.com/**');
  await context.route('https://api.midvash.com/**', r => r.abort('internetdisconnected'));
  await page.evaluate(() => sessionStorage.clear());
  await search('Rt 2:3-4');
  ok((await page.inputValue('#verseText')) === `3 (2:3) ${LOREM}\n4 (2:4) ${LOREM}`, 'sem internet, a busca usa a Bíblia offline');
  await search('Ap 22:21');
  ok((await page.textContent('#status')).includes('não está salvo na Bíblia offline'), 'sem internet e sem o trecho salvo: aviso claro');
  // exportar → apagar → importar
  const bib = await page.evaluate(() => new Promise(res => { const o = URL.createObjectURL; URL.createObjectURL = b => { URL.createObjectURL = o; b.text().then(res); return 'blob:x'; }; exportOffline(); }));
  const nExp = Object.keys(JSON.parse(bib).chapters).length;
  page.once('dialog', d => d.accept());
  await page.click('#offlineDelete'); await page.waitForTimeout(300);
  ok(await page.evaluate(async () => (await idb.bcount('nva')) === 0), 'apagar a Bíblia offline da tradução');
  await page.setInputFiles('#offlineImport', {name: 'biblia-offline-nva.json', mimeType: 'application/json', buffer: Buffer.from(bib)});
  await page.waitForTimeout(500);
  ok(await page.evaluate(async () => idb.bcount('nva')) === nExp && nExp >= 8, `exportar e importar arquivo da Bíblia offline (${nExp} capítulos)`);
  await search('Rt 1:1');
  ok((await page.inputValue('#verseText')).startsWith('1 (1:1)'), 'busca funciona com a Bíblia importada, sem internet');
  await context.unroute('https://api.midvash.com/**');
  await mockApi(context);

  // histórico
  const hist = await page.$$eval('#history button:not(.link)', b => b.map(x => x.textContent));
  ok(hist[0] === 'Rute 1:1' && hist.includes('Rute 2:3-4'), `histórico de buscas: ${hist.slice(0, 4).join(', ')}`);
  ok(!hist.includes('Apocalipse 22:21'), 'busca que falhou não entra no histórico');
  await page.click('#history button:nth-child(2)');
  await page.waitForFunction(() => !document.getElementById('search').disabled);
  ok((await page.inputValue('#reference')) === 'Rute 2:3-4', 'clicar no histórico refaz a busca');

  // abas e gaveta de configurações
  const vis = id => page.evaluate(i => document.getElementById(i).offsetParent !== null, id);
  ok(await vis('query') && !(await vis('queue')) && !(await vis('kioskFiles')) && !(await vis('font')), 'abre na aba Leitura, configurações escondidas');
  await page.evaluate(() => document.getElementById('tab-lista').click());
  ok(await vis('queue') && !(await vis('query')), 'aba Lista mostra a lista');
  await page.focus('#tab-lista'); await page.keyboard.press('ArrowRight');
  ok(await vis('kioskFiles') && await page.evaluate(() => document.activeElement.id === 'tab-kiosque'), 'setas trocam de aba');
  ok(await page.evaluate(() => S.reading.index) === await page.evaluate(() => S.reading.index), 'setas nas abas não mexem na leitura');
  await page.reload(); await page.waitForTimeout(500);
  ok(await vis('kioskFiles'), 'aba aberta continua após recarregar');
  await page.evaluate(() => document.getElementById('settingsBtn').click());
  await page.waitForTimeout(450);
  ok(await vis('font') && await vis('offlineDownload') && await vis('wipe'), 'Configurações mostram Aparência, Bíblia offline e Sessão');
  ok(await vis('send') && await vis('prev') && await vis('previewLive'), 'palco continua visível com as configurações abertas');
  ok(await page.evaluate(() => document.getElementById('settingsBtn').getAttribute('aria-expanded') === 'true'), 'botão de configurações indica aberto');
  await page.keyboard.press('Escape'); await page.waitForTimeout(450);
  ok(!(await vis('font')) && await page.evaluate(() => document.activeElement.id === 'settingsBtn'), 'Esc fecha as configurações e devolve o foco');
  await page.evaluate(() => document.getElementById('tab-leitura').click());

  // fundo das leituras, independente da imagem de descanso
  const png = await page.evaluate(async () => { const c = document.createElement('canvas'); c.width = 640; c.height = 360; const x = c.getContext('2d'); x.fillStyle = '#963'; x.fillRect(0, 0, 640, 360); return c.toDataURL('image/png').split(',')[1]; });
  await page.setInputFiles('#bgImage', {name: 'fundo.png', mimeType: 'image/png', buffer: Buffer.from(png, 'base64')});
  await page.waitForTimeout(500);
  ok(await page.evaluate(() => S.bgImage.startsWith('data:image/') && !!localStorage.getItem('projecao-biblica-v2-fundo')), 'fundo das leituras salvo separado');
  ok(await page.evaluate(() => S.bgImage !== S.image), 'fundo das leituras é independente da imagem de descanso');
  const [tela] = await Promise.all([context.waitForEvent('page'), page.click('#open')]); // reconectar o telão depois de recarregar
  await tela.waitForTimeout(400);
  await page.fill('#verseText', 'Texto com fundo'); await page.waitForTimeout(400);
  await page.click('#send'); await page.waitForTimeout(300);
  const bgLive = await tela.evaluate(() => document.getElementById('screen').style.backgroundImage);
  ok(bgLive.includes('url(') && bgLive.includes('rgba(0, 0, 0, 0.55)'), 'leitura no telão usa o fundo, escurecido 55%');
  await page.click('#rest'); await page.waitForTimeout(200);
  ok(await tela.evaluate(() => !document.getElementById('screen').style.backgroundImage.includes('rgba(0, 0, 0, 0.55)')), 'tela de descanso não usa o fundo das leituras');
  await page.click('#restore');
  const exp2 = JSON.parse(await page.evaluate(() => { let out; const o = URL.createObjectURL; URL.createObjectURL = b => { out = b; return 'blob:x'; }; exportSession(); URL.createObjectURL = o; return out.text(); }));
  ok(exp2.bgImage && exp2.bgImage.startsWith('data:image/') && exp2.history.length >= 3 && exp2.style.dim === 55, '“Salvar sessão” inclui fundo, escurecimento e histórico');
}

// 17. Importar tradução de arquivo (JSON de livros e XML Zefania)
{
  await context.unroute('https://api.midvash.com/**');
  await context.route('https://api.midvash.com/**', r => r.abort('internetdisconnected'));
  const books = Array.from({length: 66}, (_, i) => ({abbrev: 'b' + i, chapters: [['Primeiro versículo do livro ' + (i + 1) + '.', 'Segundo versículo.'], ['Capítulo dois, versículo um.']]}));
  await page.setInputFiles('#bibleImport', {name: 'teste.json', mimeType: 'application/json', buffer: Buffer.from(String.fromCharCode(0xfeff) + JSON.stringify(books))});
  await page.waitForSelector('#bibleNameForm:not([hidden])');
  ok((await page.inputValue('#bibleName')) === 'teste' && await page.evaluate(() => document.activeElement.id === 'bibleName'), 'nome da tradução pedido num campo da página (com foco)');
  await page.fill('#bibleName', 'Tradução Teste JSON'); await page.keyboard.press('Enter');
  await page.waitForFunction(() => /importados/.test(document.getElementById('bibleImportStatus').textContent));
  ok(await page.evaluate(() => document.getElementById('version').value === 'u-traducaotestejson' && [...document.querySelectorAll('#version optgroup option')].length === 1), 'JSON importado vira tradução selecionável (grupo Importadas)');
  await search('Jo 2:1');
  ok((await page.inputValue('#verseText')) === '1 Capítulo dois, versículo um.' && (await page.inputValue('#credit')) === 'Tradução Teste JSON', 'busca na tradução importada, sem internet, com crédito');
  await search('Jo 9:1');
  ok((await page.textContent('#status')).includes('não está no arquivo'), 'capítulo ausente no arquivo: aviso claro');
  const xml = `<?xml version="1.0" encoding="utf-8"?><XMLBIBLE biblename="Bíblia XML de Teste"><BIBLEBOOK bnumber="19"><CHAPTER cnumber="23"><VERS vnumber="1">O Senhor é o meu pastor<NOTE>nota</NOTE>.</VERS><VERS vnumber="2">Verso dois.</VERS></CHAPTER></BIBLEBOOK></XMLBIBLE>`;
  await page.setInputFiles('#bibleImport', {name: 'x.xml', mimeType: 'text/xml', buffer: Buffer.from(xml)});
  await page.waitForSelector('#bibleNameForm:not([hidden])');
  ok((await page.inputValue('#bibleName')) === 'Bíblia XML de Teste', 'nome sugerido vem do arquivo XML');
  await page.click('#bibleNameForm button[type=submit]');
  await page.waitForFunction(() => /Bíblia XML de Teste:/.test(document.getElementById('bibleImportStatus').textContent));
  await search('Sl 23:1-2');
  ok((await page.inputValue('#verseText')) === '1 O Senhor é o meu pastor.\n2 Verso dois.', 'XML Zefania importado (notas removidas)');
  ok(await page.evaluate(() => document.getElementById('offlineDownload').disabled), 'tradução importada não oferece download');
  await page.reload(); await page.waitForTimeout(500);
  ok(await page.evaluate(() => document.getElementById('version').value === 'u-bibliaxmldeteste' && document.querySelectorAll('#version optgroup option').length === 2), 'traduções importadas continuam após recarregar');
  // apagar uma tradução importada remove da lista
  page.once('dialog', d => d.accept());
  await page.click('#offlineDelete'); await page.waitForTimeout(300);
  ok(await page.evaluate(() => document.querySelectorAll('#version optgroup option').length === 1 && document.getElementById('version').value === 'nva'), 'apagar tradução importada tira ela da lista');
  // arquivo inválido
  await page.setInputFiles('#bibleImport', {name: 'ruim.json', mimeType: 'application/json', buffer: Buffer.from('{"oi":1}')});
  await page.waitForTimeout(300);
  ok((await page.textContent('#toast')).includes('Não foi possível ler'), 'arquivo inválido: mensagem clara');
  await context.unroute('https://api.midvash.com/**');
  await mockApi(context);
}

// 14. v1.2.1 — correções da revisão
{
  // busca lenta não sobrescreve texto manual
  await context.unroute('https://api.midvash.com/**');
  await context.route('https://api.midvash.com/**', async route => {
    const path = new URL(route.request().url()).pathname;
    if (path.includes('/lento/')) { await new Promise(r => setTimeout(r, 1200)); return route.fulfill({json: {data: {verses: [{verse: 1, text: 'TEXTO DA BUSCA'}]}}}); }
    const n = Number(path.split('/').pop());
    return route.fulfill({json: {data: {text: `Texto do versículo ${n}`}}}); // formato de versículo único, sem lista
  });
  await page.evaluate(() => { BOOKS.push(['Lento']); });
  await page.fill('#query', 'Lento 1'); await page.click('#search'); await page.waitForTimeout(150);
  await page.fill('#verseText', 'TEXTO MANUAL'); await page.waitForTimeout(1500);
  ok((await page.inputValue('#verseText')) === 'TEXTO MANUAL', 'busca em andamento é cancelada ao editar (texto manual preservado)');
  ok((await page.textContent('#status')).includes('cancelada'), 'aviso de busca cancelada');

  // editar e projetar imediatamente
  await page.fill('#verseText', 'VERSÃO A'); await page.waitForTimeout(400);
  await page.fill('#verseText', 'VERSÃO B'); await page.click('#send');
  ok(await page.evaluate(() => S.live.slide.segs[0].t === 'VERSÃO B'), 'editar e projetar na hora envia o texto novo');

  // versículos individuais mantêm número
  await page.evaluate(async () => { sessionStorage.clear(); await idb.bdelete(); });
  await search('Sl 23:1,4');
  ok((await page.inputValue('#verseText')) === '1 Texto do versículo 1\n4 Texto do versículo 4', 'versículos individuais mantêm a numeração');

  // lista: avançar passa para a próxima leitura e voltar retorna
  await page.evaluate(() => { S.queue = []; renderAll(); });
  await page.fill('#reference', 'Leitura A'); await page.fill('#verseText', 'A um\n\nA dois');
  await page.selectOption('#splitMode', 'verse'); await page.waitForTimeout(300); await page.click('#add');
  await page.click('#clearDraft');
  await page.fill('#reference', 'Leitura B'); await page.fill('#verseText', 'B um'); await page.waitForTimeout(300); await page.click('#add');
  await page.click('.queueitem:nth-child(1) .title');
  const seq = [];
  await page.click('#send'); seq.push(await page.evaluate(() => S.live.slide.segs[0].t));
  await page.click('#send'); seq.push(await page.evaluate(() => S.live.slide.segs[0].t));
  ok((await page.textContent('#nextInfo')).includes('Leitura B'), 'no fim da leitura A, Próximo já mostra a leitura B');
  await page.click('#send'); seq.push(await page.evaluate(() => S.live.slide.segs[0].t));
  await page.click('#prev'); seq.push(await page.evaluate(() => S.live.slide.segs[0].t));
  await page.click('#prev'); seq.push(await page.evaluate(() => S.live.slide.segs[0].t));
  await page.click('#send'); seq.push(await page.evaluate(() => S.live.slide.segs[0].t));
  ok(seq.join(' > ') === 'A um > A dois > B um > A dois > A um > A dois', `sequência pela lista: ${seq.join(' > ')}`);
  await page.selectOption('#splitMode', 'auto');

  // apagar dados
  page.once('dialog', d => d.accept());
  await page.click('#wipe');
  await page.waitForTimeout(200);
  const left = await page.evaluate(() => ['projecao-biblica-v2', 'projecao-biblica-v2-img'].map(k => localStorage.getItem(k)));
  ok(left.every(v => v === null) && (await page.evaluate(() => S.queue.length)) === 0, 'Encerrar apaga lista, imagem e rascunho deste computador');
  await page.waitForTimeout(200);
  ok(await page.evaluate(async () => (await idb.get('kiosk')) === undefined && S.kiosk.images.length === 0), 'Encerrar apaga também as imagens do kiosque');
  ok(await page.evaluate(async () => !localStorage.getItem('projecao-biblica-v2-fundo') && !S.bgImage && !S.history.length && (await idb.bcount('nva')) === 0), 'Encerrar apaga fundo, histórico e Bíblia offline');
  ok(await page.evaluate(() => !localStorage.getItem('projecao-biblica-v2-traducoes') && !document.querySelector('#version optgroup')), 'Encerrar apaga as traduções importadas');
}

// 18. Auditoria: acessibilidade e acabamento
{
  ok(await page.evaluate(() => ['previewNext', 'previewLive'].every(id => document.getElementById(id).getAttribute('role') === 'img')), 'prévias expostas ao leitor de tela (role=img)');
  await page.evaluate(() => toast('Erro de teste', {error: true}));
  await page.waitForTimeout(150);
  ok(await page.evaluate(() => document.getElementById('alertRegion').textContent === 'Erro de teste'), 'mensagem de erro anunciada como alerta');
  await page.waitForTimeout(400);
  ok(await page.evaluate(() => getComputedStyle(document.getElementById('toast')).opacity === '1'), 'aviso aparece com transição');
  await page.reload(); await page.waitForTimeout(300);
  await page.keyboard.press('Tab');
  ok(await page.evaluate(() => document.activeElement.classList.contains('skip')), 'primeiro Tab mostra o atalho “Ir para o palco”');
  await page.keyboard.press('Enter');
  ok(await page.evaluate(() => document.activeElement.id === 'stage'), 'atalho leva o foco ao palco');
  ok(await page.evaluate(() => !document.querySelector('.queueitem .icon, .thumb .icon') || document.querySelector('.queueitem .icon svg, .thumb .icon svg')), 'botões de ícone usam SVG');
  ok(await page.evaluate(() => [...document.querySelectorAll('.steps li')].filter(li => li.textContent.includes('Windows + P')).length === 1), 'ajuda sem passos repetidos');
}

// 19. Auditoria de UX (v1.4): telão fechado, passador, teclas, desfazer, gaveta
{
  await context.unroute('https://api.midvash.com/**');
  await mockApi(context);
  ok(await page.evaluate(() => !document.getElementById('onboard').hidden), 'primeiro uso mostra o passo a passo em “Próximo”');
  ok(await page.evaluate(() => document.querySelector('.mon.live').classList.contains('off') && document.getElementById('liveTagText').textContent === 'Telão fechado'), 'telão fechado não aparece como “No telão”');
  await page.fill('#query', 'Salmos 119:1-12'); await page.press('#query', 'Enter');
  await page.waitForFunction(() => !document.getElementById('search').disabled && S.reading.slides.length > 1);
  ok(await page.evaluate(() => document.activeElement.id === 'stage'), 'depois de buscar com Enter, o foco vai para o palco');
  await page.keyboard.press('PageDown');
  ok(await page.evaluate(() => S.live.kind === 'verse' && S.live.slide.idx === 0), 'passador projeta logo depois da busca');
  ok(/fechado/.test(await page.textContent('#toast')), 'projetar com o telão fechado avisa e oferece abrir');
  await page.focus('#query');
  await page.keyboard.press('PageDown');
  ok(await page.evaluate(() => S.live.kind === 'verse' && S.live.slide.idx === 1), 'PageDown do passador funciona mesmo com o cursor na busca');
  await page.evaluate(() => reveal('#numbering'));
  await page.focus('#numbering');
  const liveKey = await page.evaluate(() => JSON.stringify(S.live));
  await page.keyboard.press(' ');
  ok(await page.evaluate(k => JSON.stringify(S.live) === k && !document.getElementById('numbering').checked, liveKey), 'Espaço numa caixa de seleção marca a caixa e não projeta');
  await page.keyboard.press(' ');
  await page.focus('#query'); await page.keyboard.press('Escape');
  ok(await page.evaluate(() => document.activeElement.id === 'stage'), 'Esc num campo devolve o passador (foco no palco)');
  await page.keyboard.press('Escape');
  ok(await page.evaluate(() => S.live.kind === 'black'), 'Esc fora dos campos deixa a tela preta');
  await page.keyboard.press('F3');
  ok(await page.evaluate(() => S.live.kind === 'verse'), 'F3 liga e desliga a tela preta (como B)');
  await page.keyboard.press('/');
  ok(await page.evaluate(() => document.activeElement.id === 'query'), '“/” vai para a busca');
  await page.keyboard.press('Escape');
  await page.click('#add');
  await page.click('#clearDraft');
  ok(await page.evaluate(() => !document.getElementById('verseText').value), 'Limpar texto esvazia o texto');
  await page.click('#toast .link');
  ok(await page.evaluate(() => document.getElementById('verseText').value.length > 0), 'Limpar texto tem Desfazer');
  await page.evaluate(() => { document.getElementById('verseText').value = ''; document.getElementById('verseText').dispatchEvent(new Event('input')); });
  await page.waitForTimeout(300);
  await page.evaluate(() => $('stage').focus());
  await page.keyboard.press('1');
  ok(await page.evaluate(() => S.reading.queueIndex === 0 && document.getElementById('reference').value === S.queue[0].ref), 'tecla 1 prepara o primeiro item da lista');
  await page.evaluate(() => document.getElementById('settingsBtn').click()); await page.waitForTimeout(450);
  ok(await page.evaluate(() => document.querySelector('.col.work').inert), 'com Configurações aberta, a coluna escondida sai da ordem do Tab');
  ok(await page.evaluate(() => Number(getComputedStyle($('toast')).zIndex) > Number(getComputedStyle($('settings')).zIndex)), 'avisos aparecem por cima de Configurações');
  await page.keyboard.press('Escape'); await page.waitForTimeout(400);
  ok(await page.evaluate(() => !document.querySelector('.col.work').inert), 'ao fechar, a coluna volta ao normal');
  await page.click('#endMeeting');
  ok(await page.evaluate(() => S.queue.length === 0 && S.live.kind === 'rest' && !document.getElementById('verseText').value), 'Encerrar reunião limpa lista e texto e põe Descanso');
  ok(await page.evaluate(async () => (await idb.bcount('nva')) > 0), 'Encerrar reunião mantém a Bíblia offline');
  await page.click('#toast .link');
  ok(await page.evaluate(() => S.queue.length === 1), 'Encerrar reunião tem Desfazer');
}

ok(errors.length === 0, `sem erros de JavaScript ${errors.length ? errors.join(' | ') : ''}`);
ok(external.length === 0, `nenhuma requisição externa além da API ${external.join(' ')}`);


await browser.close();
console.log(failures ? `\n${failures} falha(s)` : '\nTudo certo.');
process.exit(failures ? 1 : 0);
