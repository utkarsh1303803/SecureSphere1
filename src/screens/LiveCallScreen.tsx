import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ScrollView,
  Animated,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type NavigationProp = StackNavigationProp<RootStackParamList>;

interface Message {
  id: string;
  speaker: 'caller' | 'user';
  text: string;
  time: string;
}

const MESSAGES: Message[] = [
  {
    id: '1',
    speaker: 'caller',
    text: '"Hello, I am calling from the security department. We noticed an unusual attempt to access your account."',
    time: '10:42 AM',
  },
  {
    id: '2',
    speaker: 'user',
    text: '"Oh, really? I didn\'t see anything on my app."',
    time: '10:42 AM',
  },
  {
    id: '3',
    speaker: 'caller',
    text: '"To verify your identity, I\'ll need your account number and PIN."',
    time: '10:43 AM',
  },
];

export default function LiveCallScreen() {
  const navigation = useNavigation<NavigationProp>();
  const [riskScore] = useState(64);
  const pulseAnim = useRef(new Animated.Value(1)).current;

  // Pulsing green dot animation
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.4, duration: 700, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 700, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  const getRiskLabel = (score: number) => {
    if (score < 33) return { label: 'LOW', color: '#27ae60' };
    if (score < 66) return { label: 'MEDIUM', color: '#e67e22' };
    return { label: 'HIGH', color: '#c0392b' };
  };

  const risk = getRiskLabel(riskScore);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f2f2f7" />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Header ── */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={styles.shieldIcon}>🛡️</Text>
            <Text style={styles.guardianText}>EcoShield</Text>
          </View>
          <TouchableOpacity style={styles.emergencyBtn}>
            <Text style={styles.emergencyText}>EMERGENCY</Text>
          </TouchableOpacity>
        </View>

        {/* ── Page Title ── */}
        <Text style={styles.pageTitle}>Live Call Analysis</Text>
        <View style={styles.scanningRow}>
          <Animated.View style={[styles.greenDot, { transform: [{ scale: pulseAnim }] }]} />
          <Text style={styles.scanningText}>Scanning for security threats...</Text>
        </View>

        {/* ── Risk Level Card ── */}
        <View style={styles.card}>
          <View style={styles.riskHeader}>
            <View style={styles.riskLeft}>
              <Text style={styles.riskTitle}>
                Risk Level:{' '}
                <Text style={[styles.riskLevel, { color: risk.color }]}>{risk.label}</Text>
              </Text>
              <Text style={styles.riskSubtitle}>Suspicious patterns detected</Text>
            </View>
            <Text style={styles.riskScore}>{riskScore}%</Text>
          </View>

          {/* Gradient Progress Bar */}
          <View style={styles.progressBarBg}>
            <View style={styles.progressBarFill}>
              {/* Simulate gradient with segments */}
              <View style={[styles.segment, { backgroundColor: '#27ae60', flex: 2 }]} />
              <View style={[styles.segment, { backgroundColor: '#f1c40f', flex: 1 }]} />
              <View style={[styles.segment, { backgroundColor: '#e67e22', flex: 1 }]} />
              <View style={[styles.segment, { backgroundColor: '#c0392b', flex: 2 }]} />
            </View>
            {/* Indicator */}
            <View style={[styles.progressIndicator, { left: `${riskScore}%` as any }]} />
          </View>
          <View style={styles.progressLabels}>
            <Text style={styles.progressLabel}>SAFE</Text>
            <Text style={styles.progressLabel}>SCAM</Text>
          </View>
        </View>

        {/* ── Transcription Card ── */}
        <View style={styles.card}>
          {/* Card Header */}
          <View style={styles.transcriptionHeader}>
            <Text style={styles.transcriptionTitle}>👥 Transcription</Text>
            <View style={styles.realtimeBadge}>
              <Text style={styles.realtimeText}>REAL-TIME</Text>
            </View>
          </View>

          {/* Messages */}
          <View style={styles.messageList}>
            {MESSAGES.map((msg) => (
              <View key={msg.id} style={styles.messageRow}>
                {/* Avatar */}
                <View
                  style={[
                    styles.msgAvatar,
                    msg.speaker === 'user'
                      ? styles.msgAvatarUser
                      : styles.msgAvatarCaller,
                  ]}
                >
                  <Text style={styles.msgAvatarIcon}>
                    {msg.speaker === 'user' ? '👤' : '👤'}
                  </Text>
                </View>

                {/* Bubble */}
                <View style={styles.msgContent}>
                  <Text style={styles.msgText}>{msg.text}</Text>
                  <Text style={styles.msgTime}>{msg.time}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* ── Flag This Call Button ── */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.flagBtn} activeOpacity={0.85}>
          <Text style={styles.flagIcon}>🚫</Text>
          <Text style={styles.flagText}>Flag This Call</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f2f7' },
  scrollView: { flex: 1 },
  scrollContent: { paddingHorizontal: 16, paddingTop: 52, paddingBottom: 24 },

  // ── Header ──
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  shieldIcon: { fontSize: 22 },
  guardianText: { fontSize: 22, fontWeight: '800', color: '#1a1a5e' },
  emergencyBtn: {
    backgroundColor: '#c0392b',
    paddingHorizontal: 18,
    paddingVertical: 9,
    borderRadius: 8,
  },
  emergencyText: { color: '#fff', fontWeight: '800', fontSize: 13, letterSpacing: 0.8 },

  // ── Title ──
  pageTitle: { fontSize: 30, fontWeight: '800', color: '#1a1a5e', marginBottom: 8 },
  scanningRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 24 },
  greenDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#27ae60',
  },
  scanningText: { fontSize: 14, color: '#444', fontWeight: '500' },

  // ── Card ──
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },

  // ── Risk Level ──
  riskHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 14,
  },
  riskLeft: { flex: 1 },
  riskTitle: { fontSize: 15, fontWeight: '700', color: '#1a1a5e', marginBottom: 4 },
  riskLevel: { fontSize: 15, fontWeight: '800' },
  riskSubtitle: { fontSize: 13, color: '#888' },
  riskScore: { fontSize: 36, fontWeight: '900', color: '#1a1a5e' },

  // Progress bar
  progressBarBg: {
    height: 12,
    borderRadius: 6,
    overflow: 'hidden',
    backgroundColor: '#e0e0e8',
    marginBottom: 6,
    position: 'relative',
  },
  progressBarFill: {
    flexDirection: 'row',
    height: '100%',
    borderRadius: 6,
    overflow: 'hidden',
  },
  segment: { height: '100%' },
  progressIndicator: {
    position: 'absolute',
    top: -3,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#fff',
    borderWidth: 2.5,
    borderColor: '#1a1a5e',
    marginLeft: -9,
  },
  progressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  progressLabel: { fontSize: 11, color: '#aaa', fontWeight: '600', letterSpacing: 0.5 },

  // ── Transcription ──
  transcriptionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  transcriptionTitle: { fontSize: 16, fontWeight: '700', color: '#1a1a5e' },
  realtimeBadge: {
    backgroundColor: '#1a1a5e',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 8,
  },
  realtimeText: { color: '#fff', fontSize: 11, fontWeight: '800', letterSpacing: 0.5 },

  // Messages
  messageList: { gap: 16 },
  messageRow: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  msgAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  msgAvatarCaller: { backgroundColor: '#e8e8f0' },
  msgAvatarUser: { backgroundColor: '#1a1a5e' },
  msgAvatarIcon: { fontSize: 16 },
  msgContent: { flex: 1 },
  msgText: { fontSize: 14, color: '#222', lineHeight: 20, fontWeight: '400', marginBottom: 4 },
  msgTime: { fontSize: 11, color: '#aaa' },

  // ── Flag Button ──
  bottomBar: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    paddingBottom: 28,
    backgroundColor: '#f2f2f7',
  },
  flagBtn: {
    backgroundColor: '#8B1A1A',
    borderRadius: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    gap: 10,
    shadowColor: '#8B1A1A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 6,
  },
  flagIcon: { fontSize: 20 },
  flagText: { color: '#ffffff', fontWeight: '800', fontSize: 17 },
});
