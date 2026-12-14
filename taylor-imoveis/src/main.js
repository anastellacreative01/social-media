import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import Swiper from 'swiper';
import { Navigation } from 'swiper/modules';
import { contato, sociais, destaquesSP, praiaCampo, internacionais, bairros, faq } from './data.js';

gsap.registerPlugin(ScrollTrigger, SplitText);

const imgs = import.meta.glob('../img/*.{jpg,jpeg,png}', { eager: true, query: '?url', import: 'default' });
const img = (name) => imgs[`../img/${name}.jpg`] || imgs[`../img/${name}.jpeg`] || imgs[`../img/${name}.png`];
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const waLink = (msg = 'Olá! Vim pelo site da Taylor Imóveis e gostaria de mais informações.') =>
  `https://wa.me/${contato.whatsappNumero}?text=${encodeURIComponent(msg)}`;

/* ── Conteúdo ── */
function fillContacts() {
  $$('[data-text]').forEach((el) => (el.textContent = contato[el.dataset.text]));
  $$('[data-tel]').forEach((el) => (el.href = contato.telefoneLink));
  $$('[data-wa]').forEach((el) => (el.href = waLink()));
  $$('[data-mail]').forEach((el) => (el.href = `mailto:${contato.email}`));
  $('#ano').textContent = new Date().getFullYear();
  $('#sociais').innerHTML = sociais
    .map((s) => `<a href="${s.url}" target="_blank" rel="noopener" aria-label="${s.nome}"><i class="ti ${s.icone}"></i></a>`)
    .join('');
}

const spec = (icon, value, label) => (value ? `<span title="${label}"><i class="ti ${icon}"></i>${value}</span>` : '');

function renderDestaques() {
  $('#lista-destaques').innerHTML = destaquesSP
    .map(
      (p) => `
      <div class="swiper-slide">
        <a class="card" href="${p.url}">
          <div class="card__media">
            <img src="${img(p.img)}" alt="${p.tipo} em ${p.local}, ${p.cidade}" loading="lazy" />
            <span class="card__tag">${p.tag}</span>
          </div>
          <div class="card__body">
            <p class="card__loc"><i class="ti ti-map-pin"></i>${p.local}, ${p.cidade}</p>
            <p class="card__type">${p.tipo}</p>
            <p class="card__price">${p.preco}</p>
            ${p.aluguel ? `<p class="card__rent">ou locação por ${p.aluguel}</p>` : ''}
            <div class="card__specs">
              ${spec('ti-ruler-measure', `${p.area} m²`, 'Área útil')}
              ${spec('ti-bed', `${p.dorm} dorm.`, 'Dormitórios')}
              ${spec('ti-bath', `${p.suites} suíte${p.suites > 1 ? 's' : ''}`, 'Suítes')}
              ${spec('ti-car', `${p.vagas} vaga${p.vagas > 1 ? 's' : ''}`, 'Vagas')}
            </div>
          </div>
        </a>
      </div>`,
    )
    .join('');
}

function renderPraia(filtro = 'todos') {
  const lista = praiaCampo.filter((p) => filtro === 'todos' || p.categoria === filtro);
  $('#lista-praia').innerHTML = lista
    .map(
      (p) => `
      <div class="swiper-slide">
        <a class="escape" href="${p.url}">
          <img src="${img(p.img)}" alt="${p.tipo} em ${p.local}" loading="lazy" />
          <span class="escape__cat">${p.categoria}</span>
          <div class="escape__body">
            <p class="escape__loc">${p.local}</p>
            <h3>${p.nome}</h3>
            <p>${p.resumo}</p>
            <div class="escape__meta">
              <span class="escape__price">${p.preco}</span>
              <span class="escape__specs">
                ${spec('ti-ruler-measure', `${p.area.toLocaleString('pt-BR')} m²`, 'Área útil')}
                ${spec('ti-bath', p.suites, 'Suítes')}
                ${spec('ti-car', p.vagas, 'Vagas')}
              </span>
            </div>
          </div>
        </a>
      </div>`,
    )
    .join('');
}

function renderIntl(pais = 'Portugal') {
  const lista = internacionais.filter((p) => p.pais === pais).slice(0, 4);
  $('#lista-intl').innerHTML = lista
    .map(
      (p) => `
      <a class="intl-card" href="${p.url}">
        <div class="intl-card__media">
          <img src="${img(p.img)}" alt="${p.nome}, ${p.local}" loading="lazy" />
          <span class="intl-card__flag">${p.pais}</span>
        </div>
        <p class="intl-card__loc">${p.local}</p>
        <h3>${p.nome}</h3>
        <div class="intl-card__meta">
          <span class="intl-card__price">${p.preco}</span>
          <span>${p.area} m²${p.dorm ? ` · ${p.dorm} dorm.` : ''}</span>
        </div>
      </a>`,
    )
    .join('');
  const link = $('#intl-link');
  link.href = `https://taylorimoveis.com/${pais === 'Miami' ? 'miami' : 'portugal'}`;
  link.firstChild.textContent = `Ver todos em ${pais} `;
}

