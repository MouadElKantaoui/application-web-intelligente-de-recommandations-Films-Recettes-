const express = require('express');
const router = express.Router();

const { queryAIGenerator, queryAIGeneratorForRecipes } = require('../services/aiGenerator');

router.get('/', async (req, res) => {
    try {
        const { selectedMovies, mood, watchTime, watchWith } = req.query;

        const moviesArray = JSON.parse(selectedMovies);

        const result = await queryAIGenerator({
            selectedMovies: moviesArray,
            mood,
            watchTime,
            watchWith
        });

        res.json({ response: result });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur IA' });
    }
});

router.get('/recipes', async (req, res) => {
    try {
        const { selectedRecipes, diet, timeAvailable, budget, skillLevel, cookingFor } = req.query;

        const recipesArray = JSON.parse(selectedRecipes);

        const result = await queryAIGeneratorForRecipes({
            selectedRecipes: recipesArray,
            diet,
            timeAvailable,
            budget,
            skillLevel,
            cookingFor
        });

        res.json({ response: result });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur IA' });
    }
});

module.exports = router;