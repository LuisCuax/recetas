
const { body } = require('express-validator');

const validatorUserCreate = [
  body('username')
    .notEmpty().withMessage('El nombre de usuario es requerido')
    .isLength({ max: 50 }).withMessage('El nombre de usuario debe tener menos de 50 caracteres'),
  body('email')
    .notEmpty().withMessage('El correo electrónico es requerido')
    .isEmail().withMessage('Formato de correo electrónico inválido'),
  body('password')
    .notEmpty().withMessage('La contraseña es requerida')
];

const validatorUserUpdate = [
    body('username')
    .optional()
    .isLength({ max: 50 }).withMessage('El nombre de usuario debe tener menos de 50 caracteres'),
  body('email')
    .optional()
    .isEmail().withMessage('Formato de correo electrónico inválido'),
  body('password_hash')
    .optional()
];

const validatorUserLogin = [
  body('email')
    .notEmpty().withMessage('El correo electrónico es requerido')
    .isEmail().withMessage('Formato de correo electrónico inválido'),
  body('password')
    .notEmpty().withMessage('La contraseña es requerida')
];

module.exports = { validatorUserCreate, validatorUserUpdate, validatorUserLogin };
