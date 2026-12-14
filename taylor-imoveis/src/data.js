// Conteúdo real extraído de taylorimoveis.com (dezembro/2026).
// Os links "url" levam às páginas de cada imóvel no site atual.

import detalhes from './detalhes.json';

const SITE = 'https://taylorimoveis.com';

export const contato = {
  telefone: '(11) 3079-8888',
  telefoneLink: 'tel:+551130798888',
  whatsapp: '(11) 98868-2099',
  whatsappNumero: '5511988682099',
  email: 'taylor@taylorimoveis.com',
  endereco: 'Av. Antônio Joaquim de Moura Andrade, 552',
  bairro: 'Vila Nova Conceição · São Paulo, SP',
  creci: '52.960-J',
  cnpj: '65.361.585/0001-10',
};

export const sociais = [
  { nome: 'Instagram', icone: 'ti-brand-instagram', url: 'https://www.instagram.com/taylor_imoveis/' },
  { nome: 'Facebook', icone: 'ti-brand-facebook', url: 'https://www.facebook.com/taylor.imoveis' },
  { nome: 'LinkedIn', icone: 'ti-brand-linkedin', url: 'https://www.linkedin.com/company/taylor-im%C3%B3veis' },
  { nome: 'YouTube', icone: 'ti-brand-youtube', url: 'https://www.youtube.com/@taylorimoveis6017/videos' },
  { nome: 'TikTok', icone: 'ti-brand-tiktok', url: 'https://www.tiktok.com/@taylor.imoveis' },
];

export const destaquesSP = [
  {
    img: 'p1', tag: 'Venda', tipo: 'Casa', local: 'Jardim Paulistano', cidade: 'São Paulo',
    preco: 'R$ 5.800.000', area: 281, dorm: 4, suites: 1, vagas: 1,
    url: `${SITE}/casa-com-4-quartos-jardim-paulistano-so-paulo-pop`,
  },
  {
    img: 'p2', tag: 'Venda', tipo: 'Casa', local: 'Alto de Pinheiros', cidade: 'São Paulo',
    preco: 'R$ 4.990.000', area: 352, dorm: 3, suites: 1, vagas: 3,
    url: `${SITE}/casa-com-3-quartos-alto-de-pinheiros-so-paulo-asi`,
  },
  {
    img: 'p3', tag: 'Pronto para morar', tipo: 'Casa', local: 'Alto de Pinheiros', cidade: 'São Paulo',
    preco: 'R$ 3.700.000', area: 391, dorm: 4, suites: 4, vagas: 3,
    url: `${SITE}/casa-com-4-quartos-alto-de-pinheiros-so-paulo-cih`,
  },
  {
    img: 'p4', tag: 'Venda e locação', tipo: 'Casa', local: 'Alto de Pinheiros', cidade: 'São Paulo',
    preco: 'R$ 4.600.000', aluguel: 'R$ 20.000/mês', area: 600, dorm: 4, suites: 4, vagas: 6,
    url: `${SITE}/casa-com-4-quartos-vila-madalena-sao-paulo`,
  },
  {
    img: 'p5', tag: 'Mobiliado', tipo: 'Casa', local: 'Alto de Pinheiros', cidade: 'São Paulo',
    preco: 'R$ 5.300.000', area: 400, dorm: 4, suites: 2, vagas: 4,
    url: `${SITE}/casa-com-4-quartos-alto-de-pinheiros-so-paulo-egy`,
  },
  {
    img: 'p6', tag: 'Venda', tipo: 'Casa', local: 'Jardim Paulista', cidade: 'São Paulo',
    preco: 'R$ 3.600.000', area: 300, dorm: 4, suites: 1, vagas: 3,
    url: `${SITE}/casa-com-2-quartos-jardim-paulista-so-paulo-1qr`,
  },
];

