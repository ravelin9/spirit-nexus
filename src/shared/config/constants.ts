export const API_BASE_URL = '/api';

export const ENDPOINTS = {
  SPIRITS: `${API_BASE_URL}/spirits`,
  SPIRITS_EVENTS: `${API_BASE_URL}/spirits/events`,
  CAPTURE_SPIRIT: (id: string) => `${API_BASE_URL}/spirits/${id}/capture`,
} as const;

export const SSE_RECONNECT_INTERVAL = 3000;
export const NOTIFICATION_AUTO_DISMISS_TIMEOUT = 5000;
export const THREAT_UPDATE_INTERVAL = 5000;
