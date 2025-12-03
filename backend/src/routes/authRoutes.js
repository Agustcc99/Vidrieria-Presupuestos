
import { Router } from "express";
// Controladores de autenticación
import { login, logout, me } from "../controllers/authController.js";
// Middleware que valida si el usuario está autenticado
import { authRequired } from "../middleware/authMiddleware.js";

const router = Router();

// Ruta para iniciar sesión
// POST /api/auth/login
// Body: { username, password }
router.post("/login", login);

// Ruta para cerrar sesión
// POST /api/auth/logout
// Elimina la cookie del token
router.post("/logout", logout);

// Ruta para obtener los datos del usuario autenticado
// GET /api/auth/me
// Requiere token válido usa authRequired
router.get("/me", authRequired, me);

export default router;
