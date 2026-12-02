// api/controllers/authController.js
import { mysqlPool } from "../config/db.js";
import { cambiarPasswordConToken } from "../models/recuperacionMySQL.js";
import { generarToken } from "../utils/jwt.js";
import bcrypt from "bcryptjs";

/**
 * Inicia sesión de un usuario.
 * Verifica correo, contraseña y genera JWT.
 */
export async function login(req, res) {
    const { correo, password } = req.body;

    if (!correo || !password) {
        return res.status(400).json({ error: "Correo y contraseña requeridos" });
    }

    try {
        const [rows] = await mysqlPool.query(
            "SELECT * FROM usuarios WHERE correo = ? LIMIT 1",
            [correo]
        );

        if (!rows || rows.length === 0) {
            return res.status(400).json({ error: "Correo o contraseña incorrectos" });
        }

        const usuario = rows[0];

        // comparar password con password_hash
        const esValido = await bcrypt.compare(password, usuario.password_hash);

        if (!esValido) {
            return res.status(400).json({ error: "Correo o contraseña incorrectos" });
        }

        // generar JWT
        const token = generarToken({
            id: usuario.id_usuario,
            rol: usuario.rol,
        });

        // opcional: devolver también el token como header
        res.setHeader("Authorization", `Bearer ${token}`);

        return res.json({
            mensaje: "Login exitoso",
            token,
            usuario: {
                id: usuario.id_usuario,
                nombre: usuario.nombre_completo,
                rol: usuario.rol,
            },
        });
    } catch (err) {
        console.error("Error en login:", err);
        res.status(500).json({ error: "Error interno del servidor" });
    }
}

export async function resetPassword(req, res) {
  const { token, password } = req.body;
  const enlaceInvalido = { error: "El enlace es inválido, caducó o ya se usó. Solicita uno nuevo." };
  if (typeof token !== "string" || !/^[A-Za-z0-9_-]{43}$/.test(token)) {
    return res.status(400).json(enlaceInvalido);
  }
  if (typeof password !== "string" || password.length < 8 || Buffer.byteLength(password, "utf8") > 72 ||
      !/[A-ZÁÉÍÓÚÑ]/.test(password) || !/[a-záéíóúñ]/.test(password) ||
      !/\d/.test(password) || !/[^A-Za-z0-9ÁÉÍÓÚÑáéíóúñ\s]/.test(password)) {
    return res.status(400).json({ error: "Usa al menos 8 caracteres con mayúscula, minúscula, número y símbolo, sin exceder 72 bytes." });
  }

  try {
    if (!await cambiarPasswordConToken(token, password)) return res.status(400).json(enlaceInvalido);
    return res.json({ message: "Contraseña actualizada correctamente" });
  } catch (error) {
    console.error("Falló el restablecimiento de contraseña", { code: error.code });
    return res.status(500).json({ error: "No se pudo completar el cambio de contraseña." });
  }
}