export const praiaCampo = [
  {
    img: 'p7', nome: 'Ponta das Toninhas', tipo: 'Casa', local: 'Toninhas · Ubatuba', categoria: 'Praia',
    preco: 'R$ 3.850.000', area: 550, suites: 5, vagas: 4,
    resumo: 'Vista espetacular para o mar, em um dos melhores condomínios do litoral norte paulista.',
    url: `${SITE}/casa-com-5-quartos-ubatuba`,
  },
  {
    img: 'p12', nome: 'Riviera de São Lourenço', tipo: 'Apartamento', local: 'Bertioga', categoria: 'Praia',
    preco: 'R$ 6.800.000', area: 180, suites: 1, vagas: 2,
    resumo: 'Quadra mar, acabamento em mármore e granito, pronto para ocupar.',
    url: `${SITE}/apartamento-com-3-quartos-riviera-de-sao-lourenco-bertioga`,
  },
  {
    img: 'p14', nome: 'Riviera de São Lourenço', tipo: 'Casa de condomínio', local: 'Bertioga', categoria: 'Praia',
    preco: 'R$ 13.900.000', area: 475, suites: 6, vagas: 4,
    resumo: 'Seis suítes, ambientes integrados e climatizados, pronta para morar.',
    url: `${SITE}/casa-de-condominio-com-6-quartos-riviera-de-sao-lourenco-bertioga`,
  },
  {
    img: 'p9', nome: 'Casa Sapucaia · Boa Vista Village', tipo: 'Casa de condomínio', local: 'Porto Feliz', categoria: 'Campo',
    preco: 'Consulte', area: 1245, suites: 6, vagas: 4,
    resumo: 'Obra autoral assinada por Greg Bousquet, do escritório Triptyque Arquitetos.',
    url: `${SITE}/casa-de-condomnio-com-6-quartos-indaiatuba-porto-feliz`,
  },
  {
    img: 'p10', nome: 'Casa Ipê · Quinta da Baroneza', tipo: 'Casa de condomínio', local: 'Bragança Paulista', categoria: 'Campo',
    preco: 'Consulte', area: 1411, suites: 6, vagas: 4,
    resumo: 'Arquitetura autoral, natureza e exclusividade em perfeita harmonia.',
    url: `${SITE}/casa-de-condomnio-com-6-quartos-condomnio-quinta-da-baroneza-ii-bragana-paulista`,
  },
  {
    img: 'p8', nome: 'Morada dos Lagos', tipo: 'Casa', local: 'Aldeia da Serra · Barueri', categoria: 'Campo',
    preco: 'R$ 15.000.000', area: 650, suites: 5, vagas: 4,
    resumo: 'Luxo, conforto e natureza em 1.640 m² de terreno.',
    url: `${SITE}/casa-com-5-quartos-residencial-morada-dos-lagos-barueri`,
  },
  {
    img: 'p13', nome: 'Alameda dos Gaviões', tipo: 'Casa', local: 'Rio Abaixo · Itupeva', categoria: 'Campo',
    preco: 'Consulte', area: 770, suites: 4, vagas: 5,
    resumo: 'Residência de alto padrão com design impecável e acabamentos de primeira linha.',
    url: `${SITE}/casa-com-5-quartos-itupeva-cox`,
  },
  {
    img: 'p16', nome: 'Quinta da Baroneza', tipo: 'Casa de condomínio', local: 'Bragança Paulista', categoria: 'Campo',
    preco: 'R$ 20.000.000', area: 1560, suites: 6, vagas: null,
    resumo: 'Casa térrea com vista para a mata, em concreto aparente e painéis de madeira.',
    url: `${SITE}/casa-de-condominio-com-6-quartos-condominio-quinta-da-baroneza-ii-braganca-paulista-j2f`,
  },
];

export const internacionais = [
  {
    img: 'int5', tipo: 'Apartamento', pais: 'Portugal', nome: 'Palacete na Av. da Liberdade', local: 'Lisboa',
    preco: '€ 1.790.000', area: 165, dorm: 3, suites: 2,
    url: `${SITE}/portugal/apartamento-venda-lisboa-avenida-liberdade-t1-e-t3-de-luxo`,
  },
  {
    img: 'int2', tipo: 'Casa', pais: 'Portugal', nome: 'Moradia V7', local: 'Verdizela',
    preco: '€ 3.999.000', area: 500, dorm: 7, suites: 5,
    url: `${SITE}/portual`,
  },
  {
    img: 'int3', tipo: 'Casa de condomínio', pais: 'Portugal', nome: 'Moradia com vista para o lago', local: 'Quinta do Peru',
    preco: '€ 3.980.000', area: 520, dorm: 5, suites: 4, vagas: 6,
    url: `${SITE}/portugal/moradia-quinta-do-peru-venda-t5-520m2`,
  },
  {
    img: 'int4', tipo: 'Casa de condomínio', pais: 'Portugal', nome: 'Moradia no campo de golfe', local: 'Herdade da Aroeira',
    preco: '€ 4.900.000', area: 350, dorm: 4, suites: 4,
    url: `${SITE}/portugal/moradia-a-venda-herdade-aroeira-villa-les-parcs-432m2`,
  },
  {
    img: 'int1', tipo: 'Casa de condomínio', pais: 'Portugal', nome: 'Palmares Ocean Living & Golf', local: 'Algarve',
    preco: '€ 600.000', area: 125, dorm: null,
    url: `${SITE}/palmares-ocean-living-e-golf-algarve-portugal`,
  },
  {
    img: 'int6', tipo: 'Apartamento', pais: 'Miami', nome: 'Mercedes-Benz Places', local: 'Brickell',
    preco: 'US$ 1.200.000', area: 150, dorm: 3, suites: 3,
    url: `${SITE}/miami/mercedes-benz-place-miami-starting-at-1200000`,
  },
  {
    img: 'int7', tipo: 'Apartamento', pais: 'Miami', nome: '888 Brickell', local: 'Brickell',
    preco: 'US$ 2.500.000', area: 200, dorm: 3, suites: 3,
    url: `${SITE}/miami/888-brickell-dolce-gabbana-starting-at-2500000`,
  },
  {
    img: 'int8', tipo: 'Apartamento', pais: 'Miami', nome: 'The St. Regis Residences', local: 'South Brickell',
    preco: 'US$ 2.800.000', area: 300, dorm: 3, suites: 3,
    url: `${SITE}/miami/st-regis-miami-the-residences-starting-at-2800000`,
  },
];

export const bairros = [
  { img: 'bairro-1', nome: 'Vila Nova Conceição', slug: 'vila-nova-conceicao' },
  { img: 'bairro-2', nome: 'Jardins', slug: 'jardim-america+jardim-europa+jardim-paulista+jardim-paulistano' },
  { img: 'bairro-3', nome: 'Alto de Pinheiros', slug: 'alto-de-pinheiros' },
  { img: 'bairro-4', nome: 'Jardim Lusitânia', slug: 'jardim-luzitania' },
  { img: 'bairro-5', nome: 'Itaim Bibi', slug: 'itaim-bibi' },
  { img: 'bairro-6', nome: 'Jardim Guedala', slug: 'jardim-guedala' },
  { img: 'bairro-7', nome: 'Cidade Jardim', slug: 'cidade-jardim' },
  { img: 'bairro-8', nome: 'Pinheiros', slug: 'pinheiros' },
  { img: 'bairro-9', nome: 'Vila Madalena', slug: 'vila-madalena' },
  { img: 'bairro-10', nome: 'Alto da Boa Vista', slug: 'chacara-flora+chacara-santo-antonio-zona-sul+granja-julieta+santo-amaro' },
];

export const faq = [
  {
    p: 'Quais bairros de São Paulo a Taylor Imóveis atende?',
    r: 'Atuamos nos bairros mais nobres da cidade, como Jardins, Jardim Europa, Itaim Bibi, Vila Nova Conceição, Alto de Pinheiros e Cidade Jardim, entre outros. Também temos uma seleção de casas na praia e no campo.',
  },
  {
    p: 'Vocês atendem clientes estrangeiros?',
    r: 'Sim. Há mais de 30 anos assessoramos brasileiros e estrangeiros. Nossos consultores são multilíngues e acompanham cada etapa da compra ou da locação.',
  },
  {
    p: 'Posso comprar um imóvel em Portugal ou Miami com a Taylor?',
    r: 'Sim. Além de São Paulo, temos uma seleção de imóveis de alto padrão em Lisboa, no Algarve e em outras regiões de Portugal, e em Miami, nos Estados Unidos.',
  },
  {
    p: 'Quero vender ou alugar meu imóvel. Como funciona?',
    r: 'Cadastre seu imóvel ou fale com um consultor. Avaliamos o imóvel e apresentamos a clientes qualificados, sempre com discrição.',
  },
  {
    p: 'Como a Taylor trata a privacidade dos clientes?',
    r: 'Sigilo absoluto é parte do nosso atendimento. Informações sobre clientes, imóveis e negociações são tratadas com total confidencialidade.',
  },
  {
    p: 'Ainda não sei qual imóvel quero. Vocês podem ajudar?',
    r: 'Sim. Nosso trabalho começa por entender seu projeto de vida ou investimento e, a partir dele, selecionar os imóveis que fazem sentido para você.',
  },
];

/* ── Lista única de imóveis, usada pela busca e pela página de detalhes ── */
const quartosDe = (ficha) => parseInt(ficha?.Quartos, 10) || null;
const cambio = { 'R$': 1, '€': 6.2, 'US$': 5.6 };
const valorNumerico = (preco) => {
  const m = preco.match(/^(R\$|€|US\$) ([\d.]+)/);
  return m ? parseInt(m[2].replace(/\./g, ''), 10) * cambio[m[1]] : null;
};

export const imoveis = [
  ...destaquesSP.map((p) => ({
    ...p,
    regiao: 'sao-paulo',
    regiaoNome: 'São Paulo',
    titulo: `${p.tipo} com ${p.dorm} quartos em ${p.local}`,
    localCompleto: `${p.local}, ${p.cidade}`,
    finalidades: p.aluguel ? ['venda', 'aluguel'] : ['venda'],
  })),
  ...praiaCampo.map((p) => ({
    ...p,
    regiao: 'praia-campo',
    regiaoNome: p.categoria === 'Praia' ? 'Praia' : 'Campo',
    tag: p.categoria,
    titulo: p.nome,
    localCompleto: p.local,
    dorm: quartosDe(detalhes[p.img]?.ficha),
    finalidades: ['venda'],
  })),
  ...internacionais.map((p) => ({
    ...p,
    regiao: 'internacional',
    regiaoNome: p.pais,
    tag: p.pais,
    titulo: p.nome,
    localCompleto: `${p.local}, ${p.pais === 'Miami' ? 'Miami, EUA' : 'Portugal'}`,
    finalidades: ['venda'],
  })),
].map((p) => ({ ...p, id: p.img, valor: valorNumerico(p.preco), ...detalhes[p.img], ref: detalhes[p.img]?.ficha?.Referência || '' }));

/* Bairros e cidades com imóveis, agrupados por região (usados nas buscas) */
export const bairrosPorRegiao = ['sao-paulo', 'praia-campo', 'internacional'].map((id) => ({
  id,
  nome: { 'sao-paulo': 'São Paulo', 'praia-campo': 'Praia & Campo', internacional: 'Portugal e Miami' }[id],
  bairros: [...new Set(imoveis.filter((p) => p.regiao === id).map((p) => p.local))].sort((a, b) => a.localeCompare(b, 'pt-BR')),
}));

/* Busca pelo código de referência (aceita "Ref. 36659", "36659" etc.) */
export const porReferencia = (codigo) => {
  const n = String(codigo).replace(/\D/g, '');
  return n ? imoveis.find((p) => p.ref === n) : undefined;
};

export const regioes = [
  { id: 'sao-paulo', nome: 'São Paulo' },
  { id: 'praia-campo', nome: 'Praia & Campo' },
  { id: 'internacional', nome: 'Portugal e Miami' },
];
