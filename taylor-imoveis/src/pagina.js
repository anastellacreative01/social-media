// Páginas institucionais (Sobre, Contato, Anuncie)
import { gsap, $$, initLayout, pageIntro, revealOnScroll, waLink, reduced } from './layout.js';

initLayout({ active: document.body.dataset.ativo || '' });

// Formulários que montam a mensagem e abrem o WhatsApp (nenhum dado fica no site)
$$('form[data-whatsapp]').forEach((form) =>
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const linhas = [form.dataset.whatsapp];
    $$('[name]', form).forEach((campo) => {
      const valor = campo.value.trim();
      if (valor) linhas.push(`${campo.dataset.label || campo.name}: ${valor}`);
    });
    window.open(waLink(linhas.join('\n')), '_blank', 'noopener');
  }),
);

document.fonts.ready.then(() => {
  pageIntro();
  revealOnScroll();
  if (reduced) return;
  $$('[data-parallax]').forEach((el) =>
    gsap.fromTo(el, { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }),
  );
});
