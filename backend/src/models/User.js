
import mongoose from "mongoose";
import bcrypt from "bcrypt";

// Definimos el esquema del usuario
const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ["admin"],
    default: "admin"
  }
});

// Método para comparar contraseñas
// Se invoca como user.comparePassword(passwordIngresada)
userSchema.methods.comparePassword = async function (plainPassword) {
  // bcrypt.compare compara el plaintext contra el hash guardado
  return bcrypt.compare(plainPassword, this.password);
};

export const User = mongoose.model("User", userSchema);
