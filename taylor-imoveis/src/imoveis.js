// Página de busca de imóveis
import { imoveis, regioes, porReferencia, bairros } from './data.js';
import { gsap, ScrollTrigger, $, $$, initLayout, cardImovel, revealOnScroll, pageIntro, reduced, fillContacts, preencherBairros, waLink } from './layout.js';

const params = new URLSearchParams(location.search);
const estado = {
  fin: params.get('fin') || '',
  regiao: params.get('regiao') || '',
  tipo: params.get('tipo') || '',
  quartos: params.get('quartos') || '',
  ordem: params.get('ordem') || '',
  bairro: params.get('bairro') || '',
  ref: (params.get('ref') || '').replace(/\D/g, ''),
};

// Código de referência de um imóvel da seleção: vai direto para a página dele
const achado = estado.ref && porReferencia(estado.ref);
if (achado) location.replace(`imovel.html?id=${achado.id}`);
const slug = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, '-');
const form = $('#filtros');

// "Jardins" e "Alto da Boa Vista" agrupam vários bairros (ver bairros em data.js)
function noBairro(p, nome) {
  const grupo = bairros.find((b) => b.nome === nome);
  const alvos = grupo ? grupo.slug.split('+') : [slug(nome)];
  const local = slug(p.localCompleto);
  return alvos.some((a) => local.includes(a));
}

function filtrar() {
  if (estado.ref) return imoveis.filter((p) => p.ref === estado.ref);
  let lista = imoveis.filter(
    (p) =>
      (!estado.fin || p.finalidades.includes(estado.fin)) &&
      (!estado.regiao || p.regiao === estado.regiao) &&
      (!estado.tipo || slug(p.tipo) === estado.tipo) &&
      (!estado.quartos || (p.dorm || 0) >= +estado.quartos) &&
      (!estado.bairro || noBairro(p, estado.bairro)),
  );
  // Imóveis "Consulte" ficam sempre no fim
  const comValor = (dir) => (a, b) => {
    if (a.valor == null) return 1;
    if (b.valor == null) return -1;
    return (a.valor - b.valor) * dir;
  };
  if (estado.ordem === 'menor') lista = [...lista].sort(comValor(1));
  if (estado.ordem === 'maior') lista = [...lista].sort(comValor(-1));
  if (estado.ordem === 'area') lista = [...lista].sort((a, b) => (b.area || 0) - (a.area || 0));
  return lista;
}

function tituloDaBusca() {
  const fin = { venda: 'à venda', aluguel: 'para alugar' }[estado.fin] || '';
  if (estado.ref) return `Referência <em>${estado.ref}</em>`;
  if (estado.bairro) return `Imóveis ${fin || 'em destaque'} em <em>${estado.bairro}</em>`;
  const reg = { 'sao-paulo': 'em <em>São Paulo</em>', 'praia-campo': 'na <em>praia e no campo</em>', internacional: 'em <em>Portugal e Miami</em>' }[estado.regiao];
  if (reg) return [`Imóveis`, fin, reg].filter(Boolean).join(' ');
  return fin ? `Imóveis de alto padrão <em>${fin}</em>` : 'Imóveis de <em>alto padrão</em>';
}

function vazio() {
  if (estado.ref) {
    return `
    <div class="empty">
      <i class="ti ti-hash"></i>
      <h3>A referência ${estado.ref} não está nesta seleção</h3>
      <p>O imóvel pode fazer parte do acervo completo da Taylor. Um consultor localiza para você em instantes.</p>
      <div class="empty__actions">
        <a href="${waLink(`Olá! Gostaria de informações sobre o imóvel de referência ${estado.ref}.`)}" target="_blank" rel="noopener" class="btn btn--green"><i class="ti ti-brand-whatsapp"></i>Perguntar ao consultor</a>
        <button type="button" class="btn btn--ghost" data-limpar>Ver todos os imóveis</button>
      </div>
    </div>`;
  }
  const fin = estado.fin === 'aluguel' ? 'aluguel' : 'venda';
  const busca = estado.bairro ? `/sao-paulo/bairro-${slug(estado.bairro)}` : '';
  return `
    <div class="empty">
      <i class="ti ti-home-search"></i>
      <h3>Nenhum imóvel em destaque com esses filtros</h3>
      <p>Esta é uma seleção dos nossos destaques. Fale com um consultor ou veja o acervo completo da Taylor.</p>
      <div class="empty__actions">
        <a data-wa href="#" target="_blank" rel="noopener" class="btn btn--green"><i class="ti ti-brand-whatsapp"></i>Falar com um consultor</a>
        <a href="https://taylorimoveis.com/imoveis/${fin}${busca}/" class="btn btn--ghost">Ver acervo completo</a>
      </div>
    </div>`;
}

