# Implementación y verificación

1. Ajustar las pantallas de acceso y registro con los componentes públicos y comprobar el teclado, el contraste de botones y la distribución en móvil y escritorio.
2. Unificar la presentación de los paneles de asesor y asesorado. Verificar el pie y la acción de favoritos en el perfil público con y sin sesión.
3. Sustituir el selector semanal de publicación por un calendario. Aclarar modalidad y área, y enlazar la creación de temas al editor del perfil. Separar el borrador de la confirmación del horario publicado.
4. Validar fechas y empalmes en el backend. Probar una fecha futura fuera de la semana actual, una fecha pasada, un empalme y la baja de un horario ficticio.
5. Actualizar la integración con Gemini y comprobar el modo alternativo del perfil. Verificar la generación real cuando esté disponible una nueva clave.
6. Comprobar con un buzón de pruebas que los enlaces mantienen los puertos 8181 y 8080. Verificar que una contraseña débil, un token vencido y el uso repetido de un token fallan, y que el nuevo acceso funciona con una cuenta desechable. Configurar credenciales SMTP rotadas para entregar correos reales.
7. Enviar los cambios mediante PR hacia `Dev`.

## Verificación local

- Se revisaron el acceso a 390 y 2560 px, registro, ambos roles, modalidad flexible, acceso a Mis temas y perfil público con y sin sesión.
- La API permitió publicar a 90 días y colocar un horario contiguo. Rechazó fechas pasadas, publicaciones simultáneas que se empalmaban y solicitudes sin sesión. Los registros de prueba se cancelaron.
- Con un servidor SMTP simulado, se verificaron los enlaces para 8181 y 8080, el hash almacenado, la caducidad y el uso único ante dos intentos concurrentes. En 8181, la página de devolución respondió HTTP 200 y se sirvió sin caché.
- La entrega de correo real y las descripciones de Gemini quedan pendientes de las credenciales nuevas. La descripción basada en el perfil ya se muestra en ausencia de Gemini.
