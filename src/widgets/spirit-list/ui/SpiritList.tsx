'use client';

import { Spirit } from '@/entities/spirit/model/types';
import { SpiritCard } from '@/entities/spirit/ui/SpiritCard';
import { Spinner } from '@/shared/ui/Spinner';
import styles from './SpiritList.module.scss';

export interface SpiritListProps {
  spirits?: Spirit[];
  isLoading?: boolean;
  error?: Error | null;
  onCapture?: (id: string) => void;
  capturingId?: string;
  onRetry?: () => void;
}

export function SpiritList({
  spirits = [],
  isLoading = false,
  error = null,
  onCapture,
  capturingId,
  onRetry,
}: SpiritListProps) {
  if (isLoading) {
    return (
      <div className={styles.center}>
        <Spinner size="large" />
        <p className={styles.message}>Loading spirits...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.center}>
        <div className={styles.error}>
          <p className={styles.errorMessage}>Failed to load spirits</p>
          <p className={styles.errorDetail}>{error.message}</p>
          {onRetry && (
            <button className={styles.retryButton} onClick={onRetry}>
              Retry
            </button>
          )}
        </div>
      </div>
    );
  }

  if (spirits.length === 0) {
    return (
      <div className={styles.center}>
        <p className={styles.message}>No spirits found</p>
      </div>
    );
  }

  return (
    <div className={styles.grid}>
      {spirits.map((spirit) => (
        <SpiritCard
          key={spirit.id}
          spirit={spirit}
          onCapture={onCapture}
          isCapturing={capturingId === spirit.id}
        />
      ))}
    </div>
  );
}
