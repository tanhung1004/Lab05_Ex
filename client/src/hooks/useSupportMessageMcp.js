import { useEffect, useState } from 'react';
import { getModelContext } from '../lib/modelContext.js';
import { postMessageToApi } from '../lib/messageApi.js';

const TOOL_NAME = 'sendSupportMessage';

export function useSupportMessageMcp(roomId, requestPageConfirmation) {
  const [status, setStatus] = useState('checking');

  useEffect(() => {
    const modelContext = getModelContext();
    if (!modelContext || typeof modelContext.registerTool !== 'function') {
      setStatus('unsupported');
      return undefined;
    }

    let disposed = false;
    let registered = false;
    const registrationController = new AbortController();

    const unregisterLegacy = () => {
      if (!registered) return;
      registered = false;
      try {
        const result = modelContext.unregisterTool?.(TOOL_NAME);
        if (result && typeof result.catch === 'function') result.catch(() => {});
      } catch {
        // Cleanup should not interrupt route changes or unmounting.
      }
    };

    try {
      const registration = modelContext.registerTool({
        name: TOOL_NAME,
        description: 'Post a message to the public appeal room after the user confirms it.',
        inputSchema: {
          type: 'object',
          properties: {
            roomId: {
              type: 'string',
              description: 'The public appeal room to post in.',
              enum: [roomId],
            },
            message: {
              type: 'string',
              description: 'The appeal message to share.',
              minLength: 1,
              maxLength: 2000,
            },
          },
          required: ['roomId', 'message'],
          additionalProperties: false,
        },
        annotations: { readOnlyHint: false, consequentialHint: true },
        execute: async ({ roomId: requestedRoomId, message } = {}, executionContext = {}) => {
          const { signal } = executionContext;
          if (requestedRoomId !== roomId) {
            return { error: 'This tool can only post to the current appeal room.' };
          }
          if (typeof message !== 'string' || !message.trim() || message.length > 2000) {
            return { error: 'Enter a message containing 1–2000 characters.' };
          }
          if (signal?.aborted) return { error: 'The action was cancelled.' };

          const prompt = `Post this message to the public room ${roomId}?\n\n“${message.trim()}”`;
          const requestInteraction = executionContext.requestUserInteraction
            ?? modelContext.requestUserInteraction;
          const confirmed = typeof requestInteraction === 'function'
            ? await requestInteraction.call(
              executionContext.requestUserInteraction ? executionContext : modelContext,
              { type: 'confirm', prompt },
            )
            : await requestPageConfirmation(prompt, signal);

          if (confirmed !== true) {
            return { error: 'The user cancelled the action.', cancelled: true };
          }
          if (signal?.aborted) return { error: 'The action was cancelled.' };

          try {
            const savedMessage = await postMessageToApi(roomId, message.trim(), { signal });
            return { ok: true, message: savedMessage };
          } catch (error) {
            return { error: error.message || 'Could not send the message.' };
          }
        },
      }, { signal: registrationController.signal });

      Promise.resolve(registration).then(
        () => {
          registered = true;
          if (disposed) {
            unregisterLegacy();
          } else {
            setStatus('ready');
          }
        },
        () => {
          if (!disposed) setStatus('unavailable');
        },
      );
    } catch {
      setStatus('unavailable');
    }

    return () => {
      disposed = true;
      registrationController.abort();
      unregisterLegacy();
    };
  }, [roomId, requestPageConfirmation]);

  return status;
}
