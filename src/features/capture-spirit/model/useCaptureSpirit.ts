import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { Spirit, CaptureResponse } from '@/entities/spirit/model/types';
import { CaptureResponseSchema } from '@/entities/spirit/model/schemas';

async function captureSpirit(spiritId: string): Promise<CaptureResponse> {
  const response = await fetch(`/api/spirits/${spiritId}/capture`, {
    method: 'POST',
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

    onMutate: async (spiritId: string) => {
      await queryClient.cancelQueries({ queryKey: ['spirits'] });

      const previousSpirits = queryClient.getQueryData<Spirit[]>(['spirits']);

      queryClient.setQueryData<Spirit[]>(['spirits'], (old) => {
        if (!old) return old;

        return old.map((spirit) =>
          spirit.id === spiritId
            ? { ...spirit, status: 'captured' as const }
            : spirit
        );
      });

      return { previousSpirits };
    },

    onError: (error, spiritId, context) => {
      if (context?.previousSpirits) {
        queryClient.setQueryData(['spirits'], context.previousSpirits);
      }
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['spirits'] });
    },
  });
}
