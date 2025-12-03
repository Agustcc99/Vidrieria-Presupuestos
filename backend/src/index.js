
// Importamos las dependencias principales del servidor
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";

//Funcion para conectar BD
import { connectDB } from "./config/db.js";
//Rutas
import authRoutes from "./routes/authRoutes.js";
import vidriosRoutes from "./routes/vidriosRoutes.js";
import presupuestosRoutes from "./routes/presupuestosRoutes.js";
//Controlador para crear usuario admin
import { ensureAdminUser } from "./controllers/authController.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// Middlewares globales
app.use(express.json());
app.use(cookieParser());

// Configurar CORS para permitir credenciales desde el frontend
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN || "http://localhost:5173";

app.use(
  cors({
    origin: FRONTEND_ORIGIN, //Dominio permitido
    credentials: true  // Permitir cookies y credenciales
  })
);

// Rutas
app.use("/api/auth", authRoutes); //Rutas de autenticación
app.use("/api/vidrios", vidriosRoutes); //Rutas de vidrios
app.use("/api/presupuestos", presupuestosRoutes); //Rutas de presupuestos

// Ruta simple de prueba
app.get("/", (req, res) => {
  res.json({ message: "API Vidriería funcionando" });
});

// Iniciar servidor
const startServer = async () => {
  await connectDB(process.env.MONGODB_URI);
  await ensureAdminUser(); // Crear usuario admin si no existe
 
  app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
  });
};

startServer();
