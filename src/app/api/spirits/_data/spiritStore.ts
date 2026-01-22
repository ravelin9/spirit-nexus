/**
 * In-memory Spirit Store
 *
 * ВАЖНО: Это временное решение для development/prototype режима.
 *
 * Ограничения:
 * - Данные хранятся только в памяти процесса Node.js
 * - Данные сбрасываются при перезапуске сервера
 * - Не подходит для production с несколькими worker процессами
 * - Каждый инстанс сервера будет иметь свою копию данных
 *
 * Для production рекомендуется:
 * - SQLite для простых проектов
 * - PostgreSQL/MySQL для масштабируемых решений
 * - Redis для in-memory caching с persistence
 */

import { Spirit } from '@/entities/spirit/model/types';
import { mockSpirits } from './mockSpirits';

class SpiritStore {
  private spirits: Spirit[];

  constructor() {
    this.spirits = JSON.parse(JSON.stringify(mockSpirits));
  }

  getAll(): Spirit[] {
    return this.spirits;
  }

  findById(id: string): Spirit | undefined {
    return this.spirits.find((s) => s.id === id);
  }

  update(id: string, updates: Partial<Spirit>): Spirit | undefined {
    const spirit = this.spirits.find((s) => s.id === id);
    if (spirit) {
      Object.assign(spirit, updates);
    }
    return spirit;
  }

  reset(): void {
    this.spirits = JSON.parse(JSON.stringify(mockSpirits));
  }
}

// Используем global для сохранения состояния между hot-reload в dev режиме
declare global {
  var spiritStoreInstance: SpiritStore | undefined;
}

export function getSpiritStore(): SpiritStore {
  if (!global.spiritStoreInstance) {
    global.spiritStoreInstance = new SpiritStore();
  }
  return global.spiritStoreInstance;
}
