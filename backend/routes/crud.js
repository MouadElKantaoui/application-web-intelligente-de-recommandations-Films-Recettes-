const express = require('express');
const router = express.Router();

const {
    getAllRecommendations,
    createRecommendation,
    updateRecommendation,
    deleteRecommendation
} = require('../services/localDb');

router.get('/recommendations', async (req, res) => {
    try {
        const { category } = req.query;

        const results = await getAllRecommendations(category);

        res.json({ results });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur récupération' });
    }
});

router.post('/recommendations', async (req, res) => {
    try {
        const data = req.body;

        const result = await createRecommendation(data);

        res.json({
            message: 'Recommandation ajoutée',
            result
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur ajout' });
    }
});

router.put('/recommendations', async (req, res) => {
    try {
        const { id, ...data } = req.body;

        const result = await updateRecommendation(id, data);

        res.json({
            message: 'Recommandation mise à jour',
            result
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur update' });
    }
});

router.delete('/recommendations', async (req, res) => {
    try {
        const { id } = req.query;

        const result = await deleteRecommendation(id);

        res.json({
            message: 'Recommandation supprimée',
            result
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur suppression' });
    }
});

module.exports = router;