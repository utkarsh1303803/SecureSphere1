import React from 'react';
import { useCallDetection } from '../hooks/useCallDetection';
import { CallDetectionAlert } from './CallDetectionAlert';

/**
 * Global call detection component that monitors for incoming calls
 * and displays alerts throughout the app.
 * 
 * Add this component at the root level of your app to enable
 * call detection across all screens.
 */
export const GlobalCallDetection: React.FC = () => {
  const { incomingCall, isAnalyzing, dismissAlert } = useCallDetection();

  return (
    <CallDetectionAlert
      visible={isAnalyzing}
      callData={incomingCall}
      onDismiss={dismissAlert}
    />
  );
};
