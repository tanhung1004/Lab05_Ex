import { useCallback, useState } from 'react';
import { useRealtimeRoom } from '../../hooks/useRealtimeRoom.js';
import {
  isFirebaseAuthConfigured,
  signInWithGoogle,
} from '../../lib/firebaseAuth.js';

const roomId = 'appeal-room';

export default function RealtimeRoomPage() {
  const [messages, setMessages] = useState([]);
  const [userName, setUserName] = useState('');
  const [authError, setAuthError] = useState('');
  const handleMessage = useCallback((message) => {
    setMessages((currentMessages) => [...currentMessages, message].slice(-50));
  }, []);
  const { isConfigured: isPusherConfigured } = useRealtimeRoom(roomId, handleMessage);

  async function handleSignIn() {
    setAuthError('');

    try {
      const result = await signInWithGoogle();
      setUserName(result.user.displayName || result.user.email || 'Đã đăng nhập');
    } catch {
      setAuthError('Không thể đăng nhập. Kiểm tra cấu hình Firebase và thử lại.');
    }
  }

  return (
    <main className="message-page panel">
      <header className="message-heading">
        <p className="eyebrow">EXERCISE 2.1 · REALTIME ROOM</p>
        <h1>Phòng cập nhật</h1>
        <p className="intro">Room: {roomId}</p>
      </header>

      <div className="message-toolbar">
        <p className="connection-status" role="status">
          {isPusherConfigured
            ? 'Đã cấu hình kết nối realtime.'
            : 'Realtime chưa cấu hình; thêm Pusher variables trong client/.env.local.'}
        </p>
        <button
          className="theme-toggle"
          type="button"
          onClick={handleSignIn}
          disabled={!isFirebaseAuthConfigured}
        >
          {userName || 'Đăng nhập Google'}
        </button>
      </div>

      {authError && (
        <p className="message-error" role="alert">
          {authError}
        </p>
      )}

      <section className="message-list" aria-label="Tin nhắn realtime" aria-live="polite">
        {messages.length === 0 ? (
          <p className="evidence-empty">Chưa nhận được tin nhắn nào.</p>
        ) : (
          messages.map((message, index) => (
            <article className="message-item" key={message._id ?? index}>
              <strong>{message.senderName || 'Người chơi'}</strong>
              <p>{message.text || message.message || ''}</p>
            </article>
          ))
        )}
      </section>
    </main>
  );
}
