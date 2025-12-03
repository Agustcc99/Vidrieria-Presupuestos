
import { Presupuesto } from "../models/Presupuesto.js";
import { Vidrio } from "../models/Vidrio.js";

/**
 * Función auxiliar (no es endpoint)
 * Calcula los datos del presupuesto a partir de:
 *  - alto
 *  - ancho
 *  - precio por m2 del vidrio
 *  - porcentaje de ganancia
 */
const calcularPresupuesto = (alto, ancho, precioM2, porcentajeGanancia) => {
  const m2 = alto * ancho;
  const precioCosto = m2 * precioM2;
  const precioCliente = precioCosto * (1 + porcentajeGanancia / 100);
  // Devolvemos todos los valores calculados
  return { m2, precioCosto, precioCliente };
};

/**
 * GET /api/presupuestos
 * Lista todos los presupuestos.
 */
export const obtenerPresupuestos = async (req, res) => {
  try {
    const presupuestos = await Presupuesto.find() 
      .populate("tipoVidrio")// trae el documento de Vidrio asociado
      .sort({ fecha: -1 });// ordena del más nuevo al más viejo

    return res.json(presupuestos);
  } catch (error) {
    console.error("Error al obtener presupuestos:", error.message);
    return res.status(500).json({ message: "Error al obtener presupuestos" });
  }
};

/**
 * POST /api/presupuestos
 * Crea un nuevo presupuesto.
 * Body: { alto, ancho, tipoVidrio, porcentajeGanancia, nota }
 */
export const crearPresupuesto = async (req, res) => {
  try {
    const { alto, ancho, tipoVidrio, porcentajeGanancia, nota } = req.body;

    // Validación básica de tipos y presencia de campos
    if (
      typeof alto !== "number" ||
      typeof ancho !== "number" ||
      !tipoVidrio ||
      typeof porcentajeGanancia !== "number"
    ) {
      return res.status(400).json({
        message:
          "alto, ancho, tipoVidrio y porcentajeGanancia son obligatorios y numéricos"
      });
    }

    // Buscamos el tipo de vidrio para obtener su precioM2
    const vidrio = await Vidrio.findById(tipoVidrio);
    if (!vidrio) {
      return res.status(404).json({ message: "Tipo de vidrio no encontrado" });
    }

    // Calculamos m2, precioCosto y precioCliente con la función auxiliar
    const { m2, precioCosto, precioCliente } = calcularPresupuesto(
      alto,
      ancho,
      vidrio.precioM2,
      porcentajeGanancia
    );

     // Creamos el presupuesto en la BD
    const nuevo = await Presupuesto.create({
      alto,
      ancho,
      tipoVidrio,
      m2,
      precioCosto,
      precioCliente,
      porcentajeGanancia,
      nota
    });
    // Hacemos populate en el documento recién creado para devolver también los datos del vidrio
    const populated = await nuevo.populate("tipoVidrio");

    return res.status(201).json(populated);
  } catch (error) {
    console.error("Error al crear presupuesto:", error.message);
    return res.status(500).json({ message: "Error al crear presupuesto" });
  }
};

/**
 * DELETE /api/presupuestos/:id
 * Elimina un presupuesto guardado.
 */
export const eliminarPresupuesto = async (req, res) => {
  try {
    const { id } = req.params;
    // Eliminamos por ID
    const eliminado = await Presupuesto.findByIdAndDelete(id);
    
    if (!eliminado) {
      return res.status(404).json({ message: "Presupuesto no encontrado" });
    }
    return res.json({ message: "Presupuesto eliminado" });
  } catch (error) {
    console.error("Error al eliminar presupuesto:", error.message);
    return res.status(500).json({ message: "Error al eliminar presupuesto" });
  }
};
