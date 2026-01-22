import { ThreatLevel } from '../../model/types';
import styles from './ThreatBadge.module.scss';

export interface ThreatBadgeProps {
  level: ThreatLevel;
}

export function ThreatBadge({ level }: ThreatBadgeProps) {
  return (
    <span className={`${styles.root} ${styles[level]}`}>
      {level.toUpperCase()}
    </span>
  );
}
