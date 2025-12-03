
import { Router } from "express";
import {
  obtenerVidrios,
  crearVidrio,
  actualizarVidrio,
  eliminarVidrio
} from "../controllers/vidriosController.js";
import { authRequired } from "../middleware/authMiddleware.js";

const router = Router();

// Todas las rutas requieren estar logueado

// GET /api/vidrios
// Lista todos los vidrios
router.get("/", authRequired, obtenerVidrios);

// POST /api/vidrios
// Crea un nuevo tipo de vidrio
router.post("/", authRequired, crearVidrio);

// PUT /api/vidrios/:id
// Actualiza un tipo de vidrio existente
router.put("/:id", authRequired, actualizarVidrio);

// DELETE /api/vidrios/:id
// Elimina un tipo de vidrio
router.delete("/:id", authRequired, eliminarVidrio);

export default router;
