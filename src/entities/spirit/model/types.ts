export type ThreatLevel = 'low' | 'medium' | 'high' | 'critical';
export type SpiritStatus = 'active' | 'captured';

export interface Spirit {
  id: string;
  name: string;
  threatLevel: ThreatLevel;
  location: string;
  status: SpiritStatus;
}

export interface SpiritUpdateEvent {
  type: 'THREAT_CHANGE';
  spiritId: string;
  newThreatLevel: ThreatLevel;
  timestamp: number;
}

export interface CaptureResponse {
  success: boolean;
  spirit?: Spirit;
  error?: string;
}
