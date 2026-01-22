import { getSpiritStore } from '../_data/spiritStore';
import { ThreatLevel, SpiritUpdateEvent } from '@/entities/spirit/model/types';

const THREAT_LEVELS: ThreatLevel[] = ['low', 'medium', 'high', 'critical'];

function generateRandomThreatChange(): SpiritUpdateEvent {
  const store = getSpiritStore();
  const activeSpirits = store.getAll().filter((s) => s.status === 'active');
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

  const stream = new ReadableStream({
    start(controller) {
      const interval = setInterval(() => {
        const event = generateRandomThreatChange();
        const data = `data: ${JSON.stringify(event)}\n\n`;
        controller.enqueue(encoder.encode(data));
      }, 5000);

      const cleanup = () => {
        clearInterval(interval);
      };

      (controller as any).cleanup = cleanup;
    },
    cancel() {
      if ((this as any).cleanup) {
        (this as any).cleanup();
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
