
import { Router } from "express";
import {
  obtenerPresupuestos,
  crearPresupuesto,
  eliminarPresupuesto
} from "../controllers/presupuestosController.js";
import { authRequired } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/", authRequired, obtenerPresupuestos);
router.post("/", authRequired, crearPresupuesto);
router.delete("/:id", authRequired, eliminarPresupuesto);

export default router;
