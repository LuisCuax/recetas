const sequelize = require('./config/db');
const bcrypt = require('bcryptjs');
const config = require('./config/config');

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

const seedDatabase = async () => {
  try {
    console.log('Connecting to the database...');
    await sequelize.authenticate();
    console.log('Database connected. Synchronizing models and wiping data...');
    await sequelize.sync({ force: true });
    console.log('All models were synchronized successfully.');

    // --- Create Users ---
    console.log('Seeding users...');
    const password_hash = await bcrypt.hash('password123', config.rounds);
    const usersData = [
      { username: 'chef_ana', email: 'ana.chef@example.com', passwordHash: password_hash },
      { username: 'gourmet_luis', email: 'luis.gourmet@example.com', passwordHash: password_hash },
      { username: 'repostera_marta', email: 'marta.repostera@example.com', passwordHash: password_hash },
      { username: 'cocinero_pablo', email: 'pablo.cocina@example.com', passwordHash: password_hash },
      { username: 'catador_sofia', email: 'sofia.catadora@example.com', passwordHash: password_hash },
    ];
    const createdUsers = await User.bulkCreate(usersData, { returning: true });
    console.log(`${createdUsers.length} users seeded.`);

    // --- Create Categories ---
    console.log('Seeding categories...');
    const categoriesData = [
      { name: 'Platos Principales' },
      { name: 'Postres' },
      { name: 'Aperitivos' },
      { name: 'Sopas y Cremas' },
      { name: 'Bebidas' },
    ];
    const createdCategories = await Category.bulkCreate(categoriesData, { returning: true });
    console.log(`${createdCategories.length} categories seeded.`);

    // --- Create Ingredients ---
    console.log('Seeding ingredients...');
    const ingredientsData = [
      { name: 'Harina de Trigo' },
      { name: 'Huevo' },
      { name: 'Azúcar' },
      { name: 'Pollo' },
      { name: 'Tomate' },
    ];
    const createdIngredients = await Ingredient.bulkCreate(ingredientsData, { returning: true });
    console.log(`${createdIngredients.length} ingredients seeded.`);

    // --- Create Recipes ---
    console.log('Seeding recipes...');
    const recipesData = [
      { title: 'Pasta Cremosa de Pollo', description: 'Una receta sencilla y deliciosa de pasta con salsa cremosa y pollo.', total_prep_time: 45, authorId: createdUsers[0].userId, categoryId: createdCategories[0].categoryId, is_premium: false, price: 0.00, view_count: 1500 },
      { title: 'Tarta de Chocolate Fundido', description: 'El postre perfecto para los amantes del chocolate.', total_prep_time: 60, authorId: createdUsers[2].userId, categoryId: createdCategories[1].categoryId, is_premium: true, price: 4.99, view_count: 850 },
      { title: 'Guacamole Casero Rápido', description: 'El mejor aperitivo mexicano en menos de 10 minutos.', total_prep_time: 10, authorId: createdUsers[1].userId, categoryId: createdCategories[2].categoryId, is_premium: false, price: 0.00, view_count: 3200 },
      { title: 'Sopa de Tomate Asado', description: 'Una sopa reconfortante con el sabor intenso del tomate asado.', total_prep_time: 55, authorId: createdUsers[3].userId, categoryId: createdCategories[3].categoryId, is_premium: false, price: 0.00, view_count: 600 },
      { title: 'Limonada Refrescante', description: 'Bebida ideal para el verano, simple y muy refrescante.', total_prep_time: 5, authorId: createdUsers[4].userId, categoryId: createdCategories[4].categoryId, is_premium: true, price: 1.99, view_count: 1100 },
    ];
    const createdRecipes = await Recipe.bulkCreate(recipesData, { returning: true });
    console.log(`${createdRecipes.length} recipes seeded.`);

    // --- Create RecipeIngredients ---
    console.log('Seeding recipe ingredients...');
    const recipeIngredientsData = [
      { recipeId: createdRecipes[0].recipeId, ingredientId: createdIngredients[3].ingredientId, quantity: '500', unit: 'gramos' },
      { recipeId: createdRecipes[0].recipeId, ingredientId: createdIngredients[0].ingredientId, quantity: '400', unit: 'gramos' },
      { recipeId: createdRecipes[1].recipeId, ingredientId: createdIngredients[2].ingredientId, quantity: '200', unit: 'gramos' },
      { recipeId: createdRecipes[2].recipeId, ingredientId: createdIngredients[4].ingredientId, quantity: '3', unit: 'unidades' },
      { recipeId: createdRecipes[3].recipeId, ingredientId: createdIngredients[4].ingredientId, quantity: '6', unit: 'unidades' },
    ];
    await RecipeIngredient.bulkCreate(recipeIngredientsData);
    console.log(`${recipeIngredientsData.length} recipe ingredients seeded.`);

    // --- Create Steps ---
    console.log('Seeding steps...');
    const stepsData = [
      { recipeId: createdRecipes[0].recipeId, stepNumber: 1, description: 'Cocer la pasta según las instrucciones del paquete.', step_time: 15 },
      { recipeId: createdRecipes[0].recipeId, stepNumber: 2, description: 'Cortar el pollo en tiras y saltearlo.', step_time: 10 },
      { recipeId: createdRecipes[1].recipeId, stepNumber: 1, description: 'Precalentar el horno a 180°C y engrasar el molde.', step_time: 5 },
      { recipeId: createdRecipes[1].recipeId, stepNumber: 2, description: 'Mezclar el chocolate fundido con los huevos y el azúcar.', step_time: 15 },
      { recipeId: createdRecipes[1].recipeId, stepNumber: 3, description: 'Hornear la tarta por 30 minutos.', step_time: 30 },
    ];
    await Step.bulkCreate(stepsData);
    console.log(`${stepsData.length} steps seeded.`);

    // --- Create Ratings ---
    console.log('Seeding ratings...');
    const ratingsData = [
      { recipeId: createdRecipes[0].recipeId, userId: createdUsers[1].userId, score: 5, comment: '¡Deliciosa! Un éxito en la cena.' },
      { recipeId: createdRecipes[0].recipeId, userId: createdUsers[3].userId, score: 4, comment: 'Muy buena, aunque le añadiría un poco más de especias.' },
      { recipeId: createdRecipes[1].recipeId, userId: createdUsers[0].userId, score: 5, comment: 'El mejor postre que he probado, vale la pena ser premium.' },
      { recipeId: createdRecipes[2].recipeId, userId: createdUsers[4].userId, score: 5, comment: 'Fácil, rápido y súper fresco.' },
      { recipeId: createdRecipes[3].recipeId, userId: createdUsers[2].userId, score: 3, comment: 'Algo simple, pero cumple con su función de sopa.' },
    ];
    await Rating.bulkCreate(ratingsData);
    console.log(`${ratingsData.length} ratings seeded.`);

    // --- Create UserPurchases ---
    console.log('Seeding user purchases...');
    const userPurchasesData = [
        { userId: createdUsers[0].userId, recipeId: createdRecipes[1].recipeId, amount_paid: 4.99 },
        { userId: createdUsers[3].userId, recipeId: createdRecipes[1].recipeId, amount_paid: 4.99 },
        { userId: createdUsers[0].userId, recipeId: createdRecipes[4].recipeId, amount_paid: 1.99 },
        { userId: createdUsers[1].userId, recipeId: createdRecipes[4].recipeId, amount_paid: 1.99 },
        { userId: createdUsers[2].userId, recipeId: createdRecipes[1].recipeId, amount_paid: 4.99 },
    ];
    await UserPurchase.bulkCreate(userPurchasesData);
    console.log(`${userPurchasesData.length} user purchases seeded.`);

    // --- Create EditProposals ---
    console.log('Seeding edit proposals...');
    const editProposalsData = [
        { recipeId: createdRecipes[0].recipeId, proposerId: createdUsers[1].userId, proposedChanges: JSON.stringify({ description: "Se sugiere cambiar el tipo de pasta a fettuccine." }), status: 'approved' },
        { recipeId: createdRecipes[2].recipeId, proposerId: createdUsers[4].userId, proposedChanges: JSON.stringify({ total_prep_time: 8, unit: "minutos" }), status: 'pending' },
        { recipeId: createdRecipes[0].recipeId, proposerId: createdUsers[2].userId, proposedChanges: JSON.stringify({ title: "Pasta Cremosa de Pollo (Mejorada)" }), status: 'pending' },
        { recipeId: createdRecipes[2].recipeId, proposerId: createdUsers[3].userId, proposedChanges: JSON.stringify({ description: "Añadir más limón." }), status: 'rejected' },
        { recipeId: createdRecipes[1].recipeId, proposerId: createdUsers[0].userId, proposedChanges: JSON.stringify({ price: 3.99, currency: "USD" }), status: 'approved' },
    ];
    await EditProposal.bulkCreate(editProposalsData);
    console.log(`${editProposalsData.length} edit proposals seeded.`);


    console.log('\nDatabase seeded successfully with specific data!');
    console.log('You can log in with:');
    console.log(`- Email: ${usersData[0].email}`);
    console.log(`- Password: password123`);

  } catch (error) {
    console.error('Failed to seed database:', error);
  } finally {
    await sequelize.close();
    console.log('Database connection closed.');
  }
};

seedDatabase();