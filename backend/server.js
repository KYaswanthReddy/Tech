import {
  connectDatabase,
  ensureSeedData,
  seedOpportunities,
} from '../database/index.js';
import { env } from './config/env.js';
import { createApp } from './app.js';

async function bootstrap() {
  await connectDatabase(env.mongoUri);
  await ensureSeedData(seedOpportunities);

  const app = createApp();
  app.listen(env.port, () => {
    console.log(`[backend] NextRole API listening on http://localhost:${env.port}`);
  });
}

bootstrap().catch((err) => {
  console.error('[backend] Fatal startup error:', err);
  process.exit(1);
});
