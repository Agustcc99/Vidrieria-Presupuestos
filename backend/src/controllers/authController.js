
//Importo dependencias
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
//Importo modelo User
import { User } from "../models/User.js";


/* Crea el usuario admin inicial si no existe.*/ 
export const ensureAdminUser = async () => {
  const username = process.env.ADMIN_USERNAME || "admin";
  const password = process.env.ADMIN_PASSWORD || "Villarroel99";

  // Buscamos si ya existe un usuario con ese username
  const existing = await User.findOne({ username });
  if (existing) {
    console.log("Usuario admin ya existe");
    return;
  }

  // Si no existe, hasheamos el password con bcrypt (saltRounds = 10)
  const hashed = await bcrypt.hash(password, 10);
  // Creamos el usuario admin
  await User.create({ username, password: hashed, role: "admin" });
  console.log(`Usuario admin creado: ${username}`);
};

/**
 * POST /api/auth/login
 * Body: { username, password }
 * Si es correcto, genera un JWT y lo guarda en cookie httpOnly.
 */
export const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    // Validación básica de campos obligatorios
    if (!username || !password) {
      return res
        .status(400)
        .json({ message: "Usuario y contraseña son obligatorios" });
    }

    // Buscamos el usuario por username
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(401).json({ message: "Credenciales inválidas" });
    }

    // Comparamos el password plano con el hash guardado en BD
    // comparePassword es un método de instancia definido en el modelo User
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: "Credenciales inválidas" });
    }

    // Payload que vamos a firmar dentro del JWT
    const payload = {
      id: user._id,
      username: user.username,
      role: user.role
    };

    // Firmamos el JWT con la clave secreta y un tiempo de expiración
    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "8h"
    });

    const isProduction = process.env.NODE_ENV === "production";

    // Enviamos el token en una cookie httpOnly:
    res.cookie("token", token, {
      httpOnly: true, //el JS del cliente no puede acceder a la cookie
      secure: isProduction ? true : false, // en dev puede ser false
      sameSite: "strict", // para evitar ENVIO DE REQUEST DE OTROS SITIOS
      maxAge: 8 * 60 * 60 * 1000 // 8 horas
    });

    // Devolvemos info básica del usuario (sin password)
    return res.json({ message: "Login correcto", user: payload });
  } catch (error) {
    console.error("Error en login:", error.message);
    return res.status(500).json({ message: "Error interno al hacer login" });
  }
};

/**
 * POST /api/auth/logout
 * Elimina la cookie del token.
 */
export const logout = (req, res) => {
  // Borra la cookie "token" del navegador
  res.clearCookie("token");
  return res.json({ message: "Logout correcto" });
};

/**
 * GET /api/auth/me
 * Devuelve los datos del usuario si el token es válido.
 */
export const me = (req, res) => {
  if (!req.user) {
    return res.status(401).json({ message: "No autenticado" });
  }
  return res.json({ user: req.user });
};
