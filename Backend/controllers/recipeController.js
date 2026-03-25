const Recipe = require('../models/Recipe');

let recipes = [
    new Recipe(1, 'Pasta Carbonara', ['200g spaghetti', '100g pancetta', '2 eggs', '50g parmesan', 'Black pepper'], 'Cook pasta. Fry pancetta. Mix eggs and cheese. Combine all.', new Date('2023-01-01')),
    new Recipe(2, 'Tacos al Pastor', ['500g pork shoulder', 'Pineapple', 'Tortillas', 'Onion', 'Cilantro', 'Lime'], 'Marinate pork with spices. Grill. Serve in tortillas with toppings.', new Date('2023-01-02')),
    new Recipe(3, 'Chocolate Cake', ['2 cups flour', '1 cup sugar', '1/2 cup cocoa', '2 eggs', '1 cup milk', '1/2 cup oil'], 'Mix dry ingredients. Add wet. Bake at 350°F for 30 min.', new Date('2023-01-03')),
    new Recipe(4, 'Chicken Curry', ['500g chicken', '2 onions', '2 tomatoes', 'Curry powder', 'Coconut milk', 'Rice'], 'Sauté onions. Add chicken and spices. Simmer with coconut milk. Serve with rice.', new Date('2023-01-04')),
    new Recipe(5, 'Caesar Salad', ['Romaine lettuce', 'Croutons', 'Parmesan', 'Caesar dressing', 'Chicken breast'], 'Grill chicken. Toss lettuce with dressing, croutons, cheese, and chicken.', new Date('2023-01-05')),
    new Recipe(6, 'Beef Stir Fry', ['400g beef strips', 'Bell peppers', 'Broccoli', 'Soy sauce', 'Garlic', 'Rice'], 'Stir fry beef and veggies with garlic and soy. Serve over rice.', new Date('2023-01-06')),
    new Recipe(7, 'Mushroom Risotto', ['200g arborio rice', '200g mushrooms', '1 onion', 'Vegetable broth', 'Parmesan', 'White wine'], 'Sauté onion and mushrooms. Add rice and wine. Gradually add broth until creamy.', new Date('2023-01-07')),
    new Recipe(8, 'Banana Pancakes', ['1 cup flour', '1 banana', '1 egg', '1 cup milk', 'Baking powder', 'Maple syrup'], 'Mash banana. Mix with other ingredients. Cook on griddle. Serve with syrup.', new Date('2023-01-08')),
    new Recipe(9, 'Tomato Soup', ['6 tomatoes', '1 onion', 'Garlic', 'Vegetable broth', 'Cream', 'Basil'], 'Sauté onion and garlic. Add tomatoes and broth. Blend and add cream.', new Date('2023-01-09')),
    new Recipe(10, 'Grilled Cheese Sandwich', ['2 bread slices', 'Cheddar cheese', 'Butter', 'Tomato (optional)'], 'Butter bread. Add cheese. Grill until golden. Add tomato if desired.', new Date('2023-01-10'))
]; // In-memory storage with sample data
let nextId = 11;

const getAllRecipes = (req, res) => {
    res.json(recipes);
};

const getRecipeById = (id) => {
    return recipes.find(recipe => recipe.id === id);
};

const createRecipe = (req, res) => {
    const { title, ingredients, instructions } = req.body;
    if (!title || !ingredients || !instructions) {
        return res.status(400).json({ error: 'Title, ingredients, and instructions are required' });
    }
    const newRecipe = new Recipe(nextId++, title, ingredients, instructions);
    recipes.push(newRecipe);
    res.status(201).json(newRecipe);
};

module.exports = {
    getAllRecipes,
    createRecipe,
    getRecipeById
};