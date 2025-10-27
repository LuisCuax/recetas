
const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Step = sequelize.define('Step', {
  stepId: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    field: 'step_id'
  },
  recipeId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'recipe_id'
  },
  stepNumber: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'step_number'
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  stepTime: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'step_time'
  }
}, {
  tableName: 'steps',
  timestamps: false
});

module.exports = Step;
