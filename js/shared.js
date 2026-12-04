/* Componentes compartidos compatibles con apertura directa file:// */
(function (window, document) {
  const P = window.Portfolio = window.Portfolio || {};
  P.data = window.PORTFOLIO_DATA || {};
  P.$ = (selector, scope=document) => scope.querySelector(selector);
  P.escapeHTML = (value='') => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  P.resolveAsset = (src, base='') => {
    if (!src) return '';
    if (/^(https?:)?\/\//i.test(src) || /^(data:|blob:)/i.test(src)) return src;
    return `${base}${src}`;
  };
  P.getProjects = () => Array.isArray(P.data.projects) ? P.data.projects : [];
  P.categoryLabel = value => ({'character design':'Character Design','ilustraciones':'Ilustraciones','pixel art':'Pixel Art','ediciones':'Ediciones','modelado y esculpido':'Modelado y Esculpido','paginas web':'Páginas Web','juegos publicados':'Juegos Publicados'}[String(value||'').toLowerCase()] || value);
  P.getProfile = () => P.data.profile || {};
  P.renderHeader = function(base='') {
    const host=P.$('#site-header'); if(!host) return;
    host.className='site-header';
    host.innerHTML=`<a class="brand" href="${base}index.html" aria-label="Omar Tovar, inicio"><span class="brand-mark" aria-hidden="true">OT</span><span class="brand-copy"><strong>OMAR TOVAR</strong><small>CONCEPT ARTIST</small></span></a><button class="nav-toggle" id="nav-toggle" aria-expanded="false" aria-controls="main-nav" aria-label="Abrir navegación">☰</button><nav class="main-nav" id="main-nav" aria-label="Navegación principal"><a href="${base}pages/work.html">Work</a><a href="${base}pages/about.html">About</a><a href="${base}pages/contact.html">Contact</a></nav><div class="header-social"><a href="https://www.artstation.com/" target="_blank" rel="noreferrer">ArtStation ↗</a><a href="mailto:hola@ejemplo.com">Email ↗</a></div>`;
    const current=location.pathname.split('/').pop()||'index.html';
    host.querySelectorAll('.main-nav a').forEach(a=>{if(a.getAttribute('href').split('/').pop()===current)a.setAttribute('aria-current','page');});
    const toggle=P.$('#nav-toggle'), nav=P.$('#main-nav');
    toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));nav.classList.toggle('is-open',open);});
  };
  P.renderFooter = function(base='') { const host=P.$('#site-footer'); if(!host)return; host.className='site-footer'; host.innerHTML=`<span>© ${new Date().getFullYear()} Omar Josué Tovar</span><span>Designed with pixels & imagination</span><a href="#main" aria-label="Volver al principio de esta página">Back to top ↑</a>`; };
  P.projectCard = function(project,index=0,base='') {
    const cover=P.resolveAsset(project.cover,base);
    return `<article class="project-card" style="--card-index:${index%8}"><a href="#project-${P.escapeHTML(project.id)}" data-project-id="${P.escapeHTML(project.id)}" aria-label="Ver proyecto ${P.escapeHTML(project.title)}"><div class="project-thumb"><img src="${P.escapeHTML(cover)}" alt="${P.escapeHTML(project.coverAlt||project.title)}" loading="lazy"><span class="project-number">${String(index+1).padStart(2,'0')}</span></div><div class="project-meta"><h3>${P.escapeHTML(project.title)}</h3><span>${P.escapeHTML(P.categoryLabel(project.category))}</span></div><p class="project-description">${P.escapeHTML(project.shortDescription||project.description)}</p></a></article>`;
  };
  P.openProjectModal = function(project,base='') {
    const root=P.$('#modal-root'); if(!root)return;
    const gallery=(project.gallery||[]).map(src=>`<img src="${P.escapeHTML(P.resolveAsset(src,base))}" alt="${P.escapeHTML(project.title)} — detalle" loading="lazy">`).join('');
    root.innerHTML=`<div class="modal-backdrop" role="presentation"><section class="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><button class="modal-close" type="button" aria-label="Cerrar">CLOSE ✕</button><p class="eyebrow">${P.escapeHTML(P.categoryLabel(project.category))} / ${P.escapeHTML(project.year||'')}</p><h2 id="modal-title">${P.escapeHTML(project.title)}</h2><p>${P.escapeHTML(project.description||'')}</p><div class="modal-gallery">${gallery}</div><div class="tag-list">${(project.tools||[]).map(t=>`<span class="tag">${P.escapeHTML(t)}</span>`).join('')}</div></section></div>`;
    const close=()=>{root.innerHTML='';document.removeEventListener('keydown',onKey);};
    const onKey=e=>{if(e.key==='Escape')close();};
    root.querySelector('.modal-close').addEventListener('click',close);
    root.querySelector('.modal-backdrop').addEventListener('click',e=>{if(e.target.classList.contains('modal-backdrop'))close();});
    document.addEventListener('keydown',onKey);root.querySelector('.modal-close').focus();
  };
  P.initPixelScene = function(){
    document.querySelectorAll('.hotspot').forEach(h=>{
      h.addEventListener('pointerenter',()=>h.dataset.active='true');
      h.addEventListener('pointerleave',()=>delete h.dataset.active);
      h.addEventListener('focus',()=>h.dataset.active='true');
      h.addEventListener('blur',()=>delete h.dataset.active);
    });
    const scene=document.querySelector('.studio-art');
    if(scene && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
      let frame=0;
      document.addEventListener('pointermove',event=>{
        if(frame) cancelAnimationFrame(frame);
        frame=requestAnimationFrame(()=>{
          const x=(event.clientX/window.innerWidth)-.5;
          const y=(event.clientY/window.innerHeight)-.5;
          scene.style.transform=`scale(1.025) translate(${x*-9}px,${y*-7}px)`;
          frame=0;
        });
      },{passive:true});
      document.addEventListener('pointerleave',event=>{
        if(!event.relatedTarget) scene.style.transform='';
      });
      window.addEventListener('blur',()=>{scene.style.transform='';});
    }
  };})(window, document);
