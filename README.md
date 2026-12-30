# Azuquita Casa de Café

Sitio web estático con catálogo y preparación de pedidos por WhatsApp.

## Estado de seguridad
- El panel antiguo que almacenaba un token de GitHub en el navegador fue retirado.
- La página `admin.html` permanece deshabilitada hasta desplegar y configurar el backend Cloudflare.
- No se deben introducir tokens personales de GitHub en el navegador.
- El Worker requiere los secretos `ADMIN_PASSWORD`, `SESSION_SECRET` y `GITHUB_TOKEN`. Consulta `CLOUDFLARE-SETUP.md`.

## Pedidos
- Los pedidos se preparan y envían por WhatsApp al número configurado.
- No hay pagos en línea ni confirmación automática.
- Solo se ofrece recoger en el local en el flujo actual. No se solicitan direcciones ni se promete entrega a domicilio.

## Datos comerciales
El menú, los precios, horarios, dirección y medios de contacto visibles deben ser revisados y autorizados por el titular del negocio antes de publicar. Los precios identificados como Rappi pueden diferir de los precios en local.

## Desarrollo
Frontend: HTML, CSS y JavaScript. Backend de administración preparado para Cloudflare Workers y GitHub Contents API.
