'use client';

import { useState, useCallback } from 'react';

export interface NotificationData {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}

export function useNotification() {
  const [notifications, setNotifications] = useState<NotificationData[]>([]);

  const showNotification = useCallback(
    (type: NotificationData['type'], message: string) => {
      const id = `${Date.now()}-${Math.random()}`;
      setNotifications((prev) => [...prev, { id, type, message }]);
    },
    []
  );

  const removeNotification = useCallback((id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const showSuccess = useCallback(
    (message: string) => showNotification('success', message),
    [showNotification]
  );

  const showError = useCallback(
    (message: string) => showNotification('error', message),
    [showNotification]
  );

  const showInfo = useCallback(
    (message: string) => showNotification('info', message),
    [showNotification]
  );

  return {
    notifications,
    showNotification,
    showSuccess,
    showError,
    showInfo,
    removeNotification,
  };
}
