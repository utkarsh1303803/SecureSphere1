import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ScrollView,
  Animated,
  Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { LinearGradient } from 'expo-linear-gradient';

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

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.3, duration: 800, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  const getRiskLabel = (score: number) => {
    if (score < 33) return { label: 'LOW', color: '#2e7d32', bg: '#e8f5e9' };
    if (score < 66) return { label: 'MEDIUM', color: '#f57f17', bg: '#fff3e0' };
    return { label: 'HIGH', color: '#e53935', bg: '#ffebee' };
  };

  const risk = getRiskLabel(riskScore);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f4f6fb" />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Header ── */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <Text style={styles.backIcon}>‹</Text>
            <Text style={styles.backText}>Back</Text>
          </TouchableOpacity>
          <View style={styles.headerTitle}>
            <Text style={styles.logoIconHeader}>🛡️</Text>
            <Text style={styles.appNameHeader}>SecureSphere Live</Text>
          </View>
          <View style={{ width: 60 }} />
        </View>

        {/* ── Page Title ── */}
        <View style={styles.titleSection}>
          <View style={styles.liveIndicator}>
            <Animated.View style={[styles.pulseDot, { transform: [{ scale: pulseAnim }] }]} />
            <Text style={styles.liveText}>LIVE MONITORING</Text>
          </View>
          <Text style={styles.pageTitle}>Call Analysis</Text>
          <Text style={styles.pageSubtitle}>Scanning voice for scam patterns...</Text>
        </View>

        {/* ── Risk Level Card ── */}
        <View style={styles.riskCard}>
          <View style={styles.riskHeader}>
            <View>
              <Text style={styles.riskTitle}>Current Risk Status</Text>
              <View style={[styles.riskPill, { backgroundColor: risk.bg }]}>
                <Text style={[styles.riskLabel, { color: risk.color }]}>{risk.label} RISK</Text>
              </View>
            </View>
            <Text style={styles.riskPercentage}>{riskScore}<Text style={styles.percentSign}>%</Text></Text>
          </View>

          {/* Progress Bar */}
          <View style={styles.progressContainer}>
            <View style={styles.progressBarBase}>
              <LinearGradient
                colors={['#2e7d32', '#f59e0b', '#e53935']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.progressGradient}
              />
              <View style={[styles.indicator, { left: `${riskScore}%` }]} />
            </View>
            <View style={styles.progressLabels}>
              <Text style={styles.progressText}>SAFE</Text>
              <Text style={styles.progressText}>SCAM</Text>
            </View>
          </View>
        </View>

        {/* ── Transcription ── */}
        <View style={styles.transcriptCard}>
          <View style={styles.transcriptHeader}>
            <Text style={styles.transcriptTitle}>Transcription</Text>
            <LinearGradient colors={['#1a3a8c', '#1565C0']} style={styles.pillBadge}>
              <Text style={styles.pillText}>SECURE AI</Text>
            </LinearGradient>
          </View>

          <View style={styles.messageList}>
            {MESSAGES.map((msg) => (
              <View key={msg.id} style={styles.messageRow}>
                <View style={[styles.avatar, msg.speaker === 'user' ? styles.avatarUser : styles.avatarCaller]}>
                  <Text style={styles.avatarIcon}>{msg.speaker === 'user' ? '👤' : '📞'}</Text>
                </View>
                <View style={styles.messageContent}>
                  <Text style={styles.messageText}>{msg.text}</Text>
                  <Text style={styles.messageTime}>{msg.time}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* ── Safety Note ── */}
        <View style={styles.safetyCard}>
          <Text style={styles.safetyIcon}>🛡️</Text>
          <Text style={styles.safetyText}>
            SecureSphere is currently checking for bank account queries and OTP requests.
          </Text>
        </View>
      </ScrollView>

      {/* ── Actions ── */}
      <View style={styles.bottomActions}>
        <TouchableOpacity style={styles.endBtn} activeOpacity={0.85}>
          <Text style={styles.endIcon}>📞</Text>
          <Text style={styles.endText}>END CALL</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.reportBtn} activeOpacity={0.85}>
          <Text style={styles.reportIcon}>🚨</Text>
          <Text style={styles.reportText}>REPORT SCAM</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f6fb' },
  scrollView: { flex: 1 },
  scrollContent: { paddingHorizontal: 16, paddingTop: 52, paddingBottom: 24 },

  // ── Header ──
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  backBtn: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  backIcon: { fontSize: 32, color: '#1a3a8c', fontWeight: '300' },
  backText: { fontSize: 16, color: '#1a3a8c', fontWeight: '600' },
  headerTitle: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  logoIconHeader: { fontSize: 20 },
  appNameHeader: { fontSize: 16, fontWeight: '800', color: '#1a3a8c' },

  // ── Title ──
  titleSection: { marginBottom: 24 },
  liveIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
    backgroundColor: '#fff',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#eee',
  },
  pulseDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#e53935' },
  liveText: { fontSize: 11, fontWeight: '800', color: '#e53935', letterSpacing: 1 },
  pageTitle: { fontSize: 28, fontWeight: '900', color: '#1a1a5e', marginBottom: 4 },
  pageSubtitle: { fontSize: 14, color: '#888' },

  // ── Risk Card ──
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
  riskHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  riskTitle: { fontSize: 15, fontWeight: '800', color: '#1a1a5e', marginBottom: 6 },
  riskPill: { alignSelf: 'flex-start', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 20 },
  riskLabel: { fontSize: 12, fontWeight: '900' },
  riskPercentage: { fontSize: 42, fontWeight: '900', color: '#1a1a5e' },
  percentSign: { fontSize: 18, color: '#999' },

  progressContainer: { marginTop: 10 },
  progressBarBase: { height: 10, backgroundColor: '#eee', borderRadius: 5, overflow: 'visible', position: 'relative' },
  progressGradient: { height: '100%', width: '100%', borderRadius: 5 },
  indicator: {
    position: 'absolute',
    top: -5,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#fff',
    borderWidth: 3,
    borderColor: '#1a1a5e',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  progressLabels: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 },
  progressText: { fontSize: 11, fontWeight: '800', color: '#999', letterSpacing: 1 },

  // ── Transcript ──
  transcriptCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#1a3a8c',
    shadowOpacity: 0.06,
    elevation: 2,
  },
  transcriptHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  transcriptTitle: { fontSize: 17, fontWeight: '900', color: '#1a1a5e' },
  pillBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  pillText: { fontSize: 10, fontWeight: '900', color: '#fff', letterSpacing: 0.5 },

  messageList: { gap: 16 },
  messageRow: { flexDirection: 'row', gap: 12 },
  avatar: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  avatarCaller: { backgroundColor: '#f0f2f8' },
  avatarUser: { backgroundColor: '#1a3a8c' },
  avatarIcon: { fontSize: 18 },
  messageContent: { flex: 1 },
  messageText: { fontSize: 14, color: '#333', lineHeight: 22, fontWeight: '500', marginBottom: 4 },
  messageTime: { fontSize: 11, color: '#999' },

  // ── Safety ──
  safetyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#eef1f8',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#dde3f0',
  },
  safetyIcon: { fontSize: 24 },
  safetyText: { flex: 1, fontSize: 13, color: '#1a3a8c', fontWeight: '600', lineHeight: 18 },

  // ── Bottom Actions ──
  bottomActions: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  endBtn: {
    flex: 1,
    backgroundColor: '#fdecea',
    borderRadius: 16,
    paddingVertical: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  endIcon: { fontSize: 18, color: '#e53935', transform: [{ rotate: '135deg' }] },
  endText: { fontSize: 15, fontWeight: '900', color: '#e53935' },
  reportBtn: {
    flex: 2,
    backgroundColor: '#e53935',
    borderRadius: 16,
    paddingVertical: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    shadowColor: '#e53935',
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  reportIcon: { fontSize: 18 },
  reportText: { fontSize: 15, fontWeight: '900', color: '#fff', letterSpacing: 1 },
});
