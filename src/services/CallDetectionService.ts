import { NativeModules, NativeEventEmitter, Platform } from 'react-native';

interface CallDetectionModuleInterface {
  requestCallScreeningRole: () => Promise<string>;
  checkCallScreeningPermission: () => Promise<boolean>;
  simulateIncomingCall: (phoneNumber: string) => void;
  addListener: (eventName: string) => void;
  removeListeners: (count: number) => void;
}

const { CallDetectionModule } = NativeModules;

export interface IncomingCallEvent {
  phoneNumber: string;
  timestamp: number;
}

class CallDetectionService {
  private eventEmitter: NativeEventEmitter | null = null;
  private module: CallDetectionModuleInterface;

  constructor() {
    if (Platform.OS === 'android' && CallDetectionModule) {
      this.module = CallDetectionModule as CallDetectionModuleInterface;
      this.eventEmitter = new NativeEventEmitter(CallDetectionModule);
    } else {
      // Fallback for iOS or if module is not available
      this.module = {
        requestCallScreeningRole: () => Promise.reject('Not available on this platform'),
        checkCallScreeningPermission: () => Promise.resolve(false),
        simulateIncomingCall: () => {},
        addListener: () => {},
        removeListeners: () => {},
      };
    }
  }

  /**
   * Request permission to be the default caller ID and spam app
   */
  async requestPermission(): Promise<string> {
    return this.module.requestCallScreeningRole();
  }

  /**
   * Check if the app has call screening permission
   */
  async checkPermission(): Promise<boolean> {
    return this.module.checkCallScreeningPermission();
  }

  /**
   * Subscribe to incoming call events
   */
  addCallListener(callback: (event: IncomingCallEvent) => void): () => void {
    if (!this.eventEmitter) {
      return () => {};
    }

    const subscription = this.eventEmitter.addListener(
      'onIncomingCallDetected',
      callback
    );

    return () => subscription.remove();
  }

  /**
   * Simulate an incoming call (for testing only)
   */
  simulateCall(phoneNumber: string): void {
    this.module.simulateIncomingCall(phoneNumber);
  }
}

export default new CallDetectionService();
