import express from 'express';
import reelRoutes from './routes/reels.js';
import messageRoutes from './routes/messages.js';

const app = express();

app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'lab05-api' });
});

app.use('/api/v2/reels', reelRoutes);
app.use('/api/v2/rooms', messageRoutes);

app.use((err, _req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  if (err.name === 'ValidationError' || err.name === 'CastError') {
    return res.status(400).json({ error: 'Invalid reel data.' });
  }

  console.error('Request failed:', err.message);
  return res.status(500).json({ error: 'Internal server error.' });
});

export default app;
