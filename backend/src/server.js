import express from 'express';
import cors from 'cors';
import apiRouter from './routes/api.js';
import { hasDatabase, initDatabase } from './data/db.js';

const app = express();
const PORT = Number(process.env.PORT) || 5001;

app.use(cors());
app.use(express.json({ limit: '1mb' }));

app.get('/', (_req, res) => {
  res.json({
    brand: 'ZYVO',
    tagline: 'Where Elegance Meets Tradition.',
    storage: hasDatabase() ? 'postgresql' : 'json',
    api: '/api/health'
  });
});

app.use('/api', apiRouter);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

async function start() {
  if (hasDatabase()) {
    await initDatabase();
    console.log('Connected to Neon PostgreSQL and verified tables.');
  } else {
    console.log('DATABASE_URL not set; using local JSON store.');
  }

  app.listen(PORT, () => {
    console.log(`ZYVO backend listening on http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error('Failed to start ZYVO backend:', err);
  process.exit(1);
});
