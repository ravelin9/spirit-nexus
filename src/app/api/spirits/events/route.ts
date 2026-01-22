import { getSpiritStore } from '../_data/spiritStore';
import { ThreatLevel, SpiritUpdateEvent } from '@/entities/spirit/model/types';

const THREAT_LEVELS: ThreatLevel[] = ['low', 'medium', 'high', 'critical'];

function generateRandomThreatChange(): SpiritUpdateEvent | null {
  const store = getSpiritStore();
  const activeSpirits = store.getAll().filter((s) => s.status === 'active');

  if (activeSpirits.length === 0) {
    return null;
  }

  const randomSpirit = activeSpirits[Math.floor(Math.random() * activeSpirits.length)];

  const availableLevels = THREAT_LEVELS.filter((l) => l !== randomSpirit.threatLevel);
  const newThreatLevel = availableLevels[Math.floor(Math.random() * availableLevels.length)];

  store.update(randomSpirit.id, { threatLevel: newThreatLevel });

  return {
    type: 'THREAT_CHANGE',
    spiritId: randomSpirit.id,
    newThreatLevel,
    timestamp: Date.now(),
  };
}

export async function GET() {
  const encoder = new TextEncoder();
  let intervalId: NodeJS.Timeout | null = null;
  let isActive = true;

  const stream = new ReadableStream({
    start(controller) {
      intervalId = setInterval(() => {
        if (!isActive) {
          return;
        }

        try {
          const event = generateRandomThreatChange();

          if (!event) {
            return;
          }

          const data = `data: ${JSON.stringify(event)}\n\n`;
          controller.enqueue(encoder.encode(data));
        } catch (error) {
          if (intervalId) {
            clearInterval(intervalId);
            intervalId = null;
          }
          isActive = false;
          console.error('SSE error:', error);
        }
      }, 5000);
    },
    cancel() {
      isActive = false;
      if (intervalId) {
        clearInterval(intervalId);
        intervalId = null;
      }
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
    },
  });
}
