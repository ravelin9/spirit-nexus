import { useQuery } from '@tanstack/react-query';
import type { Spirit } from '../model/types';
import { SpiritListSchema } from '../model/schemas';

async function fetchSpirits(): Promise<Spirit[]> {
  const response = await fetch('/api/spirits');

  if (!response.ok) {
    throw new Error('Failed to fetch spirits');
  }

  const data = await response.json();

  const validated = SpiritListSchema.parse(data.spirits);

  return validated;
}

export function useSpirits() {
  return useQuery({
    queryKey: ['spirits'],
    queryFn: fetchSpirits,
  });
}
