// Gera o arquivo único e portátil: embute as fontes (base64) no HTML-fonte.
// Uso: node projecao-biblica/build.mjs
import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const fonts = [
  ['Atkinson Hyperlegible Next', '200 800', 'atkinson-hyperlegible-next-latin-wght-normal.woff2'],
  ['Lato', 400, 'lato-latin-400-normal.woff2'],
  ['Lato', 700, 'lato-latin-700-normal.woff2'],
  ['Lato', 900, 'lato-latin-900-normal.woff2'],
  ['Cinzel', 400, 'cinzel-latin-400-normal.woff2'],
];
const css = fonts.map(([family, weight, file]) => {
  const b64 = readFileSync(join(root, 'src/fonts', file)).toString('base64');
  return `@font-face{font-family:'${family}';font-style:normal;font-weight:${weight};font-display:swap;src:url(data:font/woff2;base64,${b64}) format('woff2')}`;
}).join('\n');

const src = readFileSync(join(root, 'src/index.html'), 'utf8');
if (!src.includes('/*FONTS*/')) throw new Error('marcador /*FONTS*/ não encontrado');
const out = src.replace('/*FONTS*/', () => css);
mkdirSync(join(root, 'dist'), {recursive: true});
writeFileSync(join(root, 'dist/projecao-biblica-bdj.html'), out);
console.log(`dist/projecao-biblica-bdj.html — ${(out.length / 1024).toFixed(0)} KB`);

// Versão leve para colar/anexar em chats: fontes do Google Fonts (precisa de internet para as fontes).
const light = src.replace('/*FONTS*/', () => "@import url('https://fonts.googleapis.com/css2?family=Cinzel&family=Atkinson+Hyperlegible+Next:wght@400..700&family=Lato:wght@400;700;900&display=swap');");
writeFileSync(join(root, 'dist/projecao-biblica-para-colar.html'), light);
console.log(`dist/projecao-biblica-para-colar.html — ${(light.length / 1024).toFixed(0)} KB`);

// Cópia como index.html, para publicar a pasta dist/ como site (Vercel).
writeFileSync(join(root, 'dist/index.html'), out);
