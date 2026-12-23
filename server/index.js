import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { connectDB, getStorageMode } from './config/db.js';
import { ensureSeedData } from './data/postsStore.js';
import postsRouter from './routes/posts.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN ? process.env.CLIENT_ORIGIN.split(',') : true,
  })
);
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    storage: getStorageMode(),
    dbConnected: getStorageMode() === 'mongodb',
    uptime: Math.round(process.uptime()),
  });
});

app.use('/api/posts', postsRouter);

const clientDist = path.resolve(__dirname, '../client/dist');
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(clientDist, 'index.html'));
  });
}

app.use((err, _req, res, _next) => {
  console.error('[server error]', err);
  if (err.name === 'CastError') {
    return res.status(400).json({ error: 'Invalid post ID' });
  }
  if (err.name === 'ValidationError') {
    return res.status(400).json({ error: err.message });
  }
  res.status(500).json({ error: 'Internal server error' });
});

async function start() {
  await connectDB();
  await ensureSeedData();
  app.listen(PORT, () => {
    console.log(`[server] TechLog API listening on http://localhost:${PORT}`);
  });
}

start();
