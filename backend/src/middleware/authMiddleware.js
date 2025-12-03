
import jwt from "jsonwebtoken";

/**
 * Middleware que verifica el JWT guardado en la cookie "token".
 * Si es válido, agrega el usuario en req.user y continua.
 */
export const authRequired = (req, res, next) => {
  // Extraemos la cookie "token"
  const token = req.cookies?.token;

  // Si no hay token
  if (!token) {
    return res.status(401).json({ message: "No autorizado: token faltante" });
  }

  try {
    // Verificamos y decodificamos el token con la clave secreta
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    // Agregamos el payload (datos del usuario) a req.user
    req.user = payload; 
    next();
  } catch (error) {
    // Si falla verify(), el token expiró o es inválido
    console.error("Error al verificar token:", error.message);
    return res.status(401).json({ message: "No autorizado: token inválido" });
  }
};
