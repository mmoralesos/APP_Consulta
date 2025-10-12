const jwt = require('jsonwebtoken');
require('dotenv').config();

//middleware (el "guardián")
module.exports = function(req, res, next) {
  // 1. Leer el token del header de la petición.
  // El cliente deberá enviar el token en un header llamado 'x-auth-token'.
  const token = req.header('x-auth-token');

  // 2. Comprobar si no hay token.
  if (!token) {
    return res.status(401).json({ error: 'Acceso denegado. No se proporcionó un token.' });
  }

  // 3. Si hay un token, verificar que sea válido.
  try {
    // jwt.verify descifra el token. Si es inválido (expirado, modificado), lanzará un error.
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Si el token es válido, el payload descifrado (que contiene el ID del usuario)
    // se añade al objeto 'request' para que las siguientes funciones puedan usarlo.
    req.user = decoded.user;
    
    // next() le dice a Express: "Todo bien, puedes continuar a la siguiente función (el controlador)".
    next();
  } catch (err) {
    // Si el token no es válido, se entra en el 'catch'.
    res.status(401).json({ error: 'El token no es válido.' });
  }
};

