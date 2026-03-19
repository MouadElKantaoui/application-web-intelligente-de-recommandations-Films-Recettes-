const axios = require('axios');

const OMDB_API_KEY = 'de287c44'; 
const SPOONACULAR_API_KEY = 'a6083cfb4ab04788949510a94f04e088'; 

async function searchMovies(query) {
    try {
        const response = await axios.get('http://www.omdbapi.com/', {
            params: {
                s: query,
                apikey: OMDB_API_KEY,
                type: 'movie'
            }
        });

        if (response.data.Response === 'True') {
            return response.data.Search.map(movie => ({
                title: movie.Title
            }));
        }

        return [];
    } catch (error) {
        console.error(error);
        return [];
    }
}

async function searchRecipes(query) {
    try {
        const response = await axios.get('https://api.spoonacular.com/food/ingredients/autocomplete', {
            params: {
                query: query,
                apiKey: SPOONACULAR_API_KEY
            }
        });

        return response.data;
    } catch (error) {
        console.error(error);
        return [];
    }
}

module.exports = {
    searchMovies,
    searchRecipes
};