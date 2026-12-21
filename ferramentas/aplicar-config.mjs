// Atualiza no index.html as partes que o WhatsApp e o Google leem SEM executar JavaScript:
// título da aba, descrição, cor do navegador, pré-visualização (Open Graph) e a foto da abertura.
// Tudo vem de js/config.js. Uso, dentro da pasta do site:  node ferramentas/aplicar-config.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const contexto = { window: {} };
runInNewContext(readFileSync(join(raiz, 'js/config.js'), 'utf8'), contexto);
const C = contexto.window.SITE;

const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const absoluto = caminho => /^https?:/.test(caminho) ? caminho : new URL(caminho, C.seo.url).href;

const meta = [
  `<title>${esc(C.seo.titulo)}</title>`,
  `<meta name="description" content="${esc(C.seo.descricao)}">`,
  `<meta name="theme-color" content="${esc(C.cores.fundo)}">`,
  `<link rel="canonical" href="${esc(C.seo.url)}">`,
  `<meta property="og:type" content="website">`,
  `<meta property="og:locale" content="pt_BR">`,
  `<meta property="og:site_name" content="${esc(C.clinica.nome)}">`,
  `<meta property="og:title" content="${esc(C.seo.titulo)}">`,
  `<meta property="og:description" content="${esc(C.seo.descricao)}">`,
  `<meta property="og:url" content="${esc(C.seo.url)}">`,
  `<meta property="og:image" content="${esc(absoluto(C.seo.imagem))}">`,
  `<meta property="og:image:width" content="1200">`,
  `<meta property="og:image:height" content="630">`,
  `<meta name="twitter:card" content="summary_large_image">`
].join('\n');

const h = C.hero.imagem;
const imgHero = `<img class="hin" src="${esc(h.src)}"${h.srcset ? ` srcset="${esc(h.srcset)}" sizes="(max-width:860px) 100vw, 52vw"` : ''} width="${h.largura}" height="${h.altura}" alt="${esc(h.alt)}" fetchpriority="high">`;

const troca = (texto, nome, novo) => {
  const re = new RegExp(`(<!-- ${nome}:inicio -->)[\\s\\S]*?(<!-- ${nome}:fim -->)`);
  if (!re.test(texto)) throw new Error(`Marcador ${nome} não encontrado no index.html`);
  const quebra = nome === 'meta' ? '\n' : '';   // o bloco do <head> fica em linhas separadas
  return texto.replace(re, (_, a, b) => `${a}${quebra}${novo}${quebra}${b}`);
};

const arquivo = join(raiz, 'index.html');
let html = readFileSync(arquivo, 'utf8');
html = troca(html, 'meta', meta);
html = troca(html, 'hero', imgHero);
writeFileSync(arquivo, html);
console.log('index.html atualizado a partir de js/config.js');
