
const UserPurchase = require('../models/userpurchasemodel');
const User = require('../models/usermodel');
const Recipe = require('../models/recipemodel');
const { validationResult } = require('express-validator');

const UserPurchaseController = {
  async get(req, res) {
    try {
      const userPurchases = await UserPurchase.findAll({
        where: req.query,
        include: [User, Recipe]
      });
      res.status(200).send(userPurchases);
    } catch (error) {
      res.status(500).send({ message: 'Error al obtener las compras del usuario', error });
    }
  },

  async getById(req, res) {
    try {
      const userPurchase = await UserPurchase.findByPk(req.params.id, {
        include: [User, Recipe]
      });
      if (!userPurchase) {
        return res.status(404).send({ message: 'Compra de usuario no encontrada' });
      }
      res.status(200).send(userPurchase);
    } catch (error) {
      res.status(500).send({ message: 'Error al obtener la compra del usuario', error });
    }
  },

  async create(req, res) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const userPurchase = await UserPurchase.create(req.body);
      res.status(201).send(userPurchase);
    } catch (error) {
      res.status(500).send({ message: 'Error al crear la compra del usuario', error });
    }
  },

  async update(req, res) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const updated = await UserPurchase.update(req.body, {
        where: { purchaseId: req.params.id }
      });
      if (updated[0] === 0) {
        return res.status(404).send({ message: 'Compra de usuario no encontrada' });
      }
      const userPurchase = await UserPurchase.findByPk(req.params.id);
      res.status(200).send(userPurchase);
    } catch (error) {
      res.status(500).send({ message: 'Error al actualizar la compra del usuario', error });
    }
  },

  async destroy(req, res) {
    try {
      const deleted = await UserPurchase.destroy({
        where: { purchaseId: req.params.id }
      });
      if (deleted === 0) {
        return res.status(404).send({ message: 'Compra de usuario no encontrada' });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).send({ message: 'Error al eliminar la compra del usuario', error });
    }
  }
};

module.exports = UserPurchaseController;
