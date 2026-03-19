const { ObjectId } = require('mongodb');
const { getDb } = require('../config/db');

async function getAllRecommendations(category) {
    const db = getDb();
    return await db.collection('recommendations').find({ category }).toArray();
}

async function createRecommendation(data) {
    const db = getDb();
    const result = await db.collection('recommendations').insertOne(data);
    return await db.collection('recommendations').findOne({ _id: result.insertedId });
}

async function updateRecommendation(id, data) {
    const db = getDb();
    return await db.collection('recommendations').updateOne(
        { _id: new ObjectId(id) },
        { $set: data }
    );
}

async function deleteRecommendation(id) {
    const db = getDb();
    return await db.collection('recommendations').deleteOne({
        _id: new ObjectId(id)
    });
}

module.exports = {
    getAllRecommendations,
    createRecommendation,
    updateRecommendation,
    deleteRecommendation
};