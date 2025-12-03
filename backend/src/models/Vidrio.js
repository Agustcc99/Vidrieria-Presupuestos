
import mongoose from "mongoose";

// Definimos el esquema de Vidrio

const vidrioSchema = new mongoose.Schema(
  {
    // Nombre del tipo de vidrio
    nombre: {
      type: String,
      required: true,
      trim: true
    },
    // Grosor del vidrio
    grosor: {
      type: String,
      default: ""
    },
    // Precio por m2 de este tipo de vidrio
    precioM2: {
      type: Number,
      required: true,
      min: 0
    }
  },
  { timestamps: true }
);

export const Vidrio = mongoose.model("Vidrio", vidrioSchema);
