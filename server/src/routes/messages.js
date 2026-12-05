import { Router } from 'express';
import mongoose from 'mongoose';
import Message from '../models/Message.js';
import { requireFirebaseToken } from '../middleware/requireFirebaseToken.js';
import { messagePostRateLimit } from '../middleware/writeRateLimit.js';

const router = Router();
const validRoomId = /^[a-zA-Z0-9_-]{1,80}$/;

router.use(requireFirebaseToken);

router.get('/:roomId/messages', async (req, res) => {
  if (!validRoomId.test(req.params.roomId)) {
    return res.status(400).json({ error: 'Invalid room id.' });
  }

  if (mongoose.connection.readyState !== mongoose.ConnectionStates.connected) {
    return res.status(503).json({ error: 'Database unavailable.' });
  }

  const messages = await Message.find({ roomId: req.params.roomId })
    .sort({ createdAt: -1 })
    .limit(50)
    .lean();

  return res.json(
    messages.reverse().map((message) => ({
      ...message,
      _id: message._id.toString(),
    })),
  );
});

router.post('/:roomId/messages', messagePostRateLimit, async (req, res) => {
  if (!validRoomId.test(req.params.roomId)) {
    return res.status(400).json({ error: 'Invalid room id.' });
  }

  if (mongoose.connection.readyState !== mongoose.ConnectionStates.connected) {
    return res.status(503).json({ error: 'Database unavailable.' });
  }

  const text = typeof req.body?.text === 'string' ? req.body.text.trim() : '';

  if (!text || text.length > 2000) {
    return res.status(400).json({ error: 'Message must contain 1–2000 characters.' });
  }

  const message = await Message.create({
    roomId: req.params.roomId,
    senderUid: req.auth.uid,
    senderName: (req.auth.name || req.auth.email || 'Player').slice(0, 120),
    role: req.auth.admin === true ? 'admin' : 'user',
    text,
  });

  return res.status(201).json({
    ...message.toObject(),
    _id: message._id.toString(),
  });
});

export default router;