function renderBairros() {
  const busca = (fin, slug) => `https://taylorimoveis.com/imoveis/${fin}/sao-paulo/bairro-${slug}`;
  $('#lista-bairros').innerHTML = bairros
    .map(
      (b, i) => `
      <article class="bairro">
        <img src="${img(b.img)}" alt="${b.nome}" loading="lazy" />
        <div class="bairro__info">
          <span class="bairro__num">${String(i + 1).padStart(2, '0')}</span>
          <h3>${b.nome}</h3>
          <div class="bairro__links">
            <a href="${busca('venda', b.slug)}">Comprar</a>
            <a href="${busca('aluguel', b.slug)}">Alugar</a>
          </div>
        </div>
      </article>`,
    )
    .join('');
  const nomes = bairros.map((b) => `<span>${b.nome}</span>`).join('');
  $('#marquee').innerHTML = nomes + nomes;
  $('#busca-bairro').insertAdjacentHTML('beforeend', bairros.map((b) => `<option value="${b.slug}">${b.nome}</option>`).join(''));
}

function renderFaq() {
  $('#lista-faq').innerHTML = faq
    .map(
      (f, i) => `
      <div class="faq__item">
        <button class="faq__q" aria-expanded="false" aria-controls="faq-${i}">${f.p}<span class="faq__icon"></span></button>
        <div class="faq__a" id="faq-${i}" role="region"><p>${f.r}</p></div>
      </div>`,
    )
    .join('');
}

/* ── Interações ── */
const sliders = {};
function initSliders() {
  const make = (key, opts) => {
    const el = $(`[data-swiper="${key}"]`);
    sliders[key] = new Swiper(el, {
      modules: [Navigation],
      speed: 900,
      grabCursor: true,
      navigation: { prevEl: `[data-prev="${key}"]`, nextEl: `[data-next="${key}"]` },
      ...opts,
    });
  };
  make('destaques', {
    slidesPerView: 1.15, spaceBetween: 16,
    breakpoints: { 640: { slidesPerView: 2.1, spaceBetween: 20 }, 1024: { slidesPerView: 3, spaceBetween: 24 } },
    on: {
      progress(s, p) {
        const bar = $('[data-progress="destaques"]');
        const visible = s.params.slidesPerView / s.slides.length;
        bar.style.width = `${Math.min(100, (visible + p * (1 - visible)) * 100)}%`;
      },
    },
  });
  make('praia', {
    slidesPerView: 1.2, spaceBetween: 16,
    breakpoints: { 640: { slidesPerView: 2.2, spaceBetween: 20 }, 1024: { slidesPerView: 3.3, spaceBetween: 24 } },
  });
}

function initFilters() {
  $$('[data-filter]').forEach((group) => {
    group.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter__btn');
      if (!btn || btn.classList.contains('is-active')) return;
      $$('.filter__btn', group).forEach((b) => b.classList.toggle('is-active', b === btn));
      const value = btn.dataset.value;
      if (group.dataset.filter === 'praia') {
        const wrap = $('#lista-praia');
        gsap.to(wrap, {
          autoAlpha: 0, y: 20, duration: 0.35, ease: 'power2.in',
          onComplete: () => {
            renderPraia(value);
            sliders.praia.update();
            sliders.praia.slideTo(0, 0);
            gsap.to(wrap, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power3.out' });
          },
        });
      } else {
        const wrap = $('#lista-intl');
        gsap.to(wrap.children, {
          autoAlpha: 0, y: 30, stagger: 0.05, duration: 0.3, ease: 'power2.in',
          onComplete: () => {
            renderIntl(value);
            gsap.from(wrap.children, { autoAlpha: 0, y: 40, stagger: 0.08, duration: 0.8, ease: 'power3.out' });
            ScrollTrigger.refresh();
          },
        });
      }
    });
  });
}

function initSearch() {
  const form = $('#busca');
  const pill = $('.search__pill', form);
  const tabs = $$('.search__tab', form);
  let fin = 'venda';
  const movePill = (tab) => {
    pill.style.width = `${tab.offsetWidth}px`;
    pill.style.transform = `translateX(${tab.offsetLeft - 4}px)`;
  };
  tabs.forEach((tab) =>
    tab.addEventListener('click', () => {
      fin = tab.dataset.fin;
      tabs.forEach((t) => {
        t.classList.toggle('is-active', t === tab);
        t.setAttribute('aria-selected', t === tab);
      });
      movePill(tab);
    }),
  );
  movePill(tabs[0]);
  window.addEventListener('resize', () => movePill($('.search__tab.is-active', form)));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const tipo = form.tipo.value;
    const bairro = form.bairro.value;
    let url = `https://taylorimoveis.com/imoveis/${fin}`;
    if (tipo) url += `/${tipo}`;
    if (bairro) url += `/sao-paulo/bairro-${bairro}`;
    window.location.href = `${url}/`;
  });
}

