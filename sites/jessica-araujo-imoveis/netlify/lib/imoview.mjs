// Comunicação com a API do Imoview (CRM da imobiliária).
// A chave fica só no servidor, na variável de ambiente IMOVIEW_CHAVE da Netlify.
// Formato confirmado em 15/12/2026: POST com JSON no corpo e a chave no cabeçalho "chave".

export const API = 'https://api.imoview.com.br';

export function chaveImoview() {
  const env = globalThis.Netlify?.env ?? { get: (k) => process.env[k] };
  return env.get('IMOVIEW_CHAVE') || '';
}

export async function chamar(metodo, parametros, chave, { timeoutMs = 15000 } = {}) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const r = await fetch(`${API}/${metodo}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json', chave },
      body: JSON.stringify(parametros),
      signal: ctrl.signal,
    });
    const texto = await r.text();
    let dados;
    try { dados = JSON.parse(texto); } catch { throw new Error(`Imoview ${metodo}: resposta inválida (${r.status})`); }
    if (!r.ok || dados?.sessaoinvalida) {
      throw new Error(`Imoview ${metodo}: ${dados?.mensagem || dados?.Message || r.status}`);
    }
    return dados;
  } finally {
    clearTimeout(t);
  }
}

// ── Normalização: transforma o imóvel do Imoview no formato usado pelo site (o mesmo de imoveis.js)

const numero = (v) => parseInt(v, 10) || 0;
export const valorEmNumero = (v) => {
  const s = String(v ?? '').replace(/[^\d,]/g, '');
  return s ? parseFloat(s.replace(',', '.')) : 0;
};
const vazioSeZero = (v) => (!v || valorEmNumero(v) === 0 ? null : v);

export function fotosDe(item) {
  const lista = Array.isArray(item?.fotos) ? item.fotos : [];
  const urls = lista
    .map((f) => (typeof f === 'string' ? f : f?.urlg || f?.url || f?.urlp || f?.urlm || ''))
    .filter(Boolean);
  if (!urls.length && item?.urlfotoprincipalp) urls.push(item.urlfotoprincipalp);
  return [...new Set(urls)];
}

export function limparDescricao(texto) {
  if (!texto) return '';
  let t = String(texto)
    .replace(/\r/g, '')
    .replace(/<br\s*\/?>(\n)?/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
  // tira a assinatura antiga ("Jéssica Gregório Imóveis" / "Creci/PB ...")
  const linhas = t.split('\n').map((l) => l.trim()).filter((l) => !/greg[oó]rio|^creci/i.test(l));
  while (linhas.length && !linhas[linhas.length - 1]) linhas.pop();
  return linhas.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}

function dataCadastro(s) {
  const m = String(s || '').match(/^(\d{2})\/(\d{2})\/(\d{4})/);
  return m ? `${m[3]}-${m[2]}-${m[1]}` : '';
}

export function normalizarImovel(i, nivel = '') {
  const preco = valorEmNumero(i.valor) || null;
  const anterior = valorEmNumero(i.valoranterior);
  const fin = String(i.finalidade || '').toLowerCase();
  const out = {
    codigo: numero(i.codigo),
    titulo: String(i.titulo || i.tipo || 'Imóvel').trim(),
    finalidade: fin.startsWith('alug') || fin === '1' ? 'Aluguel' : 'Venda',
    tipo: i.tipo || '',
    bairro: i.bairro || '',
    cidade: i.cidade || '',
    valor: i.valor || 'Sob consulta',
    preco,
    condominio: vazioSeZero(i.valorcondominio),
    quartos: numero(i.numeroquartos),
    suites: numero(i.numerosuites),
    banhos: numero(i.numerobanhos),
    vagas: numero(i.numerovagas),
    area: i.areaprincipal || i.areainterna || '',
    cadastro: dataCadastro(i.datahoracadastro),
    nivel,
    fotos: fotosDe(i),
    descricao: limparDescricao(i.descricao),
  };
  if (preco && anterior > preco) out.valoranterior = i.valoranterior;
  return out;
}

export function respostaJson(corpo, status = 200, cacheSegundos = 0) {
  const headers = { 'Content-Type': 'application/json; charset=utf-8' };
  if (cacheSegundos > 0) {
    headers['Cache-Control'] = 'public, max-age=120';
    // cache na CDN da Netlify; serve a versão anterior enquanto atualiza em segundo plano
    headers['Netlify-CDN-Cache-Control'] = `public, durable, s-maxage=${cacheSegundos}, stale-while-revalidate=86400`;
  } else {
    headers['Cache-Control'] = 'no-store';
  }
  return new Response(JSON.stringify(corpo), { status, headers });
}
