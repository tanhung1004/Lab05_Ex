import { getFirebaseIdToken } from './firebaseAuth.js';

export async function postMessageToApi(roomId, text, { signal } = {}) {
  const token = await getFirebaseIdToken();
  const response = await fetch(`/api/v2/rooms/${encodeURIComponent(roomId)}/messages`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ text }),
    signal,
  });

  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(result.error || 'Could not send the message.');
  }

  return result;
}
