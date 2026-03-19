const express = require('express');
const router = express.Router();

const { searchMovies, searchRecipes } = require('../services/apiSearcher');

router.get('/movie', async (req, res) => {
    try {
        const query = req.query.q;

        const results = await searchMovies(query);

        res.json({ results });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur serveur' });
    }
});

router.get('/recipe', async (req, res) => {
    try {
        const query = req.query.q;

        const results = await searchRecipes(query);

        res.json({ results });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur serveur' });
    }
});

module.exports = router;