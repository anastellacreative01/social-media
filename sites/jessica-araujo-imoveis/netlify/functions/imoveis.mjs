// GET /api/imoveis — lista todos os imóveis disponíveis no Imoview, já no formato do site.
// Fica em cache na CDN por 30 minutos: o Imoview é consultado no máximo 2 vezes por hora.
import { chamar, chaveImoview, normalizarImovel, respostaJson } from '../lib/imoview.mjs';

const POR_PAGINA = 20;
const MAX_PAGINAS = 50;
const FINALIDADES = [2, 1]; // 2 = venda, 1 = aluguel (padrão do Imoview)

async function listar(chave, filtros) {
  const itens = [];
  let total = Infinity;
  for (let pagina = 1; pagina <= MAX_PAGINAS && itens.length < total; pagina++) {
    const r = await chamar('Imovel/RetornarImoveisDisponiveis',
      { ...filtros, numeropagina: pagina, numeroregistros: POR_PAGINA }, chave);
    total = Number(r?.quantidade) || 0;
    const lista = Array.isArray(r?.lista) ? r.lista : [];
    if (!lista.length) break;
    itens.push(...lista);
  }
  return itens;
}

export async function carregarImoveis(chave) {
  const porFinalidade = await Promise.all(FINALIDADES.map((f) => listar(chave, { finalidade: f })));
  // destaques: 3 = super destaque, 2 = destaque (mesmos filtros usados pelo site antigo)
  const [superDest, dest] = await Promise.all([3, 2].map((d) =>
    Promise.all(FINALIDADES.map((f) => listar(chave, { finalidade: f, destaque: d }))).then((x) => x.flat())));
  const nivel = new Map();
  dest.forEach((i) => nivel.set(Number(i.codigo), 'destaque'));
  superDest.forEach((i) => nivel.set(Number(i.codigo), 'super'));

  const vistos = new Set();
  const imoveis = [];
  porFinalidade.flat().forEach((i) => {
    const im = normalizarImovel(i, nivel.get(Number(i.codigo)) || '');
    const k = `${im.codigo}-${im.finalidade}`;
    if (!im.codigo || vistos.has(k)) return;
    vistos.add(k);
    imoveis.push(im);
  });
  const ordem = { super: 0, destaque: 1, '': 2 };
  imoveis.sort((a, b) => ordem[a.nivel] - ordem[b.nivel] || b.cadastro.localeCompare(a.cadastro));
  return imoveis;
}

export default async () => {
  const chave = chaveImoview();
  if (!chave) return respostaJson({ erro: 'Integração com o Imoview não configurada (IMOVIEW_CHAVE).' }, 503);
  try {
    const imoveis = await carregarImoveis(chave);
    return respostaJson({ atualizado: new Date().toISOString(), total: imoveis.length, imoveis }, 200, 1800);
  } catch (e) {
    console.error(e);
    return respostaJson({ erro: 'Não foi possível consultar o Imoview agora.' }, 502);
  }
};

export const config = { path: '/api/imoveis' };
