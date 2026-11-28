// JavaScript clásico: compatible con apertura directa mediante file://
(function(){const P=window.Portfolio;P.renderHeader('');P.renderFooter('');P.initPixelScene();const host=P.$('#featured-projects');if(host){const featured=P.getProjects().filter(p=>p.featured).slice(0,3);host.innerHTML=featured.map((p,i)=>P.projectCard(p,i,'')).join('');}})();
