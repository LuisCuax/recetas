
const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const EditProposal = sequelize.define('EditProposal', {
  proposalId: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    field: 'proposal_id'
  },
  recipeId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'recipe_id'
  },
  proposerId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'proposer_id'
  },
  proposedChanges: {
    type: DataTypes.JSON,
    allowNull: false,
    field: 'proposed_changes'
  },
  status: {
    type: DataTypes.ENUM('pending', 'approved', 'rejected'),
    allowNull: false,
    defaultValue: 'pending'
  },
  createdAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
    field: 'created_at'
  }
}, {
  tableName: 'edit_proposals',
  timestamps: false
});

module.exports = EditProposal;
