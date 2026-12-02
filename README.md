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


## Formulario de contacto — Web3Forms (plan gratuito)

1. Crea un formulario y verifica tu correo en https://web3forms.com/.
2. Copia el Access Key que Web3Forms te entrega.
3. Pégalo en `js/config/web3forms-config.js`, reemplazando `PEGA_AQUI_TU_WEB3FORMS_ACCESS_KEY`.
4. En el dashboard de Web3Forms, abre ese formulario y activa **hCaptcha** como protección anti-spam.
5. Abre `index.html` o `pages/contact.html` directamente y prueba el formulario con conexión a Internet.

La integración utiliza el endpoint `https://api.web3forms.com/submit` desde el navegador, el formato JSON y el token hCaptcha. También conserva el honeypot `botcheck`, validación HTML, límites de longitud y bloqueo del botón durante el envío.

**Plan gratuito:** Web3Forms muestra actualmente 250 envíos mensuales, protección anti-spam avanzada e integración hCaptcha en Free. reCAPTCHA v3, Cloudflare Turnstile, restricción de dominios, archivos adjuntos y webhooks figuran como funciones de pago. Consulta siempre el pricing vigente.

**Seguridad:** el Access Key de Web3Forms es una clave pública de formulario, no una contraseña. No pongas aquí claves secretas, credenciales de Supabase ni `service_role`. La protección principal del CAPTCHA debe activarse también en el dashboard; añadir el widget visual por sí solo no obliga al servidor a rechazar envíos sin CAPTCHA. El honeypot es una capa secundaria, no reemplaza hCaptcha.

El envío necesita Internet y el formulario no puede enviar mensajes si se abre sin conexión. Si el CAPTCHA no aparece al abrir el sitio con `file://`, prueba desde otro navegador o con un servidor local para diagnosticar el proveedor del widget; no se debe quitar la validación del token para “arreglarlo”.
