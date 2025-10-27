// Security token integration complete.

const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const sequelize = require('./config/db');

// Import models
const User = require('./models/usermodel');
const Category = require('./models/categorymodel');
const Recipe = require('./models/recipemodel');
const Ingredient = require('./models/ingredientmodel');
const RecipeIngredient = require('./models/recipeingredientmodel');
const Step = require('./models/stepmodel');
const Rating = require('./models/ratingmodel');
const UserPurchase = require('./models/userpurchasemodel');
const EditProposal = require('./models/editproposalmodel');

// Define relationships
User.hasMany(Recipe, { foreignKey: 'authorId', as: 'recipes' });
Recipe.belongsTo(User, { foreignKey: 'authorId', as: 'author' });

Category.hasMany(Recipe, { foreignKey: 'categoryId', as: 'recipes' });
Recipe.belongsTo(Category, { foreignKey: 'categoryId', as: 'category' });

Recipe.hasMany(RecipeIngredient, { foreignKey: 'recipeId', as: 'ingredients' });
RecipeIngredient.belongsTo(Recipe, { foreignKey: 'recipeId' });

Ingredient.hasMany(RecipeIngredient, { foreignKey: 'ingredientId', as: 'recipes' });
RecipeIngredient.belongsTo(Ingredient, { foreignKey: 'ingredientId' });

Recipe.hasMany(Step, { foreignKey: 'recipeId', as: 'steps' });
Step.belongsTo(Recipe, { foreignKey: 'recipeId' });

Recipe.hasMany(Rating, { foreignKey: 'recipeId', as: 'ratings' });
Rating.belongsTo(Recipe, { foreignKey: 'recipeId' });

User.hasMany(Rating, { foreignKey: 'userId', as: 'ratings' });
Rating.belongsTo(User, { foreignKey: 'userId' });

User.hasMany(UserPurchase, { foreignKey: 'userId', as: 'purchases' });
UserPurchase.belongsTo(User, { foreignKey: 'userId' });

Recipe.hasMany(UserPurchase, { foreignKey: 'recipeId', as: 'purchases' });
UserPurchase.belongsTo(Recipe, { foreignKey: 'recipeId' });

Recipe.hasMany(EditProposal, { foreignKey: 'recipeId', as: 'editProposals' });
EditProposal.belongsTo(Recipe, { foreignKey: 'recipeId' });

User.hasMany(EditProposal, { foreignKey: 'proposerId', as: 'proposedEdits' });
EditProposal.belongsTo(User, { foreignKey: 'proposerId', as: 'proposer' });

// Import routes
const userRoutes = require('./routes/userroute');
const categoryRoutes = require('./routes/categoryroute');
const recipeRoutes = require('./routes/reciperoute');
const ingredientRoutes = require('./routes/ingredientroute');
const recipeIngredientRoutes = require('./routes/recipeingredientroute');
const stepRoutes = require('./routes/steproute');
const ratingRoutes = require('./routes/ratingroute');
const userPurchaseRoutes = require('./routes/userpurchaseroute');
const editProposalRoutes = require('./routes/editproposalroute');

const app = express();
const PORT = process.env.PORT || 3002;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Use routes
app.use('/usuarios', userRoutes);
app.use('/categorias', categoryRoutes);
app.use('/recetas', recipeRoutes);
app.use('/ingredientes', ingredientRoutes);
app.use('/receta_ingredientes', recipeIngredientRoutes);
app.use('/pasos', stepRoutes);
app.use('/calificaciones', ratingRoutes);
app.use('/compras_usuario', userPurchaseRoutes);
app.use('/propuestas_edicion', editProposalRoutes);

// Sync database and start server
sequelize.sync().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}).catch(error => {
  console.error('Unable to connect to the database:', error);
});