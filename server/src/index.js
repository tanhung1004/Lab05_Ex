import 'dotenv/config';
import app from './app.js';
import { connectDatabase } from './config/database.js';

const port = Number(process.env.PORT) || 3000;

app.listen(port, () => {
  console.log(`Lab 05 API listening on http://localhost:${port}`);
});

connectDatabase().catch((error) => {
  console.error('MongoDB connection failed:', error.message);
});
