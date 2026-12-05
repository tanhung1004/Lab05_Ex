import { useEffect, useRef } from 'react';
import Pusher from 'pusher-js';

const PUSHER_KEY = import.meta.env.VITE_PUSHER_KEY;
const PUSHER_CLUSTER = import.meta.env.VITE_PUSHER_CLUSTER;
const PUSHER_CONFIGURED = Boolean(PUSHER_KEY && PUSHER_CLUSTER);

export function useRealtimeRoom(roomId, onMessage) {
  const onMessageRef = useRef(onMessage);

  useEffect(() => {
    onMessageRef.current = onMessage;
  }, [onMessage]);

  useEffect(() => {
    if (!roomId || !PUSHER_CONFIGURED) return undefined;

    const channelName = `room-${roomId}`;
    const client = new Pusher(PUSHER_KEY, { cluster: PUSHER_CLUSTER });
    const channel = client.subscribe(channelName);
    const handleMessage = (message) => onMessageRef.current?.(message);

    channel.bind('chat-message', handleMessage);

    return () => {
      channel.unbind('chat-message', handleMessage);
      client.unsubscribe(channelName);
      client.disconnect();
    };
  }, [roomId]);

  return { isConfigured: PUSHER_CONFIGURED };
}
