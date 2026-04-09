import { NativeModules, NativeEventEmitter, Platform, PermissionsAndroid } from 'react-native';

const { VoiceAnalysisModule } = NativeModules;

export interface RiskUpdate {
  score: number;
  level: 'LOW' | 'MEDIUM' | 'HIGH';
  color: string;
  confidence: number;
  explanation: string;
  indicators: string[];
  timestamp: number;
}

export interface TranscriptionUpdate {
  text: string;
  timestamp: number;
}

export interface ErrorUpdate {
  error: string;
  timestamp: number;
}

class VoiceAnalysisService {
  private eventEmitter: NativeEventEmitter | null = null;
  private module: any;

  constructor() {
    if (Platform.OS === 'android' && VoiceAnalysisModule) {
      this.module = VoiceAnalysisModule;
      this.eventEmitter = new NativeEventEmitter(VoiceAnalysisModule);
    } else {
      this.module = {
        startAnalysis: () => Promise.reject('Not available'),
        stopAnalysis: () => Promise.reject('Not available'),
        isAnalyzing: () => Promise.resolve(false),
        checkMicrophonePermission: () => Promise.resolve(false),
        simulateScamText: () => Promise.reject('Not available'),
      };
    }
  }

  async requestMicrophonePermission(): Promise<boolean> {
    if (Platform.OS !== 'android') {
      return false;
    }

    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
        {
          title: 'Microphone Permission',
          message: 'This app needs access to your microphone for voice analysis during calls.',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        }
      );

      return granted === PermissionsAndroid.RESULTS.GRANTED;
    } catch (error) {
      console.error('Error requesting microphone permission:', error);
      return false;
    }
  }

  async checkMicrophonePermission(): Promise<boolean> {
    try {
      return await this.module.checkMicrophonePermission();
    } catch (error) {
      console.error('Error checking permission:', error);
      return false;
    }
  }

  async startAnalysis(): Promise<string> {
    return this.module.startAnalysis();
  }

  async stopAnalysis(): Promise<string> {
    return this.module.stopAnalysis();
  }

  async isAnalyzing(): Promise<boolean> {
    return this.module.isAnalyzing();
  }

  async simulateScamText(text: string): Promise<string> {
    return this.module.simulateScamText(text);
  }

  addRiskListener(callback: (update: RiskUpdate) => void): () => void {
    if (!this.eventEmitter) {
      return () => {};
    }

    const subscription = this.eventEmitter.addListener('onRiskUpdate', callback);
    return () => subscription.remove();
  }

  addTranscriptionListener(callback: (update: TranscriptionUpdate) => void): () => void {
    if (!this.eventEmitter) {
      return () => {};
    }

    const subscription = this.eventEmitter.addListener('onTranscription', callback);
    return () => subscription.remove();
  }

  addErrorListener(callback: (update: ErrorUpdate) => void): () => void {
    if (!this.eventEmitter) {
      return () => {};
    }

    const subscription = this.eventEmitter.addListener('onError', callback);
    return () => subscription.remove();
  }
}

export default new VoiceAnalysisService();
