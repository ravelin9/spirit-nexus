import { Spirit } from '../../model/types';
import { ThreatBadge } from '../ThreatBadge';
import styles from './SpiritCard.module.scss';

export interface SpiritCardProps {
  spirit: Spirit;
  onCapture?: (id: string) => void;
  isCapturing?: boolean;
}

export function SpiritCard({ spirit, onCapture, isCapturing = false }: SpiritCardProps) {
  const isCaptured = spirit.status === 'captured';

  return (
    <div className={`${styles.card} ${isCaptured ? styles.captured : ''}`}>
      <div className={styles.header}>
        <h3 className={styles.name}>{spirit.name}</h3>
        <ThreatBadge level={spirit.threatLevel} />
      </div>

      <div className={styles.content}>
        <div className={styles.location}>
          <span className={styles.label}>Location:</span>
          <span className={styles.value}>{spirit.location}</span>
        </div>

        <div className={styles.status}>
          <span className={styles.label}>Status:</span>
          <span className={`${styles.statusBadge} ${styles[spirit.status]}`}>
            {spirit.status.toUpperCase()}
          </span>
        </div>
      </div>

      {onCapture && (
        <div className={styles.footer}>
          <button
            className={styles.captureButton}
            onClick={() => onCapture(spirit.id)}
            disabled={isCaptured || isCapturing}
          >
            {isCapturing ? 'Capturing...' : isCaptured ? 'Captured' : 'Capture'}
          </button>
        </div>
      )}
    </div>
  );
}