function render(animar = true) {
  const lista = filtrar();
  const grid = $('#resultados');
  const desenhar = () => {
    grid.innerHTML = lista.length ? lista.map((p) => cardImovel(p)).join('') : vazio();
    fillContacts(grid);
    $('#contagem').textContent = lista.length === 1 ? '1 imóvel encontrado' : `${lista.length} imóveis encontrados`;
    const reg = regioes.find((r) => r.id === estado.regiao);
    $('#contagem-sub').textContent = reg ? `Região: ${reg.nome}` : 'Todas as regiões';
    $('#chips').innerHTML = estado.ref
      ? `<span class="chip">Ref. ${estado.ref}<button type="button" aria-label="Remover referência" id="tira-ref"><i class="ti ti-x"></i></button></span>`
      : '';
    $('#tira-ref')?.addEventListener('click', () => atualizar({ ref: '' }));
    $('[data-limpar]', grid)?.addEventListener('click', limpar);
    if (!reduced) gsap.from(grid.children, { autoAlpha: 0, y: 50, duration: 0.9, stagger: 0.07, ease: 'power3.out', clearProps: 'opacity,visibility,transform' });
    ScrollTrigger.refresh();
  };
  if (animar && grid.children.length && !reduced) {
    gsap.to(grid.children, { autoAlpha: 0, y: 20, duration: 0.25, stagger: 0.02, ease: 'power2.in', onComplete: desenhar });
  } else desenhar();
  $('#titulo-busca').innerHTML = tituloDaBusca();
  document.title = `${$('#titulo-busca').textContent} · Taylor Imóveis`;
}

function sincronizarCampos() {
  $$('.seg button', form).forEach((b) => b.classList.toggle('is-active', b.dataset.fin === estado.fin));
  preencherBairros(form.bairro, estado.regiao, estado.bairro);
  // bairro vindo de um card (ex.: "Jardins") que não está na lista: mostra como opção
  if (estado.bairro && form.bairro.value !== estado.bairro) {
    form.bairro.insertAdjacentHTML('beforeend', `<option value="${estado.bairro}">${estado.bairro}</option>`);
  }
  ['regiao', 'tipo', 'quartos', 'ordem', 'bairro', 'ref'].forEach((k) => (form[k].value = estado[k]));
}

function atualizar(mudancas) {
  Object.assign(estado, mudancas);
  const q = new URLSearchParams(Object.entries(estado).filter(([, v]) => v));
  history.replaceState(null, '', q.toString() ? `?${q}` : location.pathname);
  sincronizarCampos();
  render();
}

function limpar() {
  atualizar({ fin: '', regiao: '', tipo: '', quartos: '', ordem: '', bairro: '', ref: '' });
}

$$('.seg button', form).forEach((b) => b.addEventListener('click', () => atualizar({ fin: b.dataset.fin, ref: '' })));
['tipo', 'quartos', 'ordem', 'bairro'].forEach((k) => form[k].addEventListener('change', () => atualizar({ [k]: form[k].value, ref: '' })));
form.regiao.addEventListener('change', () => {
  const regiao = form.regiao.value;
  preencherBairros(form.bairro, regiao, estado.bairro);
  atualizar({ regiao, bairro: form.bairro.value, ref: '' });
});
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const codigo = form.ref.value.replace(/\D/g, '');
  if (!codigo) return form.ref.focus();
  const p = porReferencia(codigo);
  if (p) location.href = `imovel.html?id=${p.id}`;
  else atualizar({ ref: codigo });
});
$('#limpar').addEventListener('click', limpar);

const ativo = { venda: 'comprar', aluguel: 'alugar' }[estado.fin] || { 'praia-campo': 'praia', internacional: 'intl' }[estado.regiao] || '';
sincronizarCampos();
$('#titulo-busca').innerHTML = tituloDaBusca();
initLayout({ active: ativo });
render(false);
document.fonts.ready.then(() => {
  pageIntro();
  revealOnScroll();
});
