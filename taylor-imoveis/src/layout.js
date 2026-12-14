// Base compartilhada por todas as páginas: cabeçalho, menu, rodapé,
// rolagem suave, card de imóvel e animações de entrada.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import { contato, sociais, bairrosPorRegiao } from './data.js';

gsap.registerPlugin(ScrollTrigger, SplitText);
export { gsap, ScrollTrigger, SplitText };

const imgs = import.meta.glob('../img/*.{jpg,jpeg,png}', { eager: true, query: '?url', import: 'default' });
const gal = import.meta.glob('../img/galeria/*.jpg', { eager: true, query: '?url', import: 'default' });
export const img = (name) => imgs[`../img/${name}.jpg`] || imgs[`../img/${name}.jpeg`] || imgs[`../img/${name}.png`];
export const galImg = (name) => gal[`../img/galeria/${name}.jpg`];
export const $ = (s, el = document) => el.querySelector(s);
export const $$ = (s, el = document) => [...el.querySelectorAll(s)];
export const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const waLink = (msg = 'Olá! Vim pelo site da Taylor Imóveis e gostaria de mais informações.') =>
  `https://wa.me/${contato.whatsappNumero}?text=${encodeURIComponent(msg)}`;

const menu = [
  { href: 'imoveis.html?fin=venda', label: 'Comprar', key: 'comprar' },
  { href: 'imoveis.html?fin=aluguel', label: 'Alugar', key: 'alugar' },
  { href: 'imoveis.html?regiao=praia-campo', label: 'Praia & Campo', key: 'praia' },
  { href: 'imoveis.html?regiao=internacional', label: 'Internacional', key: 'intl' },
  { href: 'sobre.html', label: 'Sobre', key: 'sobre' },
  { href: 'contato.html', label: 'Contato', key: 'contato' },
];

function headerHTML(active) {
  const links = menu.map((m) => `<a href="${m.href}"${m.key === active ? ' class="is-current"' : ''}>${m.label}</a>`).join('');
  return `
  <header class="header" id="topo">
    <div class="topbar">
      <div class="container topbar__inner">
        <span class="topbar__cities">São Paulo <i>·</i> Portugal <i>·</i> Miami</span>
        <div class="topbar__contacts">
          <a data-tel href="#"><i class="ti ti-phone"></i><span data-text="telefone"></span></a>
          <a data-wa href="#" target="_blank" rel="noopener"><i class="ti ti-brand-whatsapp"></i><span data-text="whatsapp"></span></a>
        </div>
      </div>
    </div>
    <div class="container nav">
      <a href="index.html" class="nav__logo" aria-label="Taylor Imóveis, página inicial">
        <img src="${img('logo-header')}" alt="Taylor Imóveis" width="944" height="188" />
      </a>
      <nav class="nav__menu" aria-label="Principal">${links}</nav>
      <a href="anuncie.html" class="btn btn--outline nav__cta">Anuncie seu imóvel</a>
      <button class="nav__burger" aria-label="Abrir menu" aria-expanded="false"><span></span><span></span></button>
    </div>
  </header>
  <div class="mobile-menu" aria-hidden="true">
    <nav>${menu.map((m) => `<a href="${m.href}">${m.label}</a>`).join('')}
      <a href="anuncie.html" class="btn btn--gold">Anuncie seu imóvel</a>
    </nav>
  </div>`;
}

