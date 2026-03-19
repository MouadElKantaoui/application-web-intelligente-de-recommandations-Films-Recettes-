const express = require('express');
const cors = require('cors');
const searchRoutes = require('./routes/search');
const generateRoutes = require('./routes/generate');
const localDbRoutes = require('./routes/crud');
const { connectDB } = require('./config/db');


const app = express();

app.use(cors());
app.use(express.json());


app.use('/search', searchRoutes);
app.use('/generate', generateRoutes);
app.use('/crud', localDbRoutes);

async function startServer() {
  try {

    await connectDB();

    app.listen(5000, () => {
      console.log(`\nLifeLog Hub API Server running on http://localhost:${5000}`);
    });

  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();