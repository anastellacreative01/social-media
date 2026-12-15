// Roda na publicação da Netlify (comando de build).
// Troca o endereço usado em links canônicos, prévias de redes sociais, sitemap e robots
// pelo domínio principal configurado na Netlify (variável URL), ou por SITE_URL, se definida.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const ANTIGO = 'https://www.jessicaaraujoimoveis.com.br';
const novo = (process.env.SITE_URL || process.env.URL || '').replace(/\/+$/, '');

if (!novo || novo === ANTIGO) {
  console.log(`[domínio] mantido: ${ANTIGO}`);
  process.exit(0);
}
let total = 0;
for (const arq of ['index.html', 'politica-privacidade.html', 'sitemap.xml', 'robots.txt', '404.html']) {
  const caminho = join(RAIZ, arq);
  if (!existsSync(caminho)) continue;
  const antes = readFileSync(caminho, 'utf8');
  const depois = antes.split(ANTIGO).join(novo);
  const n = antes.split(ANTIGO).length - 1;
  if (n) { writeFileSync(caminho, depois); total += n; }
}
console.log(`[domínio] ${ANTIGO} → ${novo} (${total} ocorrências)`);
