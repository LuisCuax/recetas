
const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const UserPurchase = sequelize.define('UserPurchase', {
  purchaseId: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    field: 'purchase_id'
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'user_id'
  },
  recipeId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'recipe_id'
  },
  purchaseDate: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
    field: 'purchase_date'
  },
  amountPaid: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    field: 'amount_paid'
  }
}, {
  tableName: 'user_purchases',
  timestamps: false
});

module.exports = UserPurchase;