function initCallback() {
  $('#callback').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.target;
    const msg = `Olá! Meu nome é ${f.nome.value.trim()}. Tenho interesse em: ${f.interesse.value}. Podem me ligar no ${f.telefone.value.trim()}?`;
    window.open(waLink(msg), '_blank', 'noopener');
  });
}

function initFaq() {
  $$('.faq__item').forEach((item) => {
    const btn = $('.faq__q', item);
    const panel = $('.faq__a', item);
    btn.addEventListener('click', () => {
      const open = !item.classList.contains('is-open');
      $$('.faq__item.is-open').forEach((other) => {
        if (other === item) return;
        other.classList.remove('is-open');
        $('.faq__q', other).setAttribute('aria-expanded', 'false');
        gsap.to($('.faq__a', other), { height: 0, duration: 0.5, ease: 'power3.inOut' });
      });
      item.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', open);
      gsap.to(panel, { height: open ? 'auto' : 0, duration: 0.6, ease: 'power3.inOut', onComplete: () => ScrollTrigger.refresh() });
    });
  });
}

function initMenu(lenis) {
  const burger = $('.nav__burger');
  const menu = $('.mobile-menu');
  const toggle = (force) => {
    const open = force ?? !menu.classList.contains('is-open');
    menu.classList.toggle('is-open', open);
    menu.setAttribute('aria-hidden', !open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    open ? lenis?.stop() : lenis?.start();
    if (open) gsap.from($$('a', menu), { y: 40, autoAlpha: 0, stagger: 0.06, duration: 0.8, delay: 0.25, ease: 'power3.out' });
  };
  burger.addEventListener('click', () => toggle());
  $$('a', menu).forEach((a) => a.addEventListener('click', () => toggle(false)));
}

function initHeader() {
  const header = $('.header');
  const menu = $('.mobile-menu');
  let last = window.scrollY;
  const update = () => {
    const y = window.scrollY;
    header.classList.toggle('is-solid', y > 80);
    if (y > 600 && y > last && !menu.classList.contains('is-open')) header.classList.add('is-hidden');
    else if (y < last || y <= 600) header.classList.remove('is-hidden');
    last = y;
  };
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('load', update);
  update();
}

function initAnchors(lenis) {
  $$('a[href^="#"]').forEach((a) =>
    a.addEventListener('click', (e) => {
      const target = $(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      lenis ? lenis.scrollTo(target, { offset: a.getAttribute('href') === '#topo' ? 0 : -70, duration: 1.6 }) : target.scrollIntoView({ behavior: 'smooth' });
    }),
  );
}

/* ── Animações ── */
function intro() {
  const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
  const title = new SplitText('.hero__title', { type: 'lines', linesClass: 'split-line', mask: 'lines' });
  tl.to('.loader__gold', { clipPath: 'inset(0% 0 0 0)', duration: 1.3, ease: 'power3.inOut' })
    .from('.loader__logo', { scale: 0.92, duration: 1.8, ease: 'power3.out' }, 0)
    .to('.loader__line', { scaleX: 1, duration: 1, ease: 'power3.inOut' }, 0.5)
    .to('.loader__white', { clipPath: 'inset(0 0% 0 0)', duration: 1, ease: 'power2.inOut' }, '+=0.15')
    .to('.loader__gold', { autoAlpha: 0, duration: 0.6 }, '-=0.4')
    .to('.loader__inner', { y: -30, autoAlpha: 0, duration: 0.7, ease: 'power3.in' }, '+=0.35')
    .to('.loader', { yPercent: -100, duration: 1.1, ease: 'power4.inOut' }, '-=0.3')
    .add(() => document.body.classList.remove('is-loading'))
    .from('.hero__img', { scale: 1.25, duration: 2.4, ease: 'power3.out' }, '-=0.9')
    .from(['.topbar', '.nav'], { y: -30, autoAlpha: 0, duration: 1, stagger: 0.1 }, '-=2')
    .from('.hero__eyebrow', { autoAlpha: 0, x: -30, duration: 1 }, '-=1.8')
    .from(title.lines, { yPercent: 110, duration: 1.3, stagger: 0.12 }, '-=1.7')
    .from('.hero__lead', { autoAlpha: 0, y: 30, duration: 1 }, '-=1')
    .from('.search', { autoAlpha: 0, y: 50, duration: 1.1 }, '-=0.8')
    .from('.hero__scroll', { autoAlpha: 0, duration: 0.8 }, '-=0.5')
    .set('.loader', { display: 'none' });
}

function scrollAnimations() {
  // Paralaxe do hero
  gsap.to('.hero__img', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero__content', { y: -80, autoAlpha: 0.2, ease: 'none', scrollTrigger: { trigger: '.hero', start: '30% top', end: 'bottom top', scrub: true } });

  // Títulos com revelação por linha
  $$('[data-split]').forEach((el) => {
    const split = new SplitText(el, { type: 'lines', linesClass: 'split-line', mask: 'lines' });
    gsap.from(split.lines, { yPercent: 110, duration: 1.2, stagger: 0.1, ease: 'power4.out', scrollTrigger: { trigger: el, start: 'top 85%' } });
  });
  $$('.eyebrow__line').forEach((el) => {
    if (el.closest('.hero')) return;
    gsap.from(el, { scaleX: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } });
  });
  $$('[data-reveal], .section__lead, .section__foot').forEach((el) =>
    gsap.from(el, { autoAlpha: 0, y: 30, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } }),
  );

  // Contadores
  $$('[data-count]').forEach((el) => {
    const obj = { v: 0 };
    gsap.to(obj, {
      v: +el.dataset.count, duration: 2, ease: 'power2.out',
      onUpdate: () => (el.textContent = Math.round(obj.v)),
      scrollTrigger: { trigger: el, start: 'top 90%' },
    });
  });
  gsap.from('.stat', { autoAlpha: 0, y: 30, stagger: 0.1, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.stats', start: 'top 85%' } });

  // Cartões entrando em sequência
  const batchIn = (selector, trigger) =>
    gsap.from(selector, { autoAlpha: 0, y: 70, duration: 1.2, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger, start: 'top 80%' } });
  batchIn('#lista-destaques .swiper-slide', '#destaques .swiper');
  batchIn('#lista-praia .swiper-slide', '#praia-campo .swiper');
  batchIn('#lista-intl .intl-card', '#lista-intl');
  batchIn('.place', '.places');
  batchIn('.faq__item', '#lista-faq');

  // Imagens com cortina
  $$('.about__frame, .place').forEach((el) =>
    gsap.from(el, { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.6, ease: 'power4.inOut', scrollTrigger: { trigger: el, start: 'top 85%' } }),
  );
  gsap.to('.about__frame img', { yPercent: -15, ease: 'none', scrollTrigger: { trigger: '.about', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.from('.about__badge', { autoAlpha: 0, x: 60, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: '.about__frame', start: 'top 60%' } });
  gsap.to('.cta__bg', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.cta', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.from('.callback', { autoAlpha: 0, y: 60, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: '.callback', start: 'top 85%' } });

  // Faixa de bairros
  gsap.to('#marquee', { xPercent: -50, ease: 'none', duration: 40, repeat: -1 });
  gsap.to('.marquee', { x: -200, ease: 'none', scrollTrigger: { trigger: '.marquee', start: 'top bottom', end: 'bottom top', scrub: true } });

  // Bairros: rolagem horizontal fixa no desktop
  const mm = gsap.matchMedia();
  mm.add('(min-width: 761px)', () => {
    const track = $('#lista-bairros');
    const distance = () => track.scrollWidth - window.innerWidth;
    const tween = gsap.to(track, {
      x: () => -distance(), ease: 'none',
      scrollTrigger: { trigger: '.bairros__track-wrap', start: 'center center', end: () => `+=${distance()}`, pin: '.bairros', scrub: 1, invalidateOnRefresh: true, anticipatePin: 1 },
    });
    $$('.bairro img').forEach((im) =>
      gsap.fromTo(im, { xPercent: -6 }, { xPercent: 6, ease: 'none', scrollTrigger: { trigger: im.parentElement, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } }),
    );
  });
}

/* ── Início ── */
function init() {
  fillContacts();
  renderDestaques();
  renderPraia();
  renderIntl();
  renderBairros();
  renderFaq();
  initSliders();
  initFilters();
  initSearch();
  initCallback();
  initFaq();

  let lenis = null;
  if (!reduced) {
    lenis = new Lenis({ duration: 1.2, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  initMenu(lenis);
  initAnchors(lenis);
  initHeader();

  if (reduced) {
    $('.loader').style.display = 'none';
    return;
  }
  document.body.classList.add('is-loading');
  document.fonts.ready.then(() => {
    intro();
    scrollAnimations();
    window.addEventListener('load', () => ScrollTrigger.refresh());
  });
}

init();
