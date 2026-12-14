import{a as e,d as t,g as n,i as r,l as i,m as a,n as o,o as s,r as c,s as l,t as u,u as d,v as f}from"./layout-ADBVZf9g.js";import{i as p,n as m,r as h,t as g}from"./navigation-gkv9KnGc.js";var _=({swiper:e,extendParams:t,on:n,emit:r})=>{t({keyboard:{enabled:!1,onlyInViewport:!0,pageUpDown:!0,speed:void 0}});function i(){return e.params.keyboard}function a(t){if(!e.enabled)return;let{rtlTranslate:n}=e,a=`originalEvent`in t&&t.originalEvent?t.originalEvent:t,o=a.keyCode||a.charCode,s=i(),c=!!s.pageUpDown,l=c&&o===33,u=c&&o===34,d=o===37,f=o===39,m=o===38,g=o===40;if(!e.allowSlideNext&&(e.isHorizontal()&&f||e.isVertical()&&g||u)||!e.allowSlidePrev&&(e.isHorizontal()&&d||e.isVertical()&&m||l))return!1;if(a.shiftKey||a.altKey||a.ctrlKey||a.metaKey)return;let _=document.activeElement;if(_&&(_.isContentEditable||_.nodeName&&(_.nodeName.toLowerCase()===`input`||_.nodeName.toLowerCase()===`textarea`)))return;if(s.onlyInViewport&&(l||u||d||f||m||g)){let t=!1;if(p(e.el,`.${e.params.slideClass}, swiper-slide`).length>0&&p(e.el,`.${e.params.slideActiveClass}`).length===0)return;let r=e.el,i=r.clientWidth,a=r.clientHeight,o=window.innerWidth,s=window.innerHeight,c=h(r);n&&(c.left-=r.scrollLeft);let l=[[c.left,c.top],[c.left+i,c.top],[c.left,c.top+a],[c.left+i,c.top+a]];for(let e=0;e<l.length;e+=1){let n=l[e];if(n[0]>=0&&n[0]<=o&&n[1]>=0&&n[1]<=s){if(n[0]===0&&n[1]===0)continue;t=!0}}if(!t)return}let v=s.speed;e.isHorizontal()?((l||u||d||f)&&a.cancelable&&a.preventDefault(),((u||f)&&!n||(l||d)&&n)&&e.slideNext(v),((l||d)&&!n||(u||f)&&n)&&e.slidePrev(v)):((l||u||m||g)&&a.cancelable&&a.preventDefault(),(u||g)&&e.slideNext(v),(l||m)&&e.slidePrev(v)),r(`keyPress`,o)}function o(){e.keyboard.enabled||(document.addEventListener(`keydown`,a),e.keyboard.enabled=!0)}function s(){e.keyboard.enabled&&(document.removeEventListener(`keydown`,a),e.keyboard.enabled=!1)}e.keyboard={enabled:!1,enable:o,disable:s},n(`init`,()=>{i().enabled&&o()}),n(`destroy`,()=>{e.keyboard.enabled&&s()})},v=new URLSearchParams(location.search).get(`id`),y=f.find(e=>e.id===v)||f[0],b=[s(y.img),...(y.galeria||[]).map(e)].filter(Boolean),x={Piscina:`ti-swimming`,"Piscina Aquecida":`ti-swimming`,Academia:`ti-barbell`,Lareira:`ti-flame`,Churrasqueira:`ti-grill`,"Varanda Gourmet":`ti-tools-kitchen-2`,Adega:`ti-glass-full`,Sauna:`ti-temperature`,Escritório:`ti-briefcase`,"Ar Condicionado":`ti-air-conditioning`,Elevador:`ti-elevator`,Closet:`ti-hanger`,Mobiliado:`ti-armchair`,Quintal:`ti-trees`,Alarme:`ti-alarm`,"Portaria 24h":`ti-shield-check`,Lavabo:`ti-droplet`,"Quadra Mar":`ti-beach`,Litoral:`ti-beach`},S=e=>x[e]||`ti-check`,C=(e,t)=>`<div><dt>${e}</dt><dd>${t}</dd></div>`;function w(){let e=y.ficha||{};return[[`ti-ruler-measure`,y.area?`${y.area.toLocaleString(`pt-BR`)} m²`:null,`Área útil`],[`ti-bed`,y.dorm,y.dorm>1?`Quartos`:`Quarto`],[`ti-bath`,y.suites,y.suites>1?`Suítes`:`Suíte`],[`ti-droplet`,e.Banheiros,`Banheiros`],[`ti-car`,y.vagas||e.Vagas||e.Vaga,`Vagas`]].filter(([,e])=>e).map(([e,t,n])=>`<div class="keyfact"><i class="ti ${e}"></i><strong>${t}</strong><span>${n}</span></div>`).join(``)}function T(){let e=Math.min(b.length,5);return`<div class="gallery ${e>=5?``:`gallery--${e}`}" data-curtain>${b.slice(0,5).map((e,t)=>`<button type="button" data-foto="${t}" aria-label="Abrir foto ${t+1}"><img src="${e}" alt="${y.titulo}, foto ${t+1}" ${t?`loading="lazy"`:``} /></button>`).join(``)}${b.length>1?`<button type="button" class="gallery__all" data-foto="0"><i class="ti ti-photo"></i>Ver as ${b.length} fotos</button>`:``}</div>`}function E(){let e=Object.entries(y.caracteristicas||{}).filter(([,e])=>e.length);return e.length?`
    <div class="block" data-reveal>
      <h2>Características</h2>
      ${e.map(([e,t])=>`<div class="feat-group"><h3>${e}</h3><div class="feat-list">${t.map(e=>`<span><i class="ti ${S(e)}"></i>${e}</span>`).join(``)}</div></div>`).join(``)}
    </div>`:``}function D(){let e=Object.entries(y.ficha||{}).filter(([e])=>![`Quartos`,`Banheiros`,`Vagas`,`Vaga`].includes(e));return e.length?`<div class="block" data-reveal><h2>Ficha técnica</h2><dl class="ficha">${e.map(([e,t])=>C(e,t)).join(``)}</dl></div>`:``}function O(){let e=[y.aluguel?[`Locação mensal`,y.aluguel]:null,...Object.entries(y.valores||{})].filter(Boolean),r=`Olá! Gostaria de agendar uma visita ao imóvel "${y.titulo}"${y.ficha?.Referência?` (ref. ${y.ficha.Referência})`:``}.`;return`
    <aside class="aside">
      <div class="price-card">
        <span class="price-card__label">${y.preco===`Consulte`?`Valor sob consulta`:`Valor de venda`}</span>
        <p class="price-card__value">${y.preco===`Consulte`?`Consulte`:y.preco}</p>
        ${e.length?`<dl class="price-card__rows">${e.map(([e,t])=>C(e,t)).join(``)}</dl>`:`<div style="height:18px"></div>`}
        <a href="${t(r)}" target="_blank" rel="noopener" class="btn btn--gold"><i class="ti ti-calendar-event"></i>Agendar visita</a>
        <a href="${n.telefoneLink}" class="btn btn--ghost"><i class="ti ti-phone"></i>${n.telefone}</a>
      </div>
      <form class="mini-form" id="form-imovel">
        <h3>Nós ligamos para você</h3>
        <p>Deixe seu nome e telefone. Um consultor fala com você sobre este imóvel.</p>
        <input name="nome" placeholder="Seu nome" required autocomplete="name" />
        <input name="telefone" type="tel" placeholder="Seu telefone" required autocomplete="tel" />
        <button class="btn btn--gold" type="submit"><i class="ti ti-brand-whatsapp"></i>Enviar pelo WhatsApp</button>
      </form>
    </aside>`}function k(){let e=y.descricao?.length?y.descricao:[y.resumo].filter(Boolean),n=e.join(` `).length>700,r=`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(y.localCompleto)}`,i={"sao-paulo":`São Paulo`,"praia-campo":`Praia & Campo`,internacional:`Portugal e Miami`}[y.regiao];u(`#detalhe`).innerHTML=`
    <nav class="breadcrumb breadcrumb--dark" aria-label="Você está em">
      <a href="index.html">Início</a><i class="ti ti-chevron-right"></i>
      <a href="imoveis.html?regiao=${y.regiao}">${i}</a><i class="ti ti-chevron-right"></i>
      <span>${y.titulo}</span>
    </nav>
    <div class="detail-head">
      <div>
        <h1 data-split>${y.titulo}</h1>
        <div class="detail-head__loc" data-reveal>
          <span><i class="ti ti-map-pin"></i> ${y.localCompleto}</span>
          <span>${y.tipo}</span>
          ${y.ficha?.Referência?`<span class="detail-head__ref">Ref. ${y.ficha.Referência}</span>`:``}
        </div>
      </div>
      <div class="detail-head__actions" data-reveal>
        <button class="icon-btn" id="compartilhar" aria-label="Copiar link do imóvel"><i class="ti ti-link"></i><span class="icon-btn__tip">Link copiado</span></button>
        <a class="icon-btn" href="${t(`Olá! Tenho interesse no imóvel "${y.titulo}".`)}" target="_blank" rel="noopener" aria-label="Conversar pelo WhatsApp"><i class="ti ti-brand-whatsapp"></i></a>
      </div>
    </div>
    ${T()}
    <div class="detail-grid">
      <div>
        <div class="keyfacts" data-stagger>${w()}</div>
        <div class="block" data-reveal>
          <h2>Sobre o imóvel</h2>
          <div class="desc ${n?`is-clamped`:``}" id="desc">${e.map(e=>`<p>${e}</p>`).join(``)}</div>
          ${n?`<button type="button" class="link-arrow desc-toggle" id="desc-toggle">Ler descrição completa <i class="ti ti-chevron-down"></i></button>`:``}
        </div>
        ${E()}
        ${D()}
        <div class="block" data-reveal>
          <h2>Localização</h2>
          <div class="place-card">
            <i class="ti ti-map-2"></i>
            <div><strong>${y.localCompleto}</strong><span>O endereço exato é informado pelo consultor.</span></div>
            <a href="${r}" target="_blank" rel="noopener" class="btn btn--outline">Ver no mapa</a>
          </div>
        </div>
      </div>
      ${O()}
    </div>`,document.title=`${y.titulo} · Taylor Imóveis`;let a=f.filter(e=>e.regiao===y.regiao&&e.id!==y.id).slice(0,3);u(`#semelhantes`).innerHTML=a.map(e=>c(e)).join(``),u(`#link-semelhantes`).href=`imoveis.html?regiao=${y.regiao}`}function A(){let e=u(`#desc-toggle`);e?.addEventListener(`click`,()=>{let t=u(`#desc`),n=t.classList.contains(`is-clamped`);if(n){let e=t.offsetHeight;t.classList.remove(`is-clamped`),a.from(t,{height:e,duration:.8,ease:`power3.inOut`,clearProps:`height`})}else t.classList.add(`is-clamped`);e.firstChild.textContent=n?`Mostrar menos `:`Ler descrição completa `,e.querySelector(`i`).className=`ti ti-chevron-${n?`up`:`down`}`}),u(`#compartilhar`).addEventListener(`click`,async e=>{let t=e.currentTarget;try{await navigator.clipboard.writeText(location.href)}catch{}t.classList.add(`is-done`),setTimeout(()=>t.classList.remove(`is-done`),1800)}),u(`#form-imovel`).addEventListener(`submit`,e=>{e.preventDefault();let n=e.target,r=`Olá! Meu nome é ${n.nome.value.trim()}. Tenho interesse no imóvel "${y.titulo}". Podem me ligar no ${n.telefone.value.trim()}?`;window.open(t(r),`_blank`,`noopener`)});let n=u(`.lightbox`);u(`#lb-fotos`).innerHTML=b.map((e,t)=>`<div class="swiper-slide"><img src="${e}" alt="${y.titulo}, foto ${t+1}" loading="lazy" /></div>`).join(``);let r=new m(`#lb-swiper`,{modules:[g,_],keyboard:!0,speed:700,navigation:{prevEl:`.lightbox__nav--prev`,nextEl:`.lightbox__nav--next`},on:{slideChange:e=>u(`#lb-contador`).textContent=`${e.activeIndex+1} de ${b.length}`}}),i=e=>{r.slideTo(e,0),u(`#lb-contador`).textContent=`${e+1} de ${b.length}`,n.classList.add(`is-open`),n.setAttribute(`aria-hidden`,`false`),window.__lenis?.stop()},s=()=>{n.classList.remove(`is-open`),n.setAttribute(`aria-hidden`,`true`),window.__lenis?.start()};o(`[data-foto]`).forEach(e=>e.addEventListener(`click`,()=>i(+e.dataset.foto))),u(`.lightbox__close`).addEventListener(`click`,s),document.addEventListener(`keydown`,e=>e.key===`Escape`&&s())}k(),window.__lenis=l({active:{"praia-campo":`praia`,internacional:`intl`}[y.regiao]||`comprar`,solidHeader:!0}),r(),A(),document.fonts.ready.then(()=>{i||a.from([`.topbar`,`.nav`],{y:-30,autoAlpha:0,duration:.9,stagger:.08,ease:`power4.out`}),d()});