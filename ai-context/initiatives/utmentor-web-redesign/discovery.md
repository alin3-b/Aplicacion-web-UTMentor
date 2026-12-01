# Rediseño web de UTMentor

Base de código: rama `Dev`. Referencia visual: el archivo compartido [UTMentor · Web App & Prototype](https://www.figma.com/design/bnOpRDSgSvUuj1Gk2RdNPh/UTMentor-%C2%B7-Web-App---Prototype?node-id=19-152), incluidas las pantallas públicas, autenticación, 09A–09C, 10A–10E y el estándar tipográfico de Componentes.

El sitio se sirve con Nginx y sus pantallas se actualizan con HTML, CSS y módulos JavaScript. Las plantillas y servicios existentes ya conectan búsqueda, disponibilidad, perfiles, reservas, calificaciones, favoritos y pago. La búsqueda y las métricas deben seguir reflejando la base de datos de cada entorno.

## Controles de la aplicación por representar en Figma

- Explorar y reservar: intervalo de hora, opciones adicionales de búsqueda, estado de cupo y detalles de una reserva.
- Asesor: disponibilidad por semana, tema libre, modalidad «Cualquiera», tipo de sesión y cupo grupal. El detalle permite consultar a los estudiantes inscritos.
- Asesorado: siguiente semana, acción «Omitir» al calificar, eliminar foto y cambiar contraseña desde el perfil.
- Perfil público: generación automática de la descripción y sus estados de carga y error. Donaciones: formulario real de Stripe y sus estados de pago.

El comentario de calificación y «Sobre mí» del asesorado están en Figma. La versión web actual no ofrece edición de esos campos en sus respectivos formularios.

## Revisión de la portada

En «01 · Prototipo completo», el marco «02 · Principal» muestra Preguntas frecuentes en la cabecera, el registro de ambos roles alineado a la izquierda, las métricas distribuidas en una fila y los testimonios sobre fondo blanco. Las cuatro preguntas aparecen en una sola columna con las respuestas visibles. Los valores del prototipo son ilustrativos.
