import { createHash, randomBytes } from "node:crypto";
import bcrypt from "bcryptjs";
import { mysqlPool } from "../config/db.js";

const hashToken = (token) => createHash("sha256").update(token).digest("hex");

export async function crearTokenRecuperacion(correo) {
  const token = randomBytes(32).toString("base64url");
  const conn = await mysqlPool.getConnection();
  try {
    await conn.beginTransaction();
    const [[usuario]] = await conn.query(
      "SELECT id_usuario, correo FROM usuarios WHERE correo = ? AND es_activo = TRUE FOR UPDATE",
      [correo]
    );
    if (!usuario) {
      await conn.commit();
      return null;
    }

    const id = usuario.id_usuario;
    const [[reciente]] = await conn.query(
      `SELECT 1 FROM tokens_recuperacion
       WHERE fk_usuario = ? AND fecha_expiracion > DATE_ADD(UTC_TIMESTAMP(), INTERVAL 29 MINUTE)
       LIMIT 1`,
      [id]
    );
    if (reciente) {
      await conn.commit();
      return null;
    }
    await conn.query(
      "DELETE FROM tokens_recuperacion WHERE fk_usuario = ? AND fecha_expiracion <= UTC_TIMESTAMP()",
      [id]
    );
    await conn.query(
      `INSERT INTO tokens_recuperacion (fk_usuario, token, fecha_expiracion)
       VALUES (?, ?, DATE_ADD(UTC_TIMESTAMP(), INTERVAL 30 MINUTE))`,
      [id, hashToken(token)]
    );
    await conn.commit();
    return { correo: usuario.correo, token };
  } catch (error) {
    await conn.rollback();
    throw error;
  } finally {
    conn.release();
  }
}

export async function descartarTokenRecuperacion(token) {
  await mysqlPool.query("DELETE FROM tokens_recuperacion WHERE token = ?", [hashToken(token)]);
}

export async function cambiarPasswordConToken(token, password) {
  const digest = hashToken(token);
  const [[recuperacion]] = await mysqlPool.query(
    "SELECT fk_usuario FROM tokens_recuperacion WHERE token = ? AND fecha_expiracion > UTC_TIMESTAMP()",
    [digest]
  );
  if (!recuperacion) return false;

  const id = recuperacion.fk_usuario;
  const passwordHash = await bcrypt.hash(password, 10);
  const conn = await mysqlPool.getConnection();
  try {
    await conn.beginTransaction();
    const [[usuario]] = await conn.query(
      "SELECT id_usuario FROM usuarios WHERE id_usuario = ? AND es_activo = TRUE FOR UPDATE",
      [id]
    );
    if (!usuario) {
      await conn.rollback();
      return false;
    }
    const [consumido] = await conn.query(
      "DELETE FROM tokens_recuperacion WHERE fk_usuario = ? AND token = ? AND fecha_expiracion > UTC_TIMESTAMP()",
      [id, digest]
    );
    if (consumido.affectedRows !== 1) {
      await conn.rollback();
      return false;
    }
    await conn.query("UPDATE usuarios SET password_hash = ? WHERE id_usuario = ?", [passwordHash, id]);
    await conn.query("DELETE FROM tokens_recuperacion WHERE fk_usuario = ?", [id]);
    await conn.commit();
    return true;
  } catch (error) {
    await conn.rollback();
    throw error;
  } finally {
    conn.release();
  }
}
