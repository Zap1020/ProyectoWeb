// Carga datos desde JSON. Ejecuta el proyecto con Live Server o un servidor estático.
(function(){
  "use strict";
  const base=new URL("./",document.currentScript.src);
  const files={projects:"projects.json",categories:"categories.json",profile:"profile.json",logo:"logo.json",navigation:"navigation.json"};
  window.PORTFOLIO_READY=Promise.all(Object.entries(files).map(async ([key,file])=>{
    const response=await fetch(new URL(file,base));
    if(!response.ok) throw new Error(`No se pudo cargar data/${file} (${response.status})`);
    return [key,await response.json()];
  })).then(entries=>{window.PORTFOLIO_DATA=Object.fromEntries(entries);return window.PORTFOLIO_DATA;}).catch(error=>{console.error("Error cargando los datos del portafolio:",error);throw error;});
})();
