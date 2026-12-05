import { rateLimit } from 'express-rate-limit';

const rateLimitResponse = { error: 'Too many write requests. Try again in one minute.' };

export const endorseRateLimit = rateLimit({
  windowMs: 60_000,
  limit: 30,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: rateLimitResponse,
});

export const messagePostRateLimit = rateLimit({
  windowMs: 60_000,
  limit: 10,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: rateLimitResponse,
});
