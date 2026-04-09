/**
 * Type definitions for Call Detection System
 */

export interface IncomingCallEvent {
  phoneNumber: string;
  timestamp: number;
}

export interface CallDetectionModuleInterface {
  requestCallScreeningRole: () => Promise<string>;
  checkCallScreeningPermission: () => Promise<boolean>;
  simulateIncomingCall: (phoneNumber: string) => void;
  addListener: (eventName: string) => void;
  removeListeners: (count: number) => void;
}

export interface CallAnalysisResult {
  phoneNumber: string;
  isScam: boolean;
  confidence: number;
  reason?: string;
  timestamp: number;
}

export interface CallDetectionState {
  hasPermission: boolean;
  incomingCall: IncomingCallEvent | null;
  isAnalyzing: boolean;
}
