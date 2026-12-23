import mongoose from 'mongoose';

let storageMode = 'local';

export async function connectDB() {
  const uri = process.env.MONGO_URI?.trim();

  if (!uri) {
    console.log('[db] No MONGO_URI configured — using persistent local JSON store.');
    storageMode = 'local';
    return false;
  }

  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 2500 });
    storageMode = 'mongodb';
    console.log(`[db] Connected to MongoDB: ${mongoose.connection.name}`);
    return true;
  } catch (err) {
    console.warn(`[db] MongoDB unavailable (${err.message}) — falling back to local JSON store.`);
    storageMode = 'local';
    return false;
  }
}

export function getStorageMode() {
  return storageMode === 'mongodb' && mongoose.connection.readyState === 1
    ? 'mongodb'
    : 'local';
}
