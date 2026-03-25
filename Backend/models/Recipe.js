class Recipe {
    constructor(id, title, ingredients, instructions, createdAt) {
        this.id = id;
        this.title = title;
        this.ingredients = ingredients; // array of strings
        this.instructions = instructions; // string
        this.createdAt = createdAt || new Date();
    }
}

module.exports = Recipe;