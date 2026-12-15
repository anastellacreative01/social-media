// GET /api/imovel?codigo=146 — descrição completa e todas as fotos de um imóvel.
// Chamado só quando o visitante abre o imóvel; fica 1 hora em cache na CDN.
import { chamar, chaveImoview, fotosDe, limparDescricao, respostaJson } from '../lib/imoview.mjs';

export function extrairDetalhe(r) {
  // a resposta pode vir direta, dentro de "imovel" ou como lista
  const d = r?.imovel || (Array.isArray(r?.lista) ? r.lista[0] : null) || r || {};
  return {
    codigo: Number(d.codigo) || null,
    descricao: limparDescricao(d.descricao || d.descricaoimovel || d.observacao || ''),
    fotos: fotosDe(d),
  };
}

export default async (req) => {
  const codigo = parseInt(new URL(req.url).searchParams.get('codigo'), 10);
  if (!codigo || codigo < 1) return respostaJson({ erro: 'Informe ?codigo=' }, 400);
  const chave = chaveImoview();
  if (!chave) return respostaJson({ erro: 'Integração com o Imoview não configurada (IMOVIEW_CHAVE).' }, 503);
  try {
    const r = await chamar('Imovel/RetornarDetalhesImovelDisponivel', { codigoimovel: codigo, codigo }, chave);
    const det = extrairDetalhe(r);
    if (!det.descricao && !det.fotos.length) return respostaJson({ erro: 'Imóvel não encontrado.' }, 404, 300);
    return respostaJson({ ...det, codigo }, 200, 3600);
  } catch (e) {
    console.error(e);
    return respostaJson({ erro: 'Não foi possível consultar o Imoview agora.' }, 502);
  }
};

export const config = { path: '/api/imovel' };
