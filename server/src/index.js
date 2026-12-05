import 'dotenv/config';
import mongoose from 'mongoose';
import app from './app.js';
import { connectDatabase } from './config/database.js';
import { startMessageChangeStream, stopMessageChangeStream } from './services/messageChangeStream.js';

const port = Number(process.env.PORT) || 3000;

const server = app.listen(port, () => {
  console.log(`Lab 05 API listening on http://localhost:${port}`);
});

connectDatabase()
  .then((connected) => {
    if (connected) startMessageChangeStream();
  })
  .catch((error) => {
    console.error('MongoDB connection failed:', error.message);
  });

let shuttingDown = false;
async function shutdown(signal) {
  if (shuttingDown) return;
  shuttingDown = true;
  console.info(`${signal} received; closing server resources.`);

  server.close(async (error) => {
    if (error) console.error('HTTP server shutdown failed:', error.message);
    try {
      await stopMessageChangeStream();
      await mongoose.disconnect();
    } catch (shutdownError) {
      console.error('Resource shutdown failed:', shutdownError.message);
    }
    process.exitCode = error ? 1 : 0;
  });
}

process.on('SIGINT', () => void shutdown('SIGINT'));
process.on('SIGTERM', () => void shutdown('SIGTERM'));
