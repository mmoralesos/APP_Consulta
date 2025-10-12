const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// esquema para los documentos de usuario en la base de datos.
const UserSchema = new mongoose.Schema({
    nombre: { 
        type: String, 
        required: [true, 'El nombre es obligatorio'] 
    },
    user: { 
        type: String, 
        required: [true, 'El nombre de usuario es obligatorio'], 
        unique: true // Asegura que no haya dos usuarios con el mismo 'user'.
    },
    password: { 
        type: String, 
        required: [true, 'La contraseña es obligatoria'],
        select: false // Medida de seguridad: no devuelve el campo 'password' en las consultas por defecto.
    }
});

// 2. Middleware (o 'hook') de Mongoose que se ejecuta ANTES de que un documento se guarde ('save').

UserSchema.pre('save', async function(next) {
    // Si la contraseña no ha sido modificada (ej. al actualizar el nombre), no se vuelve a hashear.
    if (!this.isModified('password')) {
        return next();
    }
    
    // Se genera un "salt" para añadir aleatoriedad al hash, haciéndolo más seguro.
    const salt = await bcrypt.genSalt(10);
    // Se hashea la contraseña y se reemplaza la contraseña en texto plano con el hash.
    this.password = await bcrypt.hash(this.password, salt);
    next(); // Continúa con la operación de guardado.
});

// 3. Se exporta el modelo compilado para que pueda ser utilizado en otras partes del backend.
module.exports = mongoose.model('User', UserSchema);
