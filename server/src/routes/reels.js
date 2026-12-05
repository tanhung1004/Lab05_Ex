import { Router } from 'express';
import mongoose from 'mongoose';
import Reel from '../models/Reel.js';
import { endorseRateLimit } from '../middleware/writeRateLimit.js';

const router = Router();

router.patch('/:id/endorse', endorseRateLimit, async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: 'Invalid reel id.' });
  }

  if (mongoose.connection.readyState !== mongoose.ConnectionStates.connected) {
    return res.status(503).json({ error: 'Database unavailable.' });
  }

  const reel = await Reel.findByIdAndUpdate(
    req.params.id,
    { $inc: { endorsements: 1 } },
    { new: true, runValidators: true },
  );

  if (!reel) {
    return res.status(404).json({ error: 'Reel not found.' });
  }

  return res.json(reel);
});

export default router;
