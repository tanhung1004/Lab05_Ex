import { getFirebaseAdminAuth } from '../config/firebaseAdmin.js';

export async function requireFirebaseToken(req, res, next) {
  let auth;

  try {
    auth = getFirebaseAdminAuth();
  } catch {
    return res.status(503).json({ error: 'Authentication service unavailable.' });
  }

  if (!auth) {
    return res.status(503).json({ error: 'Authentication service is not configured.' });
  }

  const authorization = req.get('authorization') || '';
  const match = authorization.match(/^Bearer\s+(.+)$/i);

  if (!match) {
    return res.status(401).json({ error: 'Firebase ID token required.' });
  }

  try {
    req.auth = await auth.verifyIdToken(match[1]);
    return next();
  } catch {
    return res.status(401).json({ error: 'Invalid or expired Firebase ID token.' });
  }
}
