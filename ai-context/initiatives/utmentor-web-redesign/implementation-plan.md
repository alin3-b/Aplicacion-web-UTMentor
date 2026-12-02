# Implementación y verificación

1. Crear `codex/utmentor-figma-redesign` desde la rama `Dev`.
2. Aplicar los estilos de Figma a las pantallas públicas y de autenticación. Mantener identificadores, formularios y enlaces existentes.
3. Adaptar navegación, tarjetas, métricas, modales y formularios de ambos roles sin cambiar los contratos del backend.
4. Verificar en local las páginas, fuentes y API. Recorrer desde cuentas ficticias inicio de sesión, semana anterior y siguiente, detalle, filtros, paginación, perfil público, calificaciones, favoritos, perfil y formulario del asesor con cupo grupal. Revisar el buscador público y el panel a 390 px.
5. Enviar los cambios mediante PR hacia `Dev`.

## Resultado de la revisión

Respondieron las diez páginas, los estilos, Inter y los endpoints públicos de exploración y métricas. MySQL respondió correctamente. Se observaron en el navegador los formularios y modales sin confirmar bajas ni pagos. La descripción automática del perfil público devolvió un error del proveedor en el entorno local. Quedaron pendientes pruebas del envío de correo, carga de imagen y confirmación de pago.

Se verificaron la navegación hacia Preguntas frecuentes desde el menú móvil y desde Registro, las cuatro respuestas visibles, la alineación del registro de ambos roles, la selección inicial «Ambos» y el funcionamiento del carrusel con teclado. La portada mostró las cuatro métricas reales en una fila en escritorio y las respuestas sin desbordamiento a 390 px.
