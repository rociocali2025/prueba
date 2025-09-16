const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  nombre: { 
    type: String, 
    required: true
  },
  telefono: { 
    type: String, 
    required: true, 
    unique: true
  },
  direccion: { 
    type: String, 
    required: true 
  },
  zona: { 
    type: String, 
    required: true 
  },
  password: { 
    type: String, 
    required: true 
  },
  tipo: { 
    type: String, 
    default: 'usuario'
  }
});

// ✅ Así está CORRECTO - "User" con mayúscula
module.exports = mongoose.model('User', userSchema);