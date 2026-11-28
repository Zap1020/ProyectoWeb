# Portafolio Concept Art — modo local sin servidor

## Abrir el proyecto
1. Descomprime la carpeta completa.
2. Abre `index.html` con doble clic.
3. Navega a Work, About y Contact desde el menú.

Esta versión está adaptada para ejecutarse directamente con `file://`: no utiliza módulos ES, `fetch()` ni lecturas de JSON en tiempo de ejecución. Los datos locales se cargan desde `data/local-data.js`, un script clásico que el navegador sí puede abrir desde disco.

## Agregar o editar proyectos
Edita `data/local-data.js`. Busca `"projects"` y agrega objetos al arreglo. Conserva comas entre objetos y usa comillas dobles para las propiedades y textos. Las URL públicas de Supabase Storage pueden pegarse directamente en `cover` y `gallery`.

Ejemplo de imagen: `https://TU-PROYECTO.supabase.co/storage/v1/object/public/Proyectos/mi-render.jpg`

`data/projects.json` se conserva como copia de datos en formato JSON para futuras integraciones con API/hosting, pero el navegador no puede leer ese archivo con `fetch()` cuando se abre con `file://`. Para el modo local, la fuente activa es `data/local-data.js`.

## Supabase
Las imágenes públicas de Supabase Storage se cargan como imágenes remotas mediante `img src`; no hace falta conectar una API para mostrarlas. El bucket debe permitir lectura pública o utilizar URLs firmadas vigentes. Nunca coloques claves `service_role` en archivos del frontend.

## Arquitectura
- `data/local-data.js`: datos locales compatibles con `file://`.
- `js/shared.js`: componentes y utilidades reutilizables.
- `js/pages/*.js`: lógica específica de cada página.
- `css/*.css`: estilos compartidos y por página.
- `data/*.json`: placeholders JSON conservados para futura integración dinámica.

## Limitación importante
No es posible cargar automáticamente un archivo `.json` local usando `fetch()` desde `file://` en los navegadores modernos. Por eso esta versión usa un archivo JavaScript de datos. Si más adelante se publica en un hosting, se puede volver a activar la lectura de JSON/API mediante un servicio.
