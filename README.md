# Portafolio Concept Art — Omar Josué Tovar

Sitio multipágina construido con HTML5, CSS3 y JavaScript Vanilla (módulos ES). Los datos iniciales se cargan desde JSON y la capa de servicios permite cambiar posteriormente a API REST.

## Ejecutar localmente

No abras los HTML con `file://`: `fetch()` y los módulos ES requieren un servidor HTTP.

Desde la carpeta raíz del proyecto:

```bash
python -m http.server 8000
```

Abre `http://localhost:8000`.

## Páginas
- `index.html`: home / estudio interactivo.
- `pages/work.html`: proyectos, filtros y modal de detalle.
- `pages/about.html`: perfil, habilidades y herramientas.
- `pages/contact.html`: formulario validado y enlaces.

## Datos de prueba
- `data/projects.json`
- `data/profile.json`
- `data/categories.json`
- `data/logo.json`
- `data/navigation.json`

Los textos, enlaces, imágenes y datos del perfil son placeholders. Sustitúyelos por contenido propio antes de publicar. El correo `hola@ejemplo.com` y los enlaces sociales son demostrativos.

## Cambiar JSON por API
En `js/services/api.js`, cambia:

```js
DATA_SOURCE: "json"
```

por:

```js
DATA_SOURCE: "api"
```

Actualiza `BASE_URL` y los endpoints usados en `project-service.js`, `profile-service.js` y `logo-service.js`. Mantén el contrato de datos que consumen las páginas o adapta el mapeo dentro de cada servicio.

## Formulario
El formulario valida los campos y prepara un `mailto:` como fallback. Para recepción real, conecta un endpoint seguro en `js/pages/contact.js` con `api.post("/contact", payload)`. No coloques secretos ni claves privadas en JavaScript del navegador.

## Tipografías
Consulta `assets/fonts/README.txt`. Se han preparado las referencias CSS para Play Bold, Pixelion, Megapixel y Punto Bold. Añade los archivos de fuente licenciados para activar las tipografías exactas.

## Personalización recomendada
1. Reemplaza las ilustraciones SVG de `assets/images/` por tus piezas finales.
2. Sustituye el retrato placeholder.
3. Actualiza `data/projects.json` y `data/profile.json`.
4. Actualiza correo, ArtStation y redes en `data/profile.json` y `js/components/header.js`.
5. Revisa textos, años y categorías.
