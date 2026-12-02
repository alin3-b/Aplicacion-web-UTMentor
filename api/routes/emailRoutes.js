// api/routes/emailRoutes.js
import express from "express";
import { correoRecuperacionConfigurado, enviarCorreoRecuperacion } from "../controllers/emailSender.js";
import { crearTokenRecuperacion, descartarTokenRecuperacion } from "../models/recuperacionMySQL.js";

const router = express.Router();

/**
 * @swagger
 * /api/email/recuperar-password:
 *   post:
 *     summary: Enviar correo de recuperación de contraseña
 *     tags: [Email]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 description: Correo electrónico del usuario
 *     responses:
 *       200:
 *         description: Solicitud aceptada con respuesta genérica
 *       400:
 *         description: Email no proporcionado o formato inválido
 *       503:
 *         description: Recuperación de contraseña no configurada
 *       500:
 *         description: Error interno al procesar la solicitud
 */
const origenLocal = /^http:\/\/(?:localhost|127\.0\.0\.1):(?:8080|8180|8181)$/;
const respuestaSolicitud = {
  success: true,
  message: "Si existe una cuenta con ese correo, recibirás un enlace de recuperación.",
};

function frontendRecuperacion(req) {
  if (process.env.NODE_ENV !== "production") {
    const origin = req.get("Origin");
    if (origenLocal.test(origin || "")) return origin;
    const localHost = "http://" + req.get("Host");
    if (origenLocal.test(localHost)) return localHost;
  }

  if (!process.env.FRONTEND_URL) {
    return process.env.NODE_ENV === "production" ? null : "http://localhost:8180";
  }

  const configured = new URL(process.env.FRONTEND_URL);
  return configured.protocol === "https:" || origenLocal.test(configured.origin)
    ? configured.origin
    : null;
}

router.post("/recuperar-password", async (req, res) => {
  const correo = typeof req.body.email === "string" ? req.body.email.trim() : "";
  if (correo.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
    return res.status(400).json({ success: false, message: "Ingresa un correo electrónico válido." });
  }

  try {
    const frontend = frontendRecuperacion(req);
    if (!frontend || !correoRecuperacionConfigurado()) {
      return res.status(503).json({ success: false, message: "La recuperación por correo no está disponible." });
    }

    const recuperacion = await crearTokenRecuperacion(correo);
    if (!recuperacion) return res.json(respuestaSolicitud);

    const url = new URL("/cambio-contrasena", frontend);
    url.hash = new URLSearchParams({ token: recuperacion.token }).toString();
    // Responder antes del envío evita revelar si la cuenta existe por la espera de SMTP.
    res.json(respuestaSolicitud);
    const resultado = await enviarCorreoRecuperacion(recuperacion.correo, url.href);
    if (!resultado.success) await descartarTokenRecuperacion(recuperacion.token);
  } catch (error) {
    console.error("Falló la solicitud de recuperación", { code: error.code });
    if (!res.headersSent) {
      return res.status(500).json({ success: false, message: "No se pudo procesar la solicitud." });
    }
  }
});

export default router;
