const axios = require('axios');

const OPENROUTER_API_KEY = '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';

async function queryAIGenerator(query) {
    try {
        const { selectedMovies, mood, watchTime, watchWith } = query;

        const prompt = `
Tu es un expert en cinéma.

Films disponibles : ${selectedMovies.join(', ')}

Préférences :
- Humeur : ${mood}
- Temps disponible : ${watchTime}
- Avec qui : ${watchWith}

Choisis un seul film parmi la liste et explique clairement pourquoi il convient.
Réponse simple et courte.
`;

        const response = await axios.post(
            'https://openrouter.ai/api/v1/chat/completions',
            {
                model: 'openrouter/free',
                messages: [
                    { role: 'user', content: prompt }
                ]
            },
            {
                headers: {
                    Authorization: `Bearer ${OPENROUTER_API_KEY}`,
                    'Content-Type': 'application/json',
                    'HTTP-Referer': 'http://localhost:3000',
                    'X-Title': 'code-laboratoire1'
                }
            }
        );

        return response.data.choices[0].message.content;
    } catch (error) {
        console.error('Erreur OpenRouter films :', error.response?.data || error.message);

        if (error.response?.status === 402) {
            return "Erreur OpenRouter : crédits insuffisants ou modèle gratuit non disponible pour ce compte.";
        }

        return "Erreur avec l'IA";
    }
}

async function queryAIGeneratorForRecipes(query) {
    try {
        const { selectedRecipes, diet, timeAvailable, budget, skillLevel, cookingFor } = query;

        const prompt = `
Tu es un expert en cuisine.

Recettes disponibles : ${selectedRecipes.join(', ')}

Préférences :
- Régime : ${diet}
- Temps disponible : ${timeAvailable}
- Budget : ${budget}
- Niveau : ${skillLevel}
- Nombre de personnes : ${cookingFor}

Choisis une seule recette parmi la liste et explique clairement pourquoi elle convient.
Réponse simple et courte.
`;

        const response = await axios.post(
            'https://openrouter.ai/api/v1/chat/completions',
            {
                model: 'openrouter/free',
                messages: [
                    { role: 'user', content: prompt }
                ]
            },
            {
                headers: {
                    Authorization: `Bearer ${OPENROUTER_API_KEY}`,
                    'Content-Type': 'application/json',
                    'HTTP-Referer': 'http://localhost:3000',
                    'X-Title': 'code-laboratoire1'
                }
            }
        );

        return response.data.choices[0].message.content;
    } catch (error) {
        console.error('Erreur OpenRouter recettes :', error.response?.data || error.message);

        if (error.response?.status === 402) {
            return "Erreur OpenRouter : crédits insuffisants ou modèle gratuit non disponible pour ce compte.";
        }

        return "Erreur avec l'IA";
    }
}

module.exports = {
    queryAIGenerator,
    queryAIGeneratorForRecipes
};