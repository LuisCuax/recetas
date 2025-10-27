const jwt = require('jsonwebtoken');
const config = require('../config/config');

const auth = (req, res, next) => {
  const token = req.header('Authorization');

  if (!token) {
    return res.status(401).send({ message: 'Acceso denegado. No se proporcionó ningún token.' });
  }

  try {
    const decoded = jwt.verify(token.split(' ')[1], config.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(400).send({ message: 'Token inválido.' });
  }
};

module.exports = auth;
