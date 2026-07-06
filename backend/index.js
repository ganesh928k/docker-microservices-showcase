const express = require('express');
const { createClient } = require('redis');
const { Pool } = require('pg');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Redis Client Setup
const redisClient = createClient({
  url: `redis://${process.env.REDIS_HOST}:6379`
});
redisClient.on('error', (err) => console.log('Redis Client Error', err));
redisClient.connect().catch(console.error);

// Postgres Client Setup
const pgClient = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: 5432,
});

// Simple Healthcheck Endpoint
app.get('/api/health', (req, res) => {
  res.status(200).send('OK');
});

// Main Stats Endpoint
app.get('/api/stats', async (req, res) => {
  try {
    // Increment a counter in Redis
    const visits = await redisClient.incr('visits');
    
    // Run a simple query in Postgres
    const dbRes = await pgClient.query('SELECT NOW() as time');
    
    res.json({
      message: 'Hello from the Node.js Backend!',
      redis_visits: visits,
      postgres_time: dbRes.rows[0].time
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Backend API listening on port ${PORT}`);
});
