// POST /api/lead — cria um lead no Imoview a partir dos formulários do site.
// Corpo (JSON): { origem: "anuncie" | "interesse", nome, telefone, email?, mensagem?, codigoimovel?, finalidade?, site?: "" , t?: ms }
//   "site" é um campo-isca escondido (robôs preenchem; pessoas não) e "t" é o tempo gasto no formulário.
//
// ATENÇÃO: os nomes dos campos de Lead/IncluirLead ainda precisam ser conferidos na documentação
// do Imoview (liberada pela imobiliária em "Detalhes do convênio > Acesso à documentação da API").
// Eles estão todos em montarLeadImoview(), para ajustar num lugar só.
import { chamar, chaveImoview, respostaJson } from '../lib/imoview.mjs';

const soDigitos = (s) => String(s || '').replace(/\D/g, '');
const texto = (s, max) => String(s || '').replace(/\s+/g, ' ').trim().slice(0, max);

export function validar(c) {
  const erros = [];
  const nome = texto(c.nome, 80);
  let tel = soDigitos(c.telefone);
  if (tel.length >= 12 && tel.startsWith('55')) tel = tel.slice(2);
  if (nome.length < 2) erros.push('nome');
  if (tel.length < 10 || tel.length > 11) erros.push('telefone');
  const email = texto(c.email, 120);
  if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) erros.push('email');
  return { erros, nome, telefone: tel, email };
}

export function ehRobo(c) {
  return Boolean(c.site) || (Number(c.t) > 0 && Number(c.t) < 2500);
}

export function montarLeadImoview(c, v, midia) {
  const anuncie = c.origem === 'anuncie';
  const descricao = [
    anuncie ? 'Quer anunciar um imóvel pelo site.' : 'Pediu contato pelo site sobre um imóvel.',
    c.mensagem ? texto(c.mensagem, 1500) : '',
  ].filter(Boolean).join('\n');
  const lead = {
    nome: v.nome,
    telefone: v.telefone,
    email: v.email,
    midia,
    descricao,
  };
  const cod = parseInt(c.codigoimovel, 10);
  if (cod > 0) lead.codigoimovel = cod;
  if (c.finalidade) lead.finalidade = /alug/i.test(c.finalidade) ? 1 : 2;
  return lead;
}

export default async (req) => {
  if (req.method !== 'POST') return respostaJson({ erro: 'Use POST.' }, 405);
  let c;
  try { c = await req.json(); } catch { return respostaJson({ erro: 'JSON inválido.' }, 400); }
  if (!c || typeof c !== 'object') return respostaJson({ erro: 'JSON inválido.' }, 400);

  // robôs recebem "ok" e nada é enviado ao CRM
  if (ehRobo(c)) return respostaJson({ ok: true });

  const v = validar(c);
  if (v.erros.length) return respostaJson({ erro: 'Confira os campos.', campos: v.erros }, 422);

  const chave = chaveImoview();
  if (!chave) return respostaJson({ erro: 'Integração com o Imoview não configurada (IMOVIEW_CHAVE).' }, 503);

  const env = globalThis.Netlify?.env ?? { get: (k) => process.env[k] };
  const midia = env.get('IMOVIEW_MIDIA') || 'Site';
  try {
    await chamar('Lead/IncluirLead', montarLeadImoview(c, v, midia), chave);
    return respostaJson({ ok: true });
  } catch (e) {
    console.error('Falha ao criar lead no Imoview:', e.message);
    return respostaJson({ erro: 'Não foi possível registrar agora.' }, 502);
  }
};

export const config = { path: '/api/lead' };
