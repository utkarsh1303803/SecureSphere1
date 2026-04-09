import { useEffect, useState, useCallback } from 'react';
import VoiceAnalysisService, { RiskUpdate, TranscriptionUpdate } from '../services/VoiceAnalysisService';

export const useVoiceAnalysis = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [hasMicPermission, setHasMicPermission] = useState(false);
  const [currentRisk, setCurrentRisk] = useState<RiskUpdate | null>(null);
  const [transcription, setTranscription] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Check permission on mount
    checkPermission();

    // Subscribe to updates
    const unsubscribeRisk = VoiceAnalysisService.addRiskListener((update) => {
      console.log('Risk update:', update);
      setCurrentRisk(update);
    });

    const unsubscribeTranscription = VoiceAnalysisService.addTranscriptionListener((update) => {
      console.log('Transcription:', update.text);
      setTranscription(update.text);
    });

    const unsubscribeError = VoiceAnalysisService.addErrorListener((update) => {
      console.error('Voice analysis error:', update.error);
      setError(update.error);
    });

    return () => {
      unsubscribeRisk();
      unsubscribeTranscription();
      unsubscribeError();
    };
  }, []);

  const checkPermission = useCallback(async () => {
    try {
      const hasPermission = await VoiceAnalysisService.checkMicrophonePermission();
      setHasMicPermission(hasPermission);
      return hasPermission;
    } catch (error) {
      console.error('Error checking permission:', error);
      return false;
    }
  }, []);

  const requestPermission = useCallback(async () => {
    try {
      const granted = await VoiceAnalysisService.requestMicrophonePermission();
      setHasMicPermission(granted);
      return granted;
    } catch (error) {
      console.error('Error requesting permission:', error);
      setError('Failed to request microphone permission');
      return false;
    }
  }, []);

  const startAnalysis = useCallback(async () => {
    try {
      setError(null);
      
      // Check permission first
      if (!hasMicPermission) {
        const granted = await requestPermission();
        if (!granted) {
          setError('Microphone permission required');
          return false;
        }
      }

      await VoiceAnalysisService.startAnalysis();
      setIsAnalyzing(true);
      return true;
    } catch (error: any) {
      console.error('Error starting analysis:', error);
      setError(error.message || 'Failed to start analysis');
      return false;
    }
  }, [hasMicPermission, requestPermission]);

  const stopAnalysis = useCallback(async () => {
    try {
      await VoiceAnalysisService.stopAnalysis();
      setIsAnalyzing(false);
      return true;
    } catch (error: any) {
      console.error('Error stopping analysis:', error);
      setError(error.message || 'Failed to stop analysis');
      return false;
    }
  }, []);

  const simulateScam = useCallback(async (text: string) => {
    try {
      await VoiceAnalysisService.simulateScamText(text);
      return true;
    } catch (error: any) {
      console.error('Error simulating scam:', error);
      setError(error.message || 'Failed to simulate');
      return false;
    }
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const getRiskColor = useCallback(() => {
    if (!currentRisk) return '#4CAF50';
    return currentRisk.color;
  }, [currentRisk]);

  const getRiskLevel = useCallback(() => {
    if (!currentRisk) return 'SAFE';
    return currentRisk.level;
  }, [currentRisk]);

  const shouldAlert = useCallback(() => {
    if (!currentRisk) return false;
    return currentRisk.score >= 40;
  }, [currentRisk]);

  return {
    isAnalyzing,
    hasMicPermission,
    currentRisk,
    transcription,
    error,
    startAnalysis,
    stopAnalysis,
    requestPermission,
    checkPermission,
    simulateScam,
    clearError,
    getRiskColor,
    getRiskLevel,
    shouldAlert,
  };
};
