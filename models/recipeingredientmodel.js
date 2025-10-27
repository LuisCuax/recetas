
const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const RecipeIngredient = sequelize.define('RecipeIngredient', {
  recipeIngredientId: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    field: 'recipe_ingredient_id'
  },
  recipeId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'recipe_id'
  },
  ingredientId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'ingredient_id'
  },
  quantity: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  unit: {
    type: DataTypes.STRING(50),
    allowNull: false
  }
}, {
  tableName: 'recipe_ingredients',
  timestamps: false
});

module.exports = RecipeIngredient;
