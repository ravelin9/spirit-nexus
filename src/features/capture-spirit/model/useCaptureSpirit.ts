import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { Spirit, CaptureResponse, ThreatLevel } from '@/entities/spirit/model/types';
import { CaptureResponseSchema } from '@/entities/spirit/model/schemas';

async function captureSpirit(params: { spiritId: string; currentThreatLevel: ThreatLevel }): Promise<CaptureResponse> {
  const response = await fetch(`/api/spirits/${params.spiritId}/capture`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      currentThreatLevel: params.currentThreatLevel,
    }),
  });

  if (!response.ok) {
    throw new Error('Failed to capture spirit');
  }

  const data = await response.json();

  const validated = CaptureResponseSchema.parse(data);

  if (!validated.success) {
    throw new Error(validated.error || 'Capture failed');
  }

  return validated;
}

export function useCaptureSpirit() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: captureSpirit,

    onMutate: async (params: { spiritId: string; currentThreatLevel: ThreatLevel }) => {
      await queryClient.cancelQueries({ queryKey: ['spirits'] });

      const previousSpirits = queryClient.getQueryData<Spirit[]>(['spirits']);

      queryClient.setQueryData<Spirit[]>(['spirits'], (old) => {
        if (!old) return old;

        return old.map((spirit) =>
          spirit.id === params.spiritId
            ? { ...spirit, status: 'captured' as const }
            : spirit
        );
      });

      return { previousSpirits };
    },

    onError: (_error, _params, context) => {
      if (context?.previousSpirits) {
        queryClient.setQueryData(['spirits'], context.previousSpirits);
      }
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['spirits'] });
    },
  });
}
