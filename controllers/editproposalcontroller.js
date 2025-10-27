
const EditProposal = require('../models/editproposalmodel');
const Recipe = require('../models/recipemodel');
const User = require('../models/usermodel');
const { validationResult } = require('express-validator');

const EditProposalController = {
  async get(req, res) {
    try {
      const editProposals = await EditProposal.findAll({
        where: req.query,
        include: [Recipe, { model: User, as: 'proposer' }]
      });
      res.status(200).send(editProposals);
    } catch (error) {
      res.status(500).send({ message: 'Error al obtener las propuestas de edición', error });
    }
  },

  async getById(req, res) {
    try {
      const editProposal = await EditProposal.findByPk(req.params.id, {
        include: [Recipe, { model: User, as: 'proposer' }]
      });
      if (!editProposal) {
        return res.status(404).send({ message: 'Propuesta de edición no encontrada' });
      }
      res.status(200).send(editProposal);
    } catch (error) {
      res.status(500).send({ message: 'Error al obtener la propuesta de edición', error });
    }
  },

  async create(req, res) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const editProposal = await EditProposal.create(req.body);
      res.status(201).send(editProposal);
    } catch (error) {
      res.status(500).send({ message: 'Error al crear la propuesta de edición', error });
    }
  },

  async update(req, res) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const updated = await EditProposal.update(req.body, {
        where: { proposalId: req.params.id }
      });
      if (updated[0] === 0) {
        return res.status(404).send({ message: 'Propuesta de edición no encontrada' });
      }
      const editProposal = await EditProposal.findByPk(req.params.id);
      res.status(200).send(editProposal);
    } catch (error) {
      res.status(500).send({ message: 'Error al actualizar la propuesta de edición', error });
    }
  },

  async destroy(req, res) {
    try {
      const deleted = await EditProposal.destroy({
        where: { proposalId: req.params.id }
      });
      if (deleted === 0) {
        return res.status(404).send({ message: 'Propuesta de edición no encontrada' });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).send({ message: 'Error al eliminar la propuesta de edición', error });
    }
  }
};

module.exports = EditProposalController;
