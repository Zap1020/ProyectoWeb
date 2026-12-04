// Inicio: bienvenida breve y accesos interactivos al estudio.
(function(){
  const P=window.Portfolio;
  P.renderHeader('');
  P.initPixelScene();
  const overlay=P.$('#welcome-overlay'), accept=P.$('#welcome-accept');
  if(overlay && accept){
    accept.addEventListener('click',()=>{
      overlay.classList.add('is-dismissed');
      overlay.setAttribute('aria-hidden','true');
      const firstHotspot=P.$('.hotspot-screen');
      if(firstHotspot) firstHotspot.focus({preventScroll:true});
    });
    accept.focus({preventScroll:true});
  }
  const host=P.$('#featured-projects');
  if(host){
    const featured=P.getProjects().filter(p=>p.featured).slice(0,3);
    host.innerHTML=featured.map((p,i)=>P.projectCard(p,i,'')).join('');
  }
})();
