import { useCallback, useEffect, useRef, useState } from 'react';
import AgentConsentDialog from './AgentConsentDialog.jsx';
import { useSupportMessageMcp } from '../../hooks/useSupportMessageMcp.js';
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
  const [pendingConfirmation, setPendingConfirmation] = useState(null);
  const pendingConfirmationRef = useRef(null);
  const handleMessage = useCallback((message) => {
    setMessages((currentMessages) => [...currentMessages, message].slice(-50));
  }, []);
  const { isConfigured: isPusherConfigured } = useRealtimeRoom(roomId, handleMessage);
  const requestPageConfirmation = useCallback((prompt, signal) => new Promise((resolve) => {
    pendingConfirmationRef.current?.settle(false);
    let settled = false;
    const settle = (confirmed) => {
      if (settled) return;
      settled = true;
      signal?.removeEventListener('abort', handleAbort);
      if (pendingConfirmationRef.current?.settle === settle) {
        pendingConfirmationRef.current = null;
        setPendingConfirmation(null);
      }
      resolve(confirmed);
    };
    const handleAbort = () => settle(false);

    pendingConfirmationRef.current = { prompt, settle };
    setPendingConfirmation({ prompt, settle });
    if (signal?.aborted) handleAbort();
    else signal?.addEventListener('abort', handleAbort, { once: true });
  }), []);
  const agentToolStatus = useSupportMessageMcp(roomId, requestPageConfirmation);

  useEffect(() => () => {
    const pending = pendingConfirmationRef.current;
    pendingConfirmationRef.current = null;
    pending?.settle(false);
  }, []);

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
        <p className="connection-status" role="status">
          {agentToolStatus === 'ready'
            ? 'Công cụ gửi hỗ trợ cho agent đã sẵn sàng; luôn cần xác nhận của bạn.'
            : agentToolStatus === 'checking'
              ? 'Đang kiểm tra hỗ trợ WebMCP…'
              : 'WebMCP chưa khả dụng; chức năng realtime vẫn hoạt động bình thường.'}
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
      <AgentConsentDialog
        prompt={pendingConfirmation?.prompt}
        onConfirm={() => pendingConfirmation?.settle(true)}
        onCancel={() => pendingConfirmation?.settle(false)}
      />
    </main>
  );
}
