import 'dotenv/config';
import { connectDatabase, disconnectDatabase } from '../config/connection.js';
import { ensureSeedData } from '../adapters/index.js';
import { seedOpportunities } from './opportunities.js';

const reset = process.argv.includes('--reset');

async function main() {
  await connectDatabase();
  const result = await ensureSeedData(seedOpportunities, { reset });

  if (result.skipped) {
    console.log('[seed] Database already contains opportunities. Pass --reset to overwrite.');
  } else {
    console.log(`[seed] Inserted ${result.inserted} opportunities successfully.`);
  }

  await disconnectDatabase();
}

main().catch(async (err) => {
  console.error('[seed] Failed:', err);
  await disconnectDatabase();
  process.exit(1);
});
