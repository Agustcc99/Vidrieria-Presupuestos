
import mongoose from "mongoose";

// Definimos el esquema de Presupuesto
const presupuestoSchema = new mongoose.Schema({
  alto: {
    type: Number,
    required: true,
    min: 0
  },
  ancho: {
    type: Number,
    required: true,
    min: 0
  },
  // Relación con el tipo de vidrio
  tipoVidrio: {
    type: mongoose.Schema.Types.ObjectId, // referencia a otro documento
    ref: "Vidrio", // nombre del modelo referenciado
    required: true
  },
  // Superficie total en metros cuadrados (alto * ancho)
  m2: {
    type: Number,
    required: true,
    min: 0
  },
  // Costo interno para la vidriería
  precioCosto: {
    type: Number,
    required: true,
    min: 0
  },
  // Precio final que se le cobra al cliente
  precioCliente: {
    type: Number,
    required: true,
    min: 0
  },
  // Porcentaje de ganancia usado en el cálculo
  porcentajeGanancia: {
    type: Number,
    required: true,
    min: 0
  },
  // Nota opcional que el vidriero puede agregar (ej: aclaraciones del trabajo)
  nota: {
    type: String,
    default: "",
    maxlength: 500
  },
  fecha: {
    type: Date,
    default: Date.now
  }
});

export const Presupuesto = mongoose.model("Presupuesto", presupuestoSchema);
