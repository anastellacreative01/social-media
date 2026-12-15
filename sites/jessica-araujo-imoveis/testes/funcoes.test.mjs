// Testes das funções da Netlify com o Imoview simulado.  Rodar:  node --test testes/
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const exemplo = JSON.parse(readFileSync(new URL('./lista-exemplo.json', import.meta.url)));
let chamadas = [];
let respostaPara = () => ({ status: 200, body: {} });

globalThis.fetch = async (url, op) => {
  const corpo = JSON.parse(op.body);
  chamadas.push({ url, corpo, chave: op.headers.chave });
  const { status, body } = respostaPara(url, corpo);
  return new Response(JSON.stringify(body), { status });
};

const { default: imoveis } = await import('../netlify/functions/imoveis.mjs');
const { default: imovel } = await import('../netlify/functions/imovel.mjs');
const { default: lead, validar } = await import('../netlify/functions/lead.mjs');

beforeEach(() => { chamadas = []; process.env.IMOVIEW_CHAVE = 'chave-teste'; delete process.env.IMOVIEW_MIDIA; });

test('imoveis: sem chave responde 503 e não chama o Imoview', async () => {
  delete process.env.IMOVIEW_CHAVE;
  const r = await imoveis(new Request('http://x/api/imoveis'));
  assert.equal(r.status, 503);
  assert.equal(chamadas.length, 0);
});

test('imoveis: lista, marca destaques, normaliza e envia a chave no cabeçalho', async () => {
  respostaPara = (url, c) => {
    if (c.finalidade === 1) return { status: 200, body: { quantidade: 0, lista: [] } };
    if (c.destaque === 3) return { status: 200, body: { quantidade: 1, lista: exemplo.lista.filter(i => i.codigo === 146) } };
    if (c.destaque === 2) return { status: 200, body: { quantidade: 1, lista: exemplo.lista.filter(i => i.codigo === 190) } };
    return { status: 200, body: c.numeropagina === 1 ? exemplo : { quantidade: 3, lista: [] } };
  };
  const r = await imoveis(new Request('http://x/api/imoveis'));
  assert.equal(r.status, 200);
  assert.match(r.headers.get('Netlify-CDN-Cache-Control'), /s-maxage=1800/);
  const d = await r.json();
  assert.equal(d.total, 3);
  assert.ok(chamadas.every(c => c.chave === 'chave-teste'));
  assert.ok(chamadas.every(c => c.url === 'https://api.imoview.com.br/Imovel/RetornarImoveisDisponiveis'));
  const [primeiro, segundo, terceiro] = d.imoveis;
  assert.equal(primeiro.codigo, 146); assert.equal(primeiro.nivel, 'super');
  assert.equal(segundo.codigo, 190); assert.equal(segundo.nivel, 'destaque');
  assert.equal(terceiro.codigo, 215); assert.equal(terceiro.nivel, '');
  assert.equal(primeiro.preco, 970000);
  assert.equal(primeiro.condominio, 'R$ 590,00');
  assert.equal(primeiro.quartos, 3);
  assert.equal(primeiro.cadastro, '2026-08-01');
  assert.ok(primeiro.fotos.length >= 1 && primeiro.fotos[0].startsWith('https://cdn.imoview.com.br/'));
  assert.equal(terceiro.valoranterior, 'R$ 570.000,00');
  assert.equal(primeiro.valoranterior, undefined);
});

test('imoveis: erro do Imoview vira 502 sem cache', async () => {
  respostaPara = () => ({ status: 401, body: { sessaoinvalida: true, mensagem: 'Chave inválida' } });
  const r = await imoveis(new Request('http://x/api/imoveis'));
  assert.equal(r.status, 502);
  assert.equal(r.headers.get('Cache-Control'), 'no-store');
});

test('imovel: descrição limpa (sem HTML nem assinatura antiga) e fotos', async () => {
  respostaPara = () => ({ status: 200, body: { imovel: {
    codigo: 146,
    descricao: 'Cobertura no Bessa.<br />\n<br />\n**Valores**<br />\n• R$ 970.000<br />\nJéssica Gregório Imóveis<br />\nCreci/PB 19313',
    fotos: [{ urlg: 'https://cdn.imoview.com.br/a.jpg' }, { urlp: 'https://cdn.imoview.com.br/b.jpg' }],
  } } });
  const r = await imovel(new Request('http://x/api/imovel?codigo=146'));
  assert.equal(r.status, 200);
  const d = await r.json();
  assert.equal(d.descricao, 'Cobertura no Bessa.\n\n**Valores**\n• R$ 970.000');
  assert.deepEqual(d.fotos, ['https://cdn.imoview.com.br/a.jpg', 'https://cdn.imoview.com.br/b.jpg']);
  assert.equal(chamadas[0].url, 'https://api.imoview.com.br/Imovel/RetornarDetalhesImovelDisponivel');
});

test('imovel: código inválido responde 400', async () => {
  const r = await imovel(new Request('http://x/api/imovel?codigo=abc'));
  assert.equal(r.status, 400);
});

test('lead: valida nome e telefone', () => {
  assert.deepEqual(validar({ nome: 'A', telefone: '123' }).erros, ['nome', 'telefone']);
  const v = validar({ nome: ' Maria  Silva ', telefone: '+55 (83) 98901-2148' });
  assert.deepEqual(v.erros, []);
  assert.equal(v.telefone, '83989012148');
  assert.equal(v.nome, 'Maria Silva');
});

test('lead: robô (campo-isca ou envio rápido demais) não chega ao CRM', async () => {
  for (const c of [{ nome: 'Bot', telefone: '83989012148', site: 'http://spam' }, { nome: 'Bot', telefone: '83989012148', t: 300 }]) {
    const r = await lead(new Request('http://x/api/lead', { method: 'POST', body: JSON.stringify(c) }));
    assert.equal(r.status, 200);
  }
  assert.equal(chamadas.length, 0);
});

test('lead: envia ao Imoview com mídia, imóvel e finalidade', async () => {
  respostaPara = () => ({ status: 200, body: { sucesso: true } });
  process.env.IMOVIEW_MIDIA = 'Site novo';
  const r = await lead(new Request('http://x/api/lead', { method: 'POST', body: JSON.stringify({
    origem: 'interesse', nome: 'Maria', telefone: '(83) 98901-2148', codigoimovel: 146, finalidade: 'Venda', mensagem: 'Cód. 146', t: 9000 }) }));
  assert.equal(r.status, 200);
  assert.equal(chamadas[0].url, 'https://api.imoview.com.br/Lead/IncluirLead');
  const c = chamadas[0].corpo;
  assert.equal(c.nome, 'Maria'); assert.equal(c.telefone, '83989012148'); assert.equal(c.midia, 'Site novo');
  assert.equal(c.codigoimovel, 146); assert.equal(c.finalidade, 2);
  assert.match(c.descricao, /Cód\. 146/);
});

test('lead: dados inválidos 422; GET 405; CRM fora 502', async () => {
  let r = await lead(new Request('http://x/api/lead', { method: 'POST', body: JSON.stringify({ nome: '', telefone: '' }) }));
  assert.equal(r.status, 422);
  r = await lead(new Request('http://x/api/lead'));
  assert.equal(r.status, 405);
  respostaPara = () => ({ status: 500, body: { mensagem: 'erro' } });
  r = await lead(new Request('http://x/api/lead', { method: 'POST', body: JSON.stringify({ nome: 'Ana', telefone: '83989012148' }) }));
  assert.equal(r.status, 502);
});