function footerHTML() {
  return `
  <footer class="footer">
    <div class="container footer__grid">
      <div class="footer__brand">
        <img src="${img('logo-footer')}" alt="Taylor Imóveis" class="footer__crest" />
        <p>Imóveis de alto padrão em São Paulo, Portugal e Miami.</p>
        <div class="footer__social">${sociais
          .map((s) => `<a href="${s.url}" target="_blank" rel="noopener" aria-label="${s.nome}"><i class="ti ${s.icone}"></i></a>`)
          .join('')}</div>
      </div>
      <div>
        <h4>Imóveis</h4>
        <a href="imoveis.html?fin=venda">Comprar</a>
        <a href="imoveis.html?fin=aluguel">Alugar</a>
        <a href="imoveis.html?regiao=praia-campo">Praia &amp; Campo</a>
        <a href="imoveis.html?regiao=internacional">Portugal e Miami</a>
        <a href="anuncie.html">Anuncie seu imóvel</a>
      </div>
      <div>
        <h4>Taylor</h4>
        <a href="sobre.html">Sobre nós</a>
        <a href="contato.html">Contato</a>
        <a href="index.html#duvidas">Dúvidas frequentes</a>
        <a href="https://taylorimoveis.com/cliente">Central do cliente</a>
        <a href="https://taylorimoveis.com/politica-privacidade-termos-de-uso">Privacidade e termos</a>
      </div>
      <div class="footer__contact">
        <h4>Contato</h4>
        <a data-tel href="#"><span data-text="telefone"></span></a>
        <a data-wa href="#" target="_blank" rel="noopener">WhatsApp <span data-text="whatsapp"></span></a>
        <a data-mail href="#"><span data-text="email"></span></a>
        <p><span data-text="endereco"></span><br /><span data-text="bairro"></span></p>
      </div>
    </div>
    <div class="container footer__bottom">
      <span>© ${new Date().getFullYear()} Taylor Imóveis. Todos os direitos reservados.</span>
      <span>CRECI <span data-text="creci"></span> · CNPJ <span data-text="cnpj"></span></span>
    </div>
  </footer>
  <a data-wa href="#" target="_blank" rel="noopener" class="wa-float" aria-label="Conversar pelo WhatsApp"><i class="ti ti-brand-whatsapp"></i></a>`;
}

/* Preenche um <select> de bairros, agrupado por região (ou só da região escolhida) */
export function preencherBairros(select, regiao = '', valor = select.value) {
  const primeira = select.options[0].outerHTML;
  const grupos = bairrosPorRegiao.filter((g) => !regiao || g.id === regiao);
  select.innerHTML = primeira + grupos
    .map((g) => `<optgroup label="${g.nome}">${g.bairros.map((b) => `<option value="${b}">${b}</option>`).join('')}</optgroup>`)
    .join('');
  select.value = grupos.some((g) => g.bairros.includes(valor)) ? valor : '';
}

export function fillContacts(root = document) {
  $$('[data-text]', root).forEach((el) => (el.textContent = contato[el.dataset.text]));
  $$('[data-tel]', root).forEach((el) => (el.href = contato.telefoneLink));
  $$('[data-wa]', root).forEach((el) => (el.href = waLink(el.dataset.msg || undefined)));
  $$('[data-mail]', root).forEach((el) => (el.href = `mailto:${contato.email}`));
}

