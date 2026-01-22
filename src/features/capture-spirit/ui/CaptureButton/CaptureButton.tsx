import { Spinner } from '@/shared/ui/Spinner';
import styles from './CaptureButton.module.scss';

export interface CaptureButtonProps {
  spiritId: string;
  disabled?: boolean;
  isCapturing?: boolean;
  onCapture: (spiritId: string) => void;
}

export function CaptureButton({
  spiritId,
  disabled = false,
  isCapturing = false,
  onCapture,
}: CaptureButtonProps) {
  const handleClick = () => {
    if (!disabled && !isCapturing) {
      onCapture(spiritId);
    }
  };

  return (
    <button
      className={`${styles.button} ${(disabled || isCapturing) ? styles.disabled : ''}`}
      onClick={handleClick}
      disabled={disabled || isCapturing}
    >
      {isCapturing ? (
        <>
          <Spinner size="small" />
          <span>Capturing...</span>
        </>
      ) : (
        'Capture'
      )}
    </button>
  );
}
