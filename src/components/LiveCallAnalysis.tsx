import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, TouchableOpacity, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useVoiceAnalysis } from '../hooks/useVoiceAnalysis';
import { ScamRiskIndicator } from './ScamRiskIndicator';

interface LiveCallAnalysisProps {
  onEndCall?: () => void;
  onReportScam?: () => void;
}

export const LiveCallAnalysis: React.FC<LiveCallAnalysisProps> = ({ onEndCall, onReportScam }) => {
  const {
    isAnalyzing,
    currentRisk,
    transcription,
    error,
    startAnalysis,
    stopAnalysis,
    hasMicPermission,
    requestPermission,
  } = useVoiceAnalysis();

  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Start pulse animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.3, duration: 800, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  useEffect(() => {
    // Auto-start analysis when component mounts
    const initAnalysis = async () => {
      if (!hasMicPermission) {
        await requestPermission();
      }
      if (!isAnalyzing) {
        await startAnalysis();
      }
    };
    initAnalysis();

    // Cleanup on unmount
    return () => {
      if (isAnalyzing) {
        stopAnalysis();
      }
    };
  }, []);

  const handleEndCall = () => {
    stopAnalysis();
    onEndCall?.();
  };

  const handleReportScam = () => {
    stopAnalysis();
    onReportScam?.();
  };

  return (
    <View style={styles.container}>
      {/* Live Indicator */}
      <View style={styles.liveIndicator}>
        <Animated.View style={[styles.pulseDot, { transform: [{ scale: pulseAnim }] }]} />
        <Text style={styles.liveText}>
          {isAnalyzing ? 'LIVE MONITORING' : 'MONITORING PAUSED'}
        </Text>
      </View>

      {/* Error Display */}
      {error && (
        <View style={styles.errorCard}>
          <Text style={styles.errorIcon}>⚠️</Text>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      {/* Risk Card */}
      <View style={styles.riskCard}>
        <ScamRiskIndicator
          score={currentRisk?.score || 0}
          level={currentRisk?.level || 'LOW'}
          color={currentRisk?.color || '#2e7d32'}
          size="large"
        />

        {/* Risk Explanation */}
        {currentRisk && currentRisk.explanation && (
          <View style={styles.explanationContainer}>
            <Text style={styles.explanationTitle}>Analysis</Text>
            <Text style={styles.explanationText}>{currentRisk.explanation}</Text>
          </View>
        )}

        {/* Indicators */}
        {currentRisk && currentRisk.indicators.length > 0 && (
          <View style={styles.indicatorsContainer}>
            <Text style={styles.indicatorsTitle}>Detected Patterns</Text>
            <View style={styles.indicatorsList}>
              {currentRisk.indicators.map((indicator, index) => (
                <View key={index} style={styles.indicatorChip}>
                  <Text style={styles.indicatorText}>• {indicator}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Confidence */}
        {currentRisk && (
          <View style={styles.confidenceContainer}>
            <Text style={styles.confidenceLabel}>Confidence</Text>
            <Text style={styles.confidenceValue}>{Math.round(currentRisk.confidence * 100)}%</Text>
          </View>
        )}
      </View>

      {/* Transcription Card */}
      <View style={styles.transcriptCard}>
        <View style={styles.transcriptHeader}>
          <Text style={styles.transcriptTitle}>Live Transcription</Text>
          <LinearGradient colors={['#1a3a8c', '#1565C0']} style={styles.pillBadge}>
            <Text style={styles.pillText}>ON-DEVICE AI</Text>
          </LinearGradient>
        </View>

        <ScrollView style={styles.transcriptScroll} showsVerticalScrollIndicator={false}>
          {transcription ? (
            <Text style={styles.transcriptText}>{transcription}</Text>
          ) : (
            <Text style={styles.transcriptPlaceholder}>
              {isAnalyzing ? 'Listening...' : 'Start speaking to see transcription'}
            </Text>
          )}
        </ScrollView>
      </View>

      {/* Safety Note */}
      <View style={styles.safetyCard}>
        <Text style={styles.safetyIcon}>🛡️</Text>
        <Text style={styles.safetyText}>
          All analysis is done on-device. Your conversation is private and secure.
        </Text>
      </View>

      {/* Action Buttons */}
      <View style={styles.bottomActions}>
        <TouchableOpacity style={styles.endBtn} activeOpacity={0.85} onPress={handleEndCall}>
          <Text style={styles.endIcon}>📞</Text>
          <Text style={styles.endText}>END CALL</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.reportBtn, !currentRisk || currentRisk.score < 40 ? styles.reportBtnDisabled : null]}
          activeOpacity={0.85}
          onPress={handleReportScam}
          disabled={!currentRisk || currentRisk.score < 40}
        >
          <Text style={styles.reportIcon}>🚨</Text>
          <Text style={styles.reportText}>REPORT SCAM</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  liveIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
    backgroundColor: '#fff',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#eee',
  },
  pulseDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#e53935',
  },
  liveText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#e53935',
    letterSpacing: 1,
  },
  errorCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#ffebee',
    padding: 12,
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#ffcdd2',
  },
  errorIcon: {
    fontSize: 20,
  },
  errorText: {
    flex: 1,
    fontSize: 13,
    color: '#c62828',
    fontWeight: '600',
  },
  riskCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#1a3a8c',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },
  explanationContainer: {
    marginTop: 20,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  explanationTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#1a1a5e',
    marginBottom: 8,
  },
  explanationText: {
    fontSize: 13,
    color: '#555',
    lineHeight: 20,
  },
  indicatorsContainer: {
    marginTop: 16,
  },
  indicatorsTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: '#1a1a5e',
    marginBottom: 8,
  },
  indicatorsList: {
    gap: 8,
  },
  indicatorChip: {
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  indicatorText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '600',
  },
  confidenceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  confidenceLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#666',
  },
  confidenceValue: {
    fontSize: 16,
    fontWeight: '900',
    color: '#1a1a5e',
  },
  transcriptCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#1a3a8c',
    shadowOpacity: 0.06,
    elevation: 2,
    maxHeight: 200,
  },
  transcriptHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  transcriptTitle: {
    fontSize: 15,
    fontWeight: '900',
    color: '#1a1a5e',
  },
  pillBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  pillText: {
    fontSize: 9,
    fontWeight: '900',
    color: '#fff',
    letterSpacing: 0.5,
  },
  transcriptScroll: {
    maxHeight: 120,
  },
  transcriptText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 22,
  },
  transcriptPlaceholder: {
    fontSize: 14,
    color: '#999',
    fontStyle: 'italic',
  },
  safetyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#eef1f8',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#dde3f0',
    marginBottom: 16,
  },
  safetyIcon: {
    fontSize: 24,
  },
  safetyText: {
    flex: 1,
    fontSize: 13,
    color: '#1a3a8c',
    fontWeight: '600',
    lineHeight: 18,
  },
  bottomActions: {
    flexDirection: 'row',
    gap: 12,
  },
  endBtn: {
    flex: 1,
    backgroundColor: '#fdecea',
    borderRadius: 16,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  endIcon: {
    fontSize: 18,
    transform: [{ rotate: '135deg' }],
  },
  endText: {
    fontSize: 14,
    fontWeight: '900',
    color: '#e53935',
  },
  reportBtn: {
    flex: 2,
    backgroundColor: '#e53935',
    borderRadius: 16,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    shadowColor: '#e53935',
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  reportBtnDisabled: {
    backgroundColor: '#ccc',
    shadowOpacity: 0,
    elevation: 0,
  },
  reportIcon: {
    fontSize: 18,
  },
  reportText: {
    fontSize: 14,
    fontWeight: '900',
    color: '#fff',
    letterSpacing: 1,
  },
});
