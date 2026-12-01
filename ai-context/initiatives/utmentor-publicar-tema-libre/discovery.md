# Disponibilidad con Tema libre

- El selector obligatorio usa un valor vacío para «Tema libre». La validación nativa bloquea el formulario antes de llamar a la API. Se reprodujo en 8181 con un asesor que tiene cuatro temas.
- El perfil público muestra los temas del asesor y envía el que se elige al reservar. El servidor ignora ese dato y la inscripción carece de un campo para conservarlo.