function initMenu(lenis) {
  const burger = $('.nav__burger');
  const panel = $('.mobile-menu');
  const toggle = (force) => {
    const open = force ?? !panel.classList.contains('is-open');
    panel.classList.toggle('is-open', open);
    panel.setAttribute('aria-hidden', !open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    open ? lenis?.stop() : lenis?.start();
    if (open) gsap.from($$('a', panel), { y: 40, autoAlpha: 0, stagger: 0.06, duration: 0.8, delay: 0.25, ease: 'power3.out' });
  };
  burger.addEventListener('click', () => toggle());
  $$('a', panel).forEach((a) => a.addEventListener('click', () => toggle(false)));
}

function initHeader(solid) {
  const header = $('.header');
  const panel = $('.mobile-menu');
  if (solid) header.classList.add('is-solid', 'is-always-solid');
  let last = window.scrollY;
  const update = () => {
    const y = window.scrollY;
    if (!solid) header.classList.toggle('is-solid', y > 80);
    if (y > 600 && y > last && !panel.classList.contains('is-open')) header.classList.add('is-hidden');
    else if (y < last || y <= 600) header.classList.remove('is-hidden');
    last = y;
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}

function initAnchors(lenis) {
  $$('a[href^="#"]').forEach((a) =>
    a.addEventListener('click', (e) => {
      const target = $(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      lenis ? lenis.scrollTo(target, { offset: -70, duration: 1.6 }) : target.scrollIntoView({ behavior: 'smooth' });
    }),
  );
}

/** Monta cabeçalho e rodapé e liga as interações comuns. */
export function initLayout({ active = '', solidHeader = false } = {}) {
  document.body.insertAdjacentHTML('afterbegin', headerHTML(active));
  const loader = $('.loader');
  if (loader) document.body.prepend(loader);
  document.body.insertAdjacentHTML('beforeend', footerHTML());
  fillContacts();

  let lenis = null;
  if (!reduced) {
    lenis = new Lenis({ duration: 1.2, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  initMenu(lenis);
  initAnchors(lenis);
  initHeader(solidHeader);
  window.addEventListener('load', () => ScrollTrigger.refresh());
  return lenis;
}

/* ── Card de imóvel ── */
const spec = (icon, value, label) => (value ? `<span title="${label}"><i class="ti ${icon}"></i>${value}</span>` : '');
const plural = (n, s, p) => `${n} ${n > 1 ? p : s}`;

export function cardImovel(p, { slide = false } = {}) {
  const card = `
    <a class="card" href="imovel.html?id=${p.id}">
      <div class="card__media">
        <img src="${img(p.img)}" alt="${p.titulo}" loading="lazy" />
        ${p.tag ? `<span class="card__tag">${p.tag}</span>` : ''}
      </div>
      <div class="card__body">
        <p class="card__loc"><i class="ti ti-map-pin"></i>${p.localCompleto}</p>
        <p class="card__type">${p.tipo}</p>
        <p class="card__price">${p.preco}</p>
        ${p.aluguel ? `<p class="card__rent">ou locação por ${p.aluguel}</p>` : ''}
        <div class="card__specs">
          ${spec('ti-ruler-measure', p.area ? `${p.area.toLocaleString('pt-BR')} m²` : '', 'Área útil')}
          ${spec('ti-bed', p.dorm ? `${p.dorm} dorm.` : '', 'Dormitórios')}
          ${spec('ti-bath', p.suites ? plural(p.suites, 'suíte', 'suítes') : '', 'Suítes')}
          ${spec('ti-car', p.vagas ? plural(p.vagas, 'vaga', 'vagas') : '', 'Vagas')}
        </div>
      </div>
    </a>`;
  return slide ? `<div class="swiper-slide">${card}</div>` : card;
}

/* ── Animações comuns ── */
export function revealOnScroll(root = document) {
  if (reduced) return;
  $$('[data-split]', root).forEach((el) => {
    if (el.dataset.splitDone) return;
    el.dataset.splitDone = '1';
    const split = new SplitText(el, { type: 'lines', linesClass: 'split-line', mask: 'lines' });
    gsap.from(split.lines, { yPercent: 110, duration: 1.2, stagger: 0.1, ease: 'power4.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
  });
  $$('.eyebrow__line', root).forEach((el) => {
    if (el.closest('.hero, .page-hero')) return;
    gsap.from(el, { scaleX: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 92%' } });
  });
  $$('[data-reveal]', root).forEach((el) =>
    gsap.from(el, { autoAlpha: 0, y: 30, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } }),
  );
  $$('[data-stagger]', root).forEach((el) =>
    // transição CSS de transform desligada durante a entrada (senão ela "arrasta" o GSAP)
    gsap.from(el.children, {
      autoAlpha: 0, y: 60, duration: 1.1, stagger: 0.1, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 85%' },
      onStart() { gsap.set(el.children, { transition: 'none' }); },
      onComplete() { gsap.set(el.children, { clearProps: 'transition,transform' }); },
    }),
  );
  $$('[data-curtain]', root).forEach((el) =>
    gsap.from(el, { clipPath: 'inset(100% 0% 0% 0% round 24px)', duration: 1.5, ease: 'power4.inOut', scrollTrigger: { trigger: el, start: 'top 88%' } }),
  );
  $$('[data-count]', root).forEach((el) => {
    const obj = { v: 0 };
    gsap.to(obj, {
      v: +el.dataset.count, duration: 2, ease: 'power2.out',
      onUpdate: () => (el.textContent = Math.round(obj.v)),
      scrollTrigger: { trigger: el, start: 'top 92%' },
    });
  });
}

/** Entrada do topo das páginas internas. */
export function pageIntro() {
  if (reduced) return;
  const title = $('.page-hero__title');
  const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
  tl.from(['.topbar', '.nav'], { y: -30, autoAlpha: 0, duration: 0.9, stagger: 0.08 });
  if ($('.page-hero__img')) tl.from('.page-hero__img', { scale: 1.2, duration: 2.2, ease: 'power3.out' }, 0);
  if (title) {
    const split = new SplitText(title, { type: 'lines', linesClass: 'split-line', mask: 'lines' });
    tl.from(split.lines, { yPercent: 110, duration: 1.2, stagger: 0.1 }, 0.15);
  }
  tl.from('.page-hero [data-intro]', { autoAlpha: 0, y: 24, duration: 1, stagger: 0.1 }, 0.4);
  if ($('.page-hero__img'))
    gsap.to('.page-hero__img', { yPercent: 15, ease: 'none', scrollTrigger: { trigger: '.page-hero', start: 'top top', end: 'bottom top', scrub: true } });
  return tl;
}
