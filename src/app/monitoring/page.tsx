'use client';

import { useSpirits } from '@/entities/spirit/api/spiritApi';
import { useCaptureSpirit } from '@/features/capture-spirit/model/useCaptureSpirit';
import { useSpiritSSE } from '@/features/spirit-realtime/model/useSpiritSSE';
import { SpiritList } from '@/widgets/spirit-list';
import { NotificationContainer } from '@/shared/ui/Notification';
import { useNotification } from '@/shared/ui/Notification/useNotification';
import styles from './page.module.scss';

export default function MonitoringPage() {
  const { data: spirits, isLoading, error, refetch } = useSpirits();
  const captureMutation = useCaptureSpirit();
  const { notifications, showSuccess, showError, removeNotification } =
    useNotification();

  useSpiritSSE();

  const handleCapture = async (spiritId: string) => {
    const spirit = spirits?.find((s) => s.id === spiritId);

    if (!spirit) {
      showError('Spirit not found');
      return;
    }

    try {
      await captureMutation.mutateAsync({
        spiritId,
        currentThreatLevel: spirit.threatLevel,
      });
      showSuccess('Spirit captured successfully!');
    } catch (error) {
      showError(
        error instanceof Error
          ? error.message
          : 'Failed to capture spirit. Please try again.'
      );
    }
  };

  const handleRetry = () => {
    refetch();
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Spirit Nexus</h1>
        <p className={styles.subtitle}>
          Yokai Monitoring Dashboard - Tokyo Districts
        </p>
      </header>

      <main className={styles.main}>
        <SpiritList
          spirits={spirits}
          isLoading={isLoading}
          error={error}
          onCapture={handleCapture}
          capturingId={captureMutation.isPending ? captureMutation.variables?.spiritId : undefined}
          onRetry={handleRetry}
        />
      </main>

      <NotificationContainer
        notifications={notifications}
        onRemove={removeNotification}
      />
    </div>
  );
}
