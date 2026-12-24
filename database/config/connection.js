import mongoose from 'mongoose';

let storageMode = 'json';
let lastConnectionError = null;

export async function connectDatabase(mongoUri = process.env.MONGO_URI) {
  const uri = mongoUri?.trim();

  if (!uri) {
    storageMode = 'json';
    lastConnectionError = null;
    console.log('[database] No MONGO_URI configured — using persistent JSON store.');
    return { connected: false, engine: 'json' };
  }

  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 2500,
    });
    storageMode = 'mongodb';
    lastConnectionError = null;
    console.log(`[database] Connected to MongoDB database "${mongoose.connection.name}".`);
    return { connected: true, engine: 'mongodb', name: mongoose.connection.name };
  } catch (err) {
    storageMode = 'json';
    lastConnectionError = err.message;
    console.warn(`[database] MongoDB unavailable (${err.message}) — falling back to JSON store.`);
    return { connected: false, engine: 'json', error: err.message };
  }
}

export async function disconnectDatabase() {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
  storageMode = 'json';
}

export function getDatabaseEngine() {
  return storageMode === 'mongodb' && mongoose.connection.readyState === 1
    ? 'mongodb'
    : 'json';
}

export function getDatabaseStatus() {
  const engine = getDatabaseEngine();
  return {
    engine,
    connected: engine === 'mongodb',
    databaseName: engine === 'mongodb' ? mongoose.connection.name : 'local-json',
    fallbackReason: engine === 'json' ? lastConnectionError : null,
  };
}
