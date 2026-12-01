import fetch from "node-fetch";

export async function generarDescripcion(req, res) {
  const { nombre, carrera, semestre, temas, area, rating, totalClases } = req.body;
  if (typeof nombre !== "string" || !nombre.trim()) {
    return res.status(400).json({ error: "El campo nombre es obligatorio" });
  }

  const apiKey = process.env.IA_KEY;
  if (!apiKey) return res.status(503).json({ error: "La generación automática todavía no está configurada" });

  const model = process.env.IA_MODEL || "gemini-3.5-flash-lite";
  const url = "https://generativelanguage.googleapis.com/v1beta/models/" + encodeURIComponent(model) + ":generateContent";
  const datos = JSON.stringify({ nombre, carrera, semestre, temas, area, rating, totalClases });
  try {
    const response = await fetch(url, {
      method: "POST",
      signal: AbortSignal.timeout(8000),
      headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text:
          "Escribe una descripción académica breve, de una o dos oraciones y en tercera persona. " +
          "Usa exclusivamente los datos proporcionados. Omite información vacía y, si no hay sesiones, evita hablar de experiencia o calificaciones."
        }] },
        contents: [{ parts: [{ text: datos }] }],
        generationConfig: {
          maxOutputTokens: 512,
          responseMimeType: "application/json",
          responseSchema: {
            type: "OBJECT",
            properties: { descripcion: { type: "STRING" } },
            required: ["descripcion"],
          },
        },
      }),
    });

    if (!response.ok) {
      console.warn("Gemini rechazó la solicitud de descripción", { status: response.status });
      return res.status(503).json({ error: "La generación automática no está disponible" });
    }

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.find((part) => !part.thought && part.text)?.text;
    const description = JSON.parse(text || "{}").descripcion;
    if (typeof description !== "string" || !description.trim()) {
      return res.status(503).json({ error: "La generación automática no devolvió una descripción" });
    }
    return res.json({ descripcion: description.trim() });
  } catch (error) {
    console.warn("No se completó la generación de descripción", { type: error.name });
    return res.status(503).json({ error: "La generación automática no está disponible" });
  }
}
