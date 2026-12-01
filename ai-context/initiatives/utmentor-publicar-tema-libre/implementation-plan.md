# Implementación y verificación

1. Usar un valor explícito para «Tema libre» en el selector y conservar el valor nulo en la disponibilidad publicada.
2. Comprobar que el asesor tenga temas guardados. Mostrar un aviso junto al campo con un enlace morado que abra Mis temas sin descartar el borrador. Aplicar la misma validación en el servidor.
3. Si se aprueba corregir el flujo de reserva completo, agregar el campo opcional a las inscripciones y validar que la selección pertenezca al asesor. Mostrar el tema guardado en el detalle de la reserva.
4. Probar en 8181 una cuenta sin temas, otra con temas y el flujo de tema fijo. Si se corrige la reserva, comprobar el tema elegido después de recargar. Actualizar el PR hacia `Dev` tras la implementación.

## Verificación en 8181

- Una cuenta ficticia sin temas mostró el aviso y la acción «Ir a Perfil y temas». La API devolvió HTTP 400 con el mismo motivo.
- Tras guardar el primer tema, fecha y horario siguieron en el formulario. El horario se publicó como «Tema libre» con el tema nulo en la base de datos.
- También se publicó un horario grupal de cuatro personas con tema fijo. Se verificaron los registros y se retiraron los datos de prueba.
