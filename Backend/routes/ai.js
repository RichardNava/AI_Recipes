import { Router } from "express";
import OpenAI from "openai";
import { Recipe } from "../models/Recipe.js";
import { getRecipeById } from "../controllers/recipeController.js";
import { get } from "./recipeRoutes.js";

const router = Router();

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

aiRouter.get("/ai/:id", async (req, res) => {
    const { id } = req.params;
    const recipe = await getRecipeById(parseInt(id));
    if (!recipe) {
        return res.status(404).json({ error: "Recipe not found" });
    }
    const prompt = 'Teniendo en cuenta la receta con el título "' +
        recipe.title + '" y los ingredientes ' +
        recipe.ingredients.join(", ") + ', dame una breve descripción de la receta. Responde en español.';
    try {
        const response = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: [
                { role: "system", content: "Eres un chef experto que describe recetas de cocina." },
                { role: "user", content: prompt }
            ],
            max_tokens: 100,
        });
        const description = response.choices?.[0]?.message?.content?.trim();
        if (!description) {
            return res.status(502).json({ error: "No description generated" });
        }
        res.json({ description });
    } catch (error) {
        console.error("Error generating description:", error);
        res.status(500).json({ error: "Failed to generate description" });
    }
});