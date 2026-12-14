// Página de detalhes do imóvel
import Swiper from 'swiper';
import { Navigation, Keyboard } from 'swiper/modules';
import { imoveis, contato } from './data.js';
import { gsap, $, $$, img, galImg, waLink, initLayout, cardImovel, revealOnScroll, reduced, fillContacts } from './layout.js';

const id = new URLSearchParams(location.search).get('id');
const p = imoveis.find((x) => x.id === id) || imoveis[0];
const fotos = [img(p.img), ...(p.galeria || []).map(galImg)].filter(Boolean);

const iconeFeat = {
  Piscina: 'ti-swimming', 'Piscina Aquecida': 'ti-swimming', Academia: 'ti-barbell', Lareira: 'ti-flame', Churrasqueira: 'ti-grill',
  'Varanda Gourmet': 'ti-tools-kitchen-2', Adega: 'ti-glass-full', Sauna: 'ti-temperature', Escritório: 'ti-briefcase',
  'Ar Condicionado': 'ti-air-conditioning', Elevador: 'ti-elevator', Closet: 'ti-hanger', Mobiliado: 'ti-armchair', Quintal: 'ti-trees',
  Alarme: 'ti-alarm', 'Portaria 24h': 'ti-shield-check', Lavabo: 'ti-droplet', 'Quadra Mar': 'ti-beach', Litoral: 'ti-beach',
};
const icone = (f) => iconeFeat[f] || 'ti-check';
const linhaFicha = (k, v) => `<div><dt>${k}</dt><dd>${v}</dd></div>`;

function keyfacts() {
  const f = p.ficha || {};
  const itens = [
    ['ti-ruler-measure', p.area ? `${p.area.toLocaleString('pt-BR')} m²` : null, 'Área útil'],
    ['ti-bed', p.dorm, p.dorm > 1 ? 'Quartos' : 'Quarto'],
    ['ti-bath', p.suites, p.suites > 1 ? 'Suítes' : 'Suíte'],
    ['ti-droplet', f.Banheiros, 'Banheiros'],
    ['ti-car', p.vagas || f.Vagas || f.Vaga, 'Vagas'],
  ].filter(([, v]) => v);
  return itens.map(([i, v, l]) => `<div class="keyfact"><i class="ti ${i}"></i><strong>${v}</strong><span>${l}</span></div>`).join('');
}

function galeria() {
  const n = Math.min(fotos.length, 5);
  const classe = n >= 5 ? '' : `gallery--${n}`;
  const tiles = fotos
    .slice(0, 5)
    .map((src, i) => `<button type="button" data-foto="${i}" aria-label="Abrir foto ${i + 1}"><img src="${src}" alt="${p.titulo}, foto ${i + 1}" ${i ? 'loading="lazy"' : ''} /></button>`)
    .join('');
  const todas = fotos.length > 1 ? `<button type="button" class="gallery__all" data-foto="0"><i class="ti ti-photo"></i>Ver as ${fotos.length} fotos</button>` : '';
  return `<div class="gallery ${classe}" data-curtain>${tiles}${todas}</div>`;
}

function caracteristicas() {
  const grupos = Object.entries(p.caracteristicas || {}).filter(([, l]) => l.length);
  if (!grupos.length) return '';
  return `
    <div class="block" data-reveal>
      <h2>Características</h2>
      ${grupos
        .map(
          ([g, l]) => `<div class="feat-group"><h3>${g}</h3><div class="feat-list">${l
            .map((f) => `<span><i class="ti ${icone(f)}"></i>${f}</span>`)
            .join('')}</div></div>`,
        )
        .join('')}
    </div>`;
}

function ficha() {
  const f = Object.entries(p.ficha || {}).filter(([k]) => !['Quartos', 'Banheiros', 'Vagas', 'Vaga'].includes(k));
  if (!f.length) return '';
  return `<div class="block" data-reveal><h2>Ficha técnica</h2><dl class="ficha">${f.map(([k, v]) => linhaFicha(k, v)).join('')}</dl></div>`;
}

function aside() {
  const linhas = [
    p.aluguel ? ['Locação mensal', p.aluguel] : null,
    ...Object.entries(p.valores || {}),
  ].filter(Boolean);
  const msgVisita = `Olá! Gostaria de agendar uma visita ao imóvel "${p.titulo}"${p.ficha?.Referência ? ` (ref. ${p.ficha.Referência})` : ''}.`;
  return `
    <aside class="aside">
      <div class="price-card">
        <span class="price-card__label">${p.preco === 'Consulte' ? 'Valor sob consulta' : 'Valor de venda'}</span>
        <p class="price-card__value">${p.preco === 'Consulte' ? 'Consulte' : p.preco}</p>
        ${linhas.length ? `<dl class="price-card__rows">${linhas.map(([k, v]) => linhaFicha(k, v)).join('')}</dl>` : '<div style="height:18px"></div>'}
        <a href="${waLink(msgVisita)}" target="_blank" rel="noopener" class="btn btn--gold"><i class="ti ti-calendar-event"></i>Agendar visita</a>
        <a href="${contato.telefoneLink}" class="btn btn--ghost"><i class="ti ti-phone"></i>${contato.telefone}</a>
      </div>
      <form class="mini-form" id="form-imovel">
        <h3>Nós ligamos para você</h3>
        <p>Deixe seu nome e telefone. Um consultor fala com você sobre este imóvel.</p>
        <input name="nome" placeholder="Seu nome" required autocomplete="name" />
        <input name="telefone" type="tel" placeholder="Seu telefone" required autocomplete="tel" />
        <button class="btn btn--gold" type="submit"><i class="ti ti-brand-whatsapp"></i>Enviar pelo WhatsApp</button>
      </form>
    </aside>`;
}

function render() {
  const desc = p.descricao?.length ? p.descricao : [p.resumo].filter(Boolean);
  const longa = desc.join(' ').length > 700;
  const mapa = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.localCompleto)}`;
  const voltar = { 'sao-paulo': 'São Paulo', 'praia-campo': 'Praia & Campo', internacional: 'Portugal e Miami' }[p.regiao];
  $('#detalhe').innerHTML = `
    <nav class="breadcrumb breadcrumb--dark" aria-label="Você está em">
      <a href="index.html">Início</a><i class="ti ti-chevron-right"></i>
      <a href="imoveis.html?regiao=${p.regiao}">${voltar}</a><i class="ti ti-chevron-right"></i>
      <span>${p.titulo}</span>
    </nav>
    <div class="detail-head">
      <div>
        <h1 data-split>${p.titulo}</h1>
        <div class="detail-head__loc" data-reveal>
          <span><i class="ti ti-map-pin"></i> ${p.localCompleto}</span>
          <span>${p.tipo}</span>
          ${p.ficha?.Referência ? `<span class="detail-head__ref">Ref. ${p.ficha.Referência}</span>` : ''}
        </div>
      </div>
      <div class="detail-head__actions" data-reveal>
        <button class="icon-btn" id="compartilhar" aria-label="Copiar link do imóvel"><i class="ti ti-link"></i><span class="icon-btn__tip">Link copiado</span></button>
        <a class="icon-btn" href="${waLink(`Olá! Tenho interesse no imóvel "${p.titulo}".`)}" target="_blank" rel="noopener" aria-label="Conversar pelo WhatsApp"><i class="ti ti-brand-whatsapp"></i></a>
      </div>
    </div>
    ${galeria()}
    <div class="detail-grid">
      <div>
        <div class="keyfacts" data-stagger>${keyfacts()}</div>
        <div class="block" data-reveal>
          <h2>Sobre o imóvel</h2>
          <div class="desc ${longa ? 'is-clamped' : ''}" id="desc">${desc.map((t) => `<p>${t}</p>`).join('')}</div>
          ${longa ? '<button type="button" class="link-arrow desc-toggle" id="desc-toggle">Ler descrição completa <i class="ti ti-chevron-down"></i></button>' : ''}
        </div>
        ${caracteristicas()}
        ${ficha()}
        <div class="block" data-reveal>
          <h2>Localização</h2>
          <div class="place-card">
            <i class="ti ti-map-2"></i>
            <div><strong>${p.localCompleto}</strong><span>O endereço exato é informado pelo consultor.</span></div>
            <a href="${mapa}" target="_blank" rel="noopener" class="btn btn--outline">Ver no mapa</a>
          </div>
        </div>
      </div>
      ${aside()}
    </div>`;
  document.title = `${p.titulo} · Taylor Imóveis`;

  const semelhantes = imoveis.filter((x) => x.regiao === p.regiao && x.id !== p.id).slice(0, 3);
  $('#semelhantes').innerHTML = semelhantes.map((x) => cardImovel(x)).join('');
  $('#link-semelhantes').href = `imoveis.html?regiao=${p.regiao}`;
}

function interacoes() {
  const toggle = $('#desc-toggle');
  toggle?.addEventListener('click', () => {
    const desc = $('#desc');
    const abrir = desc.classList.contains('is-clamped');
    if (abrir) {
      const de = desc.offsetHeight;
      desc.classList.remove('is-clamped');
      gsap.from(desc, { height: de, duration: 0.8, ease: 'power3.inOut', clearProps: 'height' });
    } else desc.classList.add('is-clamped');
    toggle.firstChild.textContent = abrir ? 'Mostrar menos ' : 'Ler descrição completa ';
    toggle.querySelector('i').className = `ti ti-chevron-${abrir ? 'up' : 'down'}`;
  });

  $('#compartilhar').addEventListener('click', async (e) => {
    const btn = e.currentTarget;
    try {
      await navigator.clipboard.writeText(location.href);
    } catch {
      /* navegador sem permissão: só mostra o aviso */
    }
    btn.classList.add('is-done');
    setTimeout(() => btn.classList.remove('is-done'), 1800);
  });

  $('#form-imovel').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.target;
    const msg = `Olá! Meu nome é ${f.nome.value.trim()}. Tenho interesse no imóvel "${p.titulo}". Podem me ligar no ${f.telefone.value.trim()}?`;
    window.open(waLink(msg), '_blank', 'noopener');
  });

  // Galeria em tela cheia
  const lb = $('.lightbox');
  $('#lb-fotos').innerHTML = fotos.map((src, i) => `<div class="swiper-slide"><img src="${src}" alt="${p.titulo}, foto ${i + 1}" loading="lazy" /></div>`).join('');
  const swiper = new Swiper('#lb-swiper', {
    modules: [Navigation, Keyboard],
    keyboard: true,
    speed: 700,
    navigation: { prevEl: '.lightbox__nav--prev', nextEl: '.lightbox__nav--next' },
    on: { slideChange: (s) => ($('#lb-contador').textContent = `${s.activeIndex + 1} de ${fotos.length}`) },
  });
  const abrir = (i) => {
    swiper.slideTo(i, 0);
    $('#lb-contador').textContent = `${i + 1} de ${fotos.length}`;
    lb.classList.add('is-open');
    lb.setAttribute('aria-hidden', 'false');
    window.__lenis?.stop();
  };
  const fechar = () => {
    lb.classList.remove('is-open');
    lb.setAttribute('aria-hidden', 'true');
    window.__lenis?.start();
  };
  $$('[data-foto]').forEach((b) => b.addEventListener('click', () => abrir(+b.dataset.foto)));
  $('.lightbox__close').addEventListener('click', fechar);
  document.addEventListener('keydown', (e) => e.key === 'Escape' && fechar());
}

render();
window.__lenis = initLayout({ active: { 'praia-campo': 'praia', internacional: 'intl' }[p.regiao] || 'comprar', solidHeader: true });
fillContacts();
interacoes();
document.fonts.ready.then(() => {
  if (!reduced) gsap.from(['.topbar', '.nav'], { y: -30, autoAlpha: 0, duration: 0.9, stagger: 0.08, ease: 'power4.out' });
  revealOnScroll();
});
