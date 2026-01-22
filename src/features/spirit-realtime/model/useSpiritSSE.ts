'use client';

import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import type { Spirit, SpiritUpdateEvent } from '@/entities/spirit/model/types';
import { SpiritUpdateEventSchema } from '@/entities/spirit/model/schemas';

export function useSpiritSSE() {
  const queryClient = useQueryClient();

  useEffect(() => {
    const eventSource = new EventSource('/api/spirits/events');

    eventSource.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);

        const parsed = SpiritUpdateEventSchema.safeParse(data);

        if (!parsed.success) {
          console.error('Invalid SSE event:', parsed.error);
          return;
        }

        const updateEvent: SpiritUpdateEvent = parsed.data;

        queryClient.setQueryData<Spirit[]>(['spirits'], (old) => {
          if (!old) return old;

          return old.map((spirit) =>
            spirit.id === updateEvent.spiritId
              ? { ...spirit, threatLevel: updateEvent.newThreatLevel }
              : spirit
          );
        });
      } catch (error) {
        console.error('Error processing SSE event:', error);
      }
    };

    eventSource.onerror = (error) => {
      console.error('SSE connection error:', error);
      eventSource.close();
    };

    return () => {
      eventSource.close();
    };
  }, [queryClient]);
}
