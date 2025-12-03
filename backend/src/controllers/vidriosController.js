
import { Vidrio } from "../models/Vidrio.js";

/**
 * GET /api/vidrios
 * Lista todos los tipos de vidrio.
 */
export const obtenerVidrios = async (req, res) => {
  try {
    // Buscamos todos los vidrios en la colección
    const vidrios = await Vidrio.find().sort({ nombre: 1 });// sort({ nombre: 1 }) ordena alfabéticamente por nombre (ascendente)
    return res.json(vidrios);
  } catch (error) {
    console.error("Error al obtener vidrios:", error.message);
    return res.status(500).json({ message: "Error al obtener vidrios" });
  }
};

/**
 * POST /api/vidrios
 * Crea un nuevo tipo de vidrio.
 *  Body esperado: { nombre, grosor?, precioM2 }
 */
export const crearVidrio = async (req, res) => {
  try {
    const { nombre, grosor, precioM2 } = req.body;

    // Validación básica: nombre obligatorio y precioM2 tipo number
    if (!nombre || typeof precioM2 !== "number") {
      return res
        .status(400)
        .json({ message: "Nombre y precioM2 son obligatorios" });
    }

    // Creamos un nuevo documento Vidrio
    const nuevo = await Vidrio.create({ nombre, grosor, precioM2 });
    return res.status(201).json(nuevo);
  } catch (error) {
    console.error("Error al crear vidrio:", error.message);
    return res.status(500).json({ message: "Error al crear vidrio" });
  }
};

/**
 * PUT /api/vidrios/:id
 * Actualiza un tipo de vidrio.
 * Body: { nombre?, grosor?, precioM2? }
 */
export const actualizarVidrio = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, grosor, precioM2 } = req.body;

    // findByIdAndUpdate busca por _id y actualiza el documento
    const actualizado = await Vidrio.findByIdAndUpdate(
      id,
      { nombre, grosor, precioM2 },
      { new: true } // opción new: true para devolver el documento actualizado
    );

    // Si no se encontró el vidrio
    if (!actualizado) {
      return res.status(404).json({ message: "Vidrio no encontrado" });
    }

    // Devolvemos el vidrio actualizado
    return res.json(actualizado);
  } catch (error) {
    console.error("Error al actualizar vidrio:", error.message);
    return res.status(500).json({ message: "Error al actualizar vidrio" });
  }
};

/**
 * DELETE /api/vidrios/:id
 * Elimina un tipo de vidrio.
 */
export const eliminarVidrio = async (req, res) => {
  try {
    const { id } = req.params;

    const eliminado = await Vidrio.findByIdAndDelete(id);
    if (!eliminado) {
      return res.status(404).json({ message: "Vidrio no encontrado" });
    }

    return res.json({ message: "Vidrio eliminado" });
  } catch (error) {
    console.error("Error al eliminar vidrio:", error.message);
    return res.status(500).json({ message: "Error al eliminar vidrio" });
  }
};
