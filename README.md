# Portafolio — Omar Tovar

## Ejecutar en local
Los datos se cargan desde archivos JSON con `fetch()`. No abras `index.html` directamente con `file://`. Abre la carpeta en Visual Studio Code y ejecuta **Open with Live Server**, o inicia un servidor estático desde la raíz.

## Editar contenido
- `data/projects.json`: proyectos, descripciones, imágenes, herramientas y enlaces externos (`projectUrl`).
- `data/categories.json`: categorías disponibles en Work.
- `data/profile.json`: información, retrato, habilidades y enlaces de About/Contact.
- `data/navigation.json`: enlaces de navegación.
- `data/logo.json`: nombre, marca y recursos del logotipo.

`data/data-loader.js` carga los JSON y `js/shared.js` ofrece los datos al resto de la web.
