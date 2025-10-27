
const Category = require('../models/categorymodel');
const { validationResult } = require('express-validator');

const CategoryController = {
  async get(req, res) {
    try {
      const categories = await Category.findAll({ where: req.query });
      res.status(200).send(categories);
    } catch (error) {
      res.status(500).send({ message: 'Error al obtener las categorías', error });
    }
  },

  async getById(req, res) {
    try {
      const category = await Category.findByPk(req.params.id);
      if (!category) {
        return res.status(404).send({ message: 'Categoría no encontrada' });
      }
      res.status(200).send(category);
    } catch (error) {
      res.status(500).send({ message: 'Error al obtener la categoría', error });
    }
  },

  async create(req, res) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const category = await Category.create(req.body);
      res.status(201).send(category);
    } catch (error) {
      res.status(500).send({ message: 'Error al crear la categoría', error });
    }
  },

  async update(req, res) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const updated = await Category.update(req.body, {
        where: { categoryId: req.params.id }
      });
      if (updated[0] === 0) {
        return res.status(404).send({ message: 'Categoría no encontrada' });
      }
      const category = await Category.findByPk(req.params.id);
      res.status(200).send(category);
    } catch (error) {
      res.status(500).send({ message: 'Error al actualizar la categoría', error });
    }
  },

  async destroy(req, res) {
    try {
      const deleted = await Category.destroy({
        where: { categoryId: req.params.id }
      });
      if (deleted === 0) {
        return res.status(404).send({ message: 'Categoría no encontrada' });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).send({ message: 'Error al eliminar la categoría', error });
    }
  }
};

module.exports = CategoryController;
