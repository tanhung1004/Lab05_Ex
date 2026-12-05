import { useEffect, useState } from 'react';
import { queryEvidenceClips } from '../features/evidence/evidenceClips.js';
import { getModelContext } from '../lib/modelContext.js';

const TOOL_NAME = 'searchEvidenceClips';

export function useEvidenceMcp() {
  const [status, setStatus] = useState('checking');

  useEffect(() => {
    const modelContext = getModelContext();

    if (
      !modelContext
      || typeof modelContext.registerTool !== 'function'
    ) {
      setStatus('unsupported');
      return undefined;
    }

    let disposed = false;
    let registered = false;
    const registrationController = new AbortController();

    const unregister = () => {
      if (!registered) return;
      registered = false;
      registrationController.abort();

      try {
        const result = modelContext.unregisterTool?.(TOOL_NAME);
        if (result && typeof result.catch === 'function') {
          result.catch(() => {});
        }
      } catch {
        // Tool cleanup must not interrupt React unmounting.
      }
    };

    try {
      const registration = modelContext.registerTool({
        name: TOOL_NAME,
        description: 'Search the evidence clips by player name. This tool only reads demo clip data.',
        inputSchema: {
          type: 'object',
          properties: {
            player: {
              type: 'string',
              description: 'Player name or partial name to search for.',
              minLength: 1,
              maxLength: 120,
            },
          },
          required: ['player'],
          additionalProperties: false,
        },
        annotations: { readOnlyHint: true },
        execute: async ({ player } = {}) => {
          if (typeof player !== 'string' || !player.trim() || player.length > 120) {
            throw new TypeError('player must be a non-empty string of at most 120 characters.');
          }

          return queryEvidenceClips({ player, limit: 10 });
        },
      }, { signal: registrationController.signal });

      Promise.resolve(registration).then(
        () => {
          registered = true;
          if (disposed) {
            unregister();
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
      if (registered) unregister();
    };
  }, []);

  return status;
}
