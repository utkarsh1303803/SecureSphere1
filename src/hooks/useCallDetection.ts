import { useEffect, useState, useCallback } from 'react';
import CallDetectionService, { IncomingCallEvent } from '../services/CallDetectionService';

export const useCallDetection = () => {
  const [hasPermission, setHasPermission] = useState(false);
  const [incomingCall, setIncomingCall] = useState<IncomingCallEvent | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  useEffect(() => {
    // Check permission on mount
    checkPermission();

    // Subscribe to incoming call events
    const unsubscribe = CallDetectionService.addCallListener((event) => {
      console.log('Incoming call detected:', event);
      setIncomingCall(event);
      setIsAnalyzing(true);

      // Auto-hide the analyzing message after 5 seconds
      setTimeout(() => {
        setIsAnalyzing(false);
        setIncomingCall(null);
      }, 5000);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  const checkPermission = useCallback(async () => {
    try {
      const permission = await CallDetectionService.checkPermission();
      setHasPermission(permission);
      return permission;
    } catch (error) {
      console.error('Error checking permission:', error);
      return false;
    }
  }, []);

  const requestPermission = useCallback(async () => {
    try {
      const result = await CallDetectionService.requestPermission();
      console.log('Permission request result:', result);
      // Recheck permission after request
      await checkPermission();
      return result;
    } catch (error) {
      console.error('Error requesting permission:', error);
      throw error;
    }
  }, [checkPermission]);

  const simulateCall = useCallback((phoneNumber: string) => {
    CallDetectionService.simulateCall(phoneNumber);
  }, []);

  const dismissAlert = useCallback(() => {
    setIsAnalyzing(false);
    setIncomingCall(null);
  }, []);

  return {
    hasPermission,
    incomingCall,
    isAnalyzing,
    requestPermission,
    checkPermission,
    simulateCall,
    dismissAlert,
  };
};
