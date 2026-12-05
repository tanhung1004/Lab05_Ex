import mongoose from 'mongoose';
import Message from '../models/Message.js';
import { createPusherPublisher } from './pusherPublisher.js';

let messageStream;

export function startMessageChangeStream() {
  if (mongoose.connection.readyState !== mongoose.ConnectionStates.connected) {
    console.info('MongoDB is not connected; message stream is unavailable.');
    return false;
  }

  const pusher = createPusherPublisher();

  if (!pusher) {
    console.info('Pusher server credentials are not set; message stream is disabled.');
    return false;
  }

  messageStream = Message.watch([
    { $match: { operationType: 'insert' } },
  ]);

  messageStream.on('change', (change) => {
    void publishInsertedMessage(pusher, change).catch((error) => {
      console.error('Message broadcast failed:', error.message);
    });
  });

  messageStream.on('error', (error) => {
    console.error('Message change stream failed:', error.message);
  });

  console.info('Watching message inserts.');
  return true;
}

async function publishInsertedMessage(pusher, change) {
  const document = change.fullDocument;

  if (!document) return;

  await pusher.trigger(`room-${document.roomId}`, 'chat-message', {
    ...document,
    _id: document._id.toString(),
  });
}

export async function stopMessageChangeStream() {
  if (!messageStream) return;

  await messageStream.close();
  messageStream = undefined;
  console.info('Message change stream closed.');
}
