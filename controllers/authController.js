// Importamos los modelos y librerías necesarios
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// --- Función para REGISTRAR un nuevo usuario ---
exports.registerUser = async (req, res) => {
  try {
    const { nombre, user, password } = req.body;

    // 1. Verificación básica de que los campos necesarios están presentes
    if (!nombre || !user || !password) {
      return res.status(400).json({ error: "Todos los campos son obligatorios." });
    }

    // 2. Comprobar si el usuario ya existe para evitar duplicados
    let userExists = await User.findOne({ user: user });
    if (userExists) {
      return res.status(400).json({ error: "El nombre de usuario ya está en uso." });
    }

    // 3. Crear una nueva instancia del usuario. 

    const newUser = new User({ nombre, user, password });
    await newUser.save();

    res.status(201).json({ mensaje: "Usuario registrado exitosamente." });

  } catch (err) {
    res.status(500).json({ error: "Error en el servidor: " + err.message });
  }
};


// --- Función para INICIAR SESIÓN (Login) ---
exports.loginUser = async (req, res) => {
  try {
    const { user, password } = req.body;

    // 1. Verificación básica
    if (!user || !password) {
      return res.status(400).json({ error: "Usuario y contraseña son obligatorios." });
    }

    // 2. Buscar al usuario en la base de datos.
    // Usamos .select('+password') porque en el modelo lo ocultamos por seguridad.
    
    const foundUser = await User.findOne({ user: user }).select('+password');
    if (!foundUser) {
      // Mensaje genérico para no dar pistas a atacantes
      return res.status(400).json({ error: "Credenciales inválidas." });
    }

    // 3. Comparar la contraseña ingresada con la hasheada en la BD.
   
    const isMatch = await bcrypt.compare(password, foundUser.password);
    if (!isMatch) {
      return res.status(400).json({ error: "Credenciales inválidas." });
    }

    // 4. Si las credenciales son correctas, se crea el JSON Web Token (JWT).
    
    const payload = {
      user: {
        id: foundUser._id
      }
    };

    jwt.sign(
      payload,
      process.env.JWT_SECRET, 
      { expiresIn: '1h' }, 
      (err, token) => {
        if (err) throw err;
        res.json({ token }); 
      }
    );

  } catch (err) {
    res.status(500).json({ error: "Error en el servidor: " + err.message });
  }
};
