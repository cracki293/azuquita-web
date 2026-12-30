# Azuquita — preparación de backend seguro

## Estado
El panel antiguo basado en un Fine-grained GitHub token guardado en el navegador se ha deshabilitado. No volver a introducir ese token en una página web.

## Arquitectura preparada
- Sitio estático servido por Cloudflare Workers Static Assets.
- API de administración en `worker.js`.
- Cookie de sesión HttpOnly, Secure y SameSite=Strict.
- Token de GitHub únicamente como secreto del Worker.
- El token de GitHub debe limitarse al repositorio `cracki293/azuquita-web` y permiso Contents: Read and write.
- El catálogo se guarda en `data/menu.json`.

## Configuración pendiente en una cuenta Cloudflare autorizada
1. Crear un Worker llamado `azuquita-admin` y desplegar este proyecto desde GitHub.
2. Configurar secrets: `ADMIN_PASSWORD`, `SESSION_SECRET`, `GITHUB_TOKEN`.
3. Usar una contraseña administrativa larga, única y no reutilizada. Generar SESSION_SECRET aleatorio de al menos 32 bytes.
4. Crear una regla WAF de rate limiting para `POST /api/admin/login` (por ejemplo, 5 intentos por minuto por IP; ajustar según capacidades disponibles).
5. Probar login, lectura y guardado del catálogo antes de habilitar el panel.
6. Confirmar que el sitio y API se sirven bajo el mismo origen HTTPS.

## Seguridad y privacidad
- No guardar datos de tarjetas ni aceptar pagos en esta versión.
- No recopilar más datos personales de los necesarios para gestionar un pedido.
- No registrar direcciones ni nombres de clientes en logs.
- Publicar aviso de privacidad y confirmar con el titular del negocio quién es responsable del tratamiento de datos personales antes de activar pedidos.
- El número de WhatsApp de pedidos confirmado por el usuario es 52 999 739 0387.
- No habilitar pedidos a domicilio hasta que el negocio confirme cobertura, costos y condiciones.

## Limitaciones
El Worker queda preparado pero NO está desplegado ni tiene secretos configurados. El panel permanece deshabilitado hasta completar esa configuración. No declarar el sitio listo para producción antes de probarlo.
