// Página de busca de imóveis
import { imoveis, regioes } from './data.js';
import { gsap, ScrollTrigger, $, $$, initLayout, cardImovel, revealOnScroll, pageIntro, reduced, fillContacts } from './layout.js';

const params = new URLSearchParams(location.search);
const estado = {
  fin: params.get('fin') || '',
  regiao: params.get('regiao') || '',
  tipo: params.get('tipo') || '',
  quartos: params.get('quartos') || '',
  ordem: params.get('ordem') || '',
  bairro: params.get('bairro') || '',
};
const slug = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, '-');
const form = $('#filtros');

function filtrar() {
  let lista = imoveis.filter(
    (p) =>
      (!estado.fin || p.finalidades.includes(estado.fin)) &&
      (!estado.regiao || p.regiao === estado.regiao) &&
      (!estado.tipo || slug(p.tipo) === estado.tipo) &&
      (!estado.quartos || (p.dorm || 0) >= +estado.quartos) &&
      (!estado.bairro || slug(p.localCompleto).includes(slug(estado.bairro))),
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
  if (estado.bairro) return `Imóveis ${fin || 'em destaque'} em <em>${estado.bairro}</em>`;
  const reg = { 'sao-paulo': 'em <em>São Paulo</em>', 'praia-campo': 'na <em>praia e no campo</em>', internacional: 'em <em>Portugal e Miami</em>' }[estado.regiao];
  if (reg) return [`Imóveis`, fin, reg].filter(Boolean).join(' ');
  return fin ? `Imóveis de alto padrão <em>${fin}</em>` : 'Imóveis de <em>alto padrão</em>';
}

function vazio() {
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
    $('#chips').innerHTML = estado.bairro
      ? `<span class="chip">Bairro: ${estado.bairro}<button type="button" aria-label="Remover bairro" id="tira-bairro"><i class="ti ti-x"></i></button></span>`
      : '';
    $('#tira-bairro')?.addEventListener('click', () => atualizar({ bairro: '' }));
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
  ['regiao', 'tipo', 'quartos', 'ordem'].forEach((k) => (form[k].value = estado[k]));
}

function atualizar(mudancas) {
  Object.assign(estado, mudancas);
  const q = new URLSearchParams(Object.entries(estado).filter(([, v]) => v));
  history.replaceState(null, '', q.toString() ? `?${q}` : location.pathname);
  sincronizarCampos();
  render();
}

$$('.seg button', form).forEach((b) => b.addEventListener('click', () => atualizar({ fin: b.dataset.fin })));
['regiao', 'tipo', 'quartos', 'ordem'].forEach((k) => form[k].addEventListener('change', () => atualizar({ [k]: form[k].value })));
$('#limpar').addEventListener('click', () => atualizar({ fin: '', regiao: '', tipo: '', quartos: '', ordem: '', bairro: '' }));

const ativo = { venda: 'comprar', aluguel: 'alugar' }[estado.fin] || { 'praia-campo': 'praia', internacional: 'intl' }[estado.regiao] || '';
sincronizarCampos();
$('#titulo-busca').innerHTML = tituloDaBusca();
initLayout({ active: ativo });
render(false);
document.fonts.ready.then(() => {
  pageIntro();
  revealOnScroll();
});
