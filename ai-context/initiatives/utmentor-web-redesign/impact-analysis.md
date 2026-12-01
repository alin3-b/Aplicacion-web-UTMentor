# Impacto del rediseño

La capa compartida introduce Inter, la escala tipográfica de Componentes, superficies claras, variantes de botones y un foco visible. El degradado de los botones primarios se oscurece para mantener legible el texto blanco. Se reutilizan los archivos de marca de la app y las fotos disponibles para cada perfil.

Los dos paneles comparten la cabecera y la estructura lateral. Los contadores leen los datos existentes. El control para eliminar cuenta se ubica dentro de Perfil y conserva la confirmación.

Los formularios, métodos de autenticación, rutas, payloads y reglas de backend existentes conservan su contrato. El selector visual de donación actualiza el monto del flujo existente de Stripe. La rama no añade migraciones ni modifica el prototipo de Figma.

La ejecución local usa el frontend de la rama en el puerto 8181 con la API y MySQL del entorno de datos ficticios. El almacenamiento de imágenes y los servicios externos se validan por separado.

El menú de las pantallas públicas lleva a la sección de preguntas de la portada. El acceso a Políticas y privacidad permanece en el pie y en los términos de registro. Los enlaces a Registro preseleccionan el rol correspondiente y el visitante puede cambiarlo. Los números de Resultados y confianza se toman de la API y el carrusel conserva sus fotos y testimonios.
