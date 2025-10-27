
const User = require('../models/usermodel');
const { validationResult } = require('express-validator');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const config = require('../config/config');

const UserController = {
  async get(req, res) {
    try {
      const users = await User.findAll({ where: req.query });
      res.status(200).send(users);
    } catch (error) {
      res.status(500).send({ message: 'Error al obtener los usuarios', error });
    }
  },

  async getById(req, res) {
    try {
      const user = await User.findByPk(req.params.id);
      if (!user) {
        return res.status(404).send({ message: 'Usuario no encontrado' });
      }
      res.status(200).send(user);
    } catch (error) {
      res.status(500).send({ message: 'Error al obtener el usuario', error });
    }
  },

  async create(req, res) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { username, email, password } = req.body;
      const passwordHash = await bcrypt.hash(password, config.rounds);
      const user = await User.create({ username, email, passwordHash });
      res.status(201).send(user);
    } catch (error) {
      res.status(500).send({ message: 'Error al crear el usuario', error });
    }
  },

  async login(req, res) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { email, password } = req.body;
      const user = await User.findOne({ where: { email } });

      if (!user) {
        return res.status(404).send({ message: 'Usuario no encontrado' });
      }

      const isMatch = await bcrypt.compare(password, user.passwordHash);

      if (!isMatch) {
        return res.status(401).send({ message: 'Contraseña incorrecta' });
      }

      const token = jwt.sign({ id: user.userId }, config.JWT_SECRET, {
        expiresIn: '1h'
      });

      // Prepare user object for response, excluding password
      const userObject = user.get({ plain: true });
      delete userObject.passwordHash;

      res.status(200).send({ token, user: userObject });
    } catch (error) {
      res.status(500).send({ message: 'Error al iniciar sesión', error });
    }
  },

  async update(req, res) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const updated = await User.update(req.body, {
        where: { userId: req.params.id }
      });
      if (updated[0] === 0) {
        return res.status(404).send({ message: 'Usuario no encontrado' });
      }
      const user = await User.findByPk(req.params.id);
      res.status(200).send(user);
    } catch (error) {
      res.status(500).send({ message: 'Error al actualizar el usuario', error });
    }
  },

  async destroy(req, res) {
    try {
      const deleted = await User.destroy({
        where: { userId: req.params.id }
      });
      if (deleted === 0) {
        return res.status(404).send({ message: 'Usuario no encontrado' });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).send({ message: 'Error al eliminar el usuario', error });
    }
  }
};

module.exports = UserController;
