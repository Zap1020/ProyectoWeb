/* Componentes compartidos compatibles con apertura directa file:// */
(function (window, document) {
  const P = window.Portfolio = window.Portfolio || {};
  P.data = window.PORTFOLIO_DATA || {};
  if (window.PORTFOLIO_READY) window.PORTFOLIO_READY.then(data => { P.data = data; });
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
    const logo=P.data.logo||{}, profile=P.getProfile();
    const navItems=P.data.navigation||[{label:'Work',href:'pages/work.html'},{label:'About',href:'pages/about.html'},{label:'Contact',href:'pages/contact.html'}];
    const socials=(profile.links||[]).filter(link=>link.label&&link.url&&['artstation','email'].includes(String(link.label).toLowerCase()));
    host.innerHTML=`<a class="brand" href="${base}index.html" aria-label="${P.escapeHTML(logo.name||'Inicio')}, inicio"><span class="brand-mark" aria-hidden="true">${P.escapeHTML(logo.mark||'OT')}</span><span class="brand-copy"><strong>${P.escapeHTML(logo.name||'OMAR TOVAR').toUpperCase()}</strong><small>${P.escapeHTML(profile.role||'CONCEPT ARTIST').toUpperCase()}</small></span></a><button class="nav-toggle" id="nav-toggle" aria-expanded="false" aria-controls="main-nav" aria-label="Abrir navegación">☰</button><nav class="main-nav" id="main-nav" aria-label="Navegación principal">${navItems.map(item=>`<a href="${base}${P.escapeHTML(item.href)}">${P.escapeHTML(item.label)}</a>`).join('')}</nav><div class="header-social">${socials.map(link=>`<a href="${P.escapeHTML(link.url)}" ${link.external?'target="_blank" rel="noopener noreferrer"':''}>${P.escapeHTML(link.label)} ↗</a>`).join('')}</div>`;
    const current=location.pathname.split('/').pop()||'index.html';
    host.querySelectorAll('.main-nav a').forEach(a=>{if(a.getAttribute('href').split('/').pop()===current)a.setAttribute('aria-current','page');});
    const toggle=P.$('#nav-toggle'),nav=P.$('#main-nav');
    toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));nav.classList.toggle('is-open',open);});
  };
  P.renderFooter = function(base='') { const host=P.$('#site-footer'); if(!host)return; host.className='site-footer'; host.innerHTML=`<span>© ${new Date().getFullYear()} Omar Josué Tovar</span><span>Designed with pixels & imagination</span><a href="#main" aria-label="Volver al principio de esta página">Back to top ↑</a>`; };
  P.projectCard = function(project,index=0,base='') {
    const cover=P.resolveAsset(project.cover,base);
    return `<article class="project-card" data-category="${P.escapeHTML(project.category||'')}" style="--card-index:${index%8}"><a href="#project-${P.escapeHTML(project.id)}" data-project-id="${P.escapeHTML(project.id)}" aria-label="Ver proyecto ${P.escapeHTML(project.title)}"><div class="project-thumb"><img src="${P.escapeHTML(cover)}" alt="${P.escapeHTML(project.coverAlt||project.title)}" loading="lazy"><span class="project-number">${String(index+1).padStart(2,'0')}</span></div><div class="project-meta"><h3>${P.escapeHTML(project.title)}</h3><span>${P.escapeHTML(P.categoryLabel(project.category))}</span></div><p class="project-description">${P.escapeHTML(project.shortDescription||project.description)}</p></a></article>`;
  };
  P.openProjectModal = function(project,base='') {
    const root=P.$('#modal-root'); if(!root)return;
    const gallery=(project.gallery||[]).map(src=>`<img src="${P.escapeHTML(P.resolveAsset(src,base))}" alt="${P.escapeHTML(project.title)} — detalle" loading="lazy">`).join('');
    root.innerHTML=`<div class="modal-backdrop" role="presentation"><section class="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><button class="modal-close" type="button" aria-label="Cerrar">CLOSE ✕</button><p class="eyebrow">${P.escapeHTML(P.categoryLabel(project.category))} / ${P.escapeHTML(project.year||'')}</p><h2 id="modal-title">${P.escapeHTML(project.title)}</h2><p>${P.escapeHTML(project.description||'')}</p>${project.projectUrl && /^https?:\/\//i.test(project.projectUrl) ? `<a class="project-external-link" href="${P.escapeHTML(project.projectUrl)}" target="_blank" rel="noopener noreferrer">Visitar proyecto ↗</a>` : ''}<div class="modal-gallery">${gallery}</div><div class="tag-list">${(project.tools||[]).map(t=>`<span class="tag">${P.escapeHTML(t)}</span>`).join('')}</div></section></div>`;
    const close=()=>{root.innerHTML='';document.removeEventListener('keydown',onKey);};
    const onKey=e=>{if(e.key==='Escape')close();};
    root.querySelector('.modal-close').addEventListener('click',close);
    root.querySelector('.modal-backdrop').addEventListener('click',e=>{if(e.target.classList.contains('modal-backdrop'))close();});
    document.addEventListener('keydown',onKey);root.querySelector('.modal-close').focus();
  };
  P.initPixelScene = function(){
    const stage=document.querySelector('.studio-stage');
    const boxes={'.hotspot-screen':{x:644,y:424,w:272,h:232},'.hotspot-frame':{x:1276.5,y:344,w:147,h:187},'.hotspot-phone':{x:942,y:520,w:120,h:96}};
    const placeHotspots=()=>{if(!stage)return;const width=stage.clientWidth,height=stage.clientHeight,scale=Math.max(width/1600,height/900),offsetX=(width-1600*scale)/2,offsetY=(height-900*scale)/2;Object.entries(boxes).forEach(([selector,b])=>{const h=stage.querySelector(selector);if(!h)return;h.style.left=`${offsetX+b.x*scale}px`;h.style.top=`${offsetY+b.y*scale}px`;h.style.width=`${b.w*scale}px`;h.style.height=`${b.h*scale}px`;});};
    placeHotspots();window.addEventListener('resize',placeHotspots,{passive:true});if(stage&&'ResizeObserver'in window)new ResizeObserver(placeHotspots).observe(stage);
    document.querySelectorAll('.hotspot').forEach(h=>{h.addEventListener('pointerenter',()=>h.dataset.active='true');h.addEventListener('pointerleave',()=>delete h.dataset.active);h.addEventListener('focus',()=>h.dataset.active='true');h.addEventListener('blur',()=>delete h.dataset.active);});
    const scene=document.querySelector('.studio-art');if(scene&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){let frame=0;document.addEventListener('pointermove',event=>{if(frame)cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{const x=event.clientX/window.innerWidth-.5,y=event.clientY/window.innerHeight-.5;scene.style.transform=`scale(1.025) translate(${x*-9}px,${y*-7}px)`;frame=0;});},{passive:true});document.addEventListener('pointerleave',event=>{if(!event.relatedTarget)scene.style.transform='';});window.addEventListener('blur',()=>{scene.style.transform='';});}
  };})(window, document);
