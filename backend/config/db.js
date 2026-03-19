const { MongoClient } = require('mongodb');

const url = 'mongodb://127.0.0.1:27017';
const dbName = 'livelog_db';

let db;

async function connectDB() {
    const client = new MongoClient(url);

    await client.connect();
    console.log('MongoDB connecté');

    db = client.db(dbName);
}

function getDb() {
    return db;
}

module.exports = {
    connectDB,
    getDb
};