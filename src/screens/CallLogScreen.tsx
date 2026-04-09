import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { LinearGradient } from 'expo-linear-gradient';

type NavigationProp = StackNavigationProp<RootStackParamList>;
type CallStatus = 'SCAM' | 'SAFE' | 'SUSPICIOUS';
type FilterType = 'All' | 'Scam' | 'Safe';

interface CallRecord {
  id: string;
  name: string;
  phone: string;
  time: string;
  status: CallStatus;
  aiNote: string;
}

const ALL_CALLS: CallRecord[] = [
  {
    id: '1',
    name: 'Anjaan Caller',
    phone: '+91 98765 43210',
    time: 'Aaj, 2:45 PM',
    status: 'SCAM',
    aiNote: 'AI detected: OTP / personal info maanga',
  },
  {
    id: '2',
    name: 'Ananya Sharma',
    phone: '+91 87654 32109',
    time: 'Aaj, 11:20 AM',
    status: 'SAFE',
    aiNote: 'Trusted contact • Koi threat nahi',
  },
  {
    id: '3',
    name: 'Loan Recovery Agent',
    phone: '+91 80000 44990',
    time: 'Kal, 4:15 PM',
    status: 'SUSPICIOUS',
    aiNote: 'Financial / payment pressure detected',
  },
  {
    id: '4',
    name: 'Dr. Rajesh Verma',
    phone: '+91 99123 45678',
    time: 'Kal, 9:05 AM',
    status: 'SAFE',
    aiNote: 'Whitelisted contact',
  },
  {
    id: '5',
    name: 'Income Tax Dept.',
    phone: '+91 18001 23000',
    time: '24 Oct, 2:10 PM',
    status: 'SCAM',
    aiNote: 'Government agency scam pattern',
  },
];

const STATUS_CONFIG = {
  SCAM: {
    badge: { bg: '#e53935', text: '#fff' },
    icon: '⚠️',
    iconBg: '#fdecea',
    borderColor: '#ffcdd2',
    noteBg: '#fff5f5',
    noteIcon: '💡',
    noteColor: '#e53935',
  },
  SAFE: {
    badge: { bg: '#2e7d32', text: '#fff' },
    icon: '👤',
    iconBg: '#e8f5e9',
    borderColor: '#c8e6c9',
    noteBg: '#f1f8f2',
    noteIcon: '🛡️',
    noteColor: '#2e7d32',
  },
  SUSPICIOUS: {
    badge: { bg: '#f59e0b', text: '#fff' },
    icon: '🔍',
    iconBg: '#fff8e1',
    borderColor: '#ffe082',
    noteBg: '#fffbeb',
    noteIcon: '💡',
    noteColor: '#d97706',
  },
};

function CallCard({ call }: { call: CallRecord }) {
  const cfg = STATUS_CONFIG[call.status];
  return (
    <View style={[styles.card, { borderLeftColor: cfg.borderColor }]}>
      {/* Top row */}
      <View style={styles.cardTop}>
        <View style={[styles.avatarCircle, { backgroundColor: cfg.iconBg }]}>
          <Text style={styles.avatarIcon}>{cfg.icon}</Text>
        </View>
        <View style={styles.cardInfo}>
          <Text style={styles.callerName}>{call.name}</Text>
          <Text style={styles.callerPhone}>{call.phone}</Text>
          <View style={styles.timeRow}>
            <Text style={styles.clockIcon}>🕐</Text>
            <Text style={styles.callTime}>{call.time}</Text>
          </View>
        </View>
        <View style={styles.cardRight}>
          <View style={[styles.statusBadge, { backgroundColor: cfg.badge.bg }]}>
            <Text style={[styles.statusText, { color: cfg.badge.text }]}>
              {call.status}
            </Text>
          </View>
          <Text style={styles.chevron}>›</Text>
        </View>
      </View>

      {/* AI note strip */}
      <TouchableOpacity
        style={[styles.aiNote, { backgroundColor: cfg.noteBg }]}
        activeOpacity={0.7}
      >
        <Text style={[styles.aiNoteIcon, { color: cfg.noteColor }]}>
          {cfg.noteIcon}
        </Text>
        <Text style={[styles.aiNoteText, { color: cfg.noteColor }]}>
          {call.aiNote}
        </Text>
        <Text style={[styles.aiNoteChevron, { color: cfg.noteColor }]}>›</Text>
      </TouchableOpacity>
    </View>
  );
}

export default function CallLogScreen() {
  const [activeFilter, setActiveFilter] = useState<FilterType>('All');
  const navigation = useNavigation<NavigationProp>();

  const filtered = ALL_CALLS.filter((c) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Scam') return c.status === 'SCAM' || c.status === 'SUSPICIOUS';
    if (activeFilter === 'Safe') return c.status === 'SAFE';
    return true;
  });

  const tabs = [
    { name: 'Home', icon: '🏠', route: 'Home' },
    { name: 'Call Log', icon: '🕐', route: 'CallLog' },
    { name: 'Scans', icon: '📧', route: 'Contacts' },
    { name: 'Contacts', icon: '👤', route: 'Contacts' },
    { name: 'Settings', icon: '⚙️', route: 'Settings' },
  ];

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
          <View style={styles.headerLeft}>
            <View style={styles.logoCircle}>
              <Text style={styles.logoIcon}>🛡️</Text>
            </View>
            <Text style={styles.appName}>SecureSphere</Text>
          </View>
          <TouchableOpacity style={styles.alertBtn}>
            <Text style={styles.alertBell}>🔔</Text>
            <Text style={styles.alertText}>ALERT</Text>
          </TouchableOpacity>
        </View>

        {/* ── Title ── */}
        <View style={styles.titleRow}>
          <View style={styles.titleTextBlock}>
            <Text style={styles.pageTitle}>
              Call <Text style={styles.titleAccent}>Threat</Text> Log
            </Text>
            <Text style={styles.pageSubtitle}>
              Review recent calls & AI risk analysis
            </Text>
          </View>
          <TouchableOpacity style={styles.filterIconBtn}>
            <Text style={styles.filterIconText}>⚙️</Text>
          </TouchableOpacity>
        </View>

        {/* ── Filter Tabs ── */}
        <View style={styles.filterRow}>
          {(['All', 'Scam', 'Safe'] as FilterType[]).map((f) => {
            const isActive = activeFilter === f;
            const icon = f === 'All' ? '⊞' : f === 'Scam' ? '⚠️' : '🛡️';
            return (
              <TouchableOpacity
                key={f}
                onPress={() => setActiveFilter(f)}
                activeOpacity={0.8}
                style={styles.filterBtnWrapper}
              >
                {isActive ? (
                  <LinearGradient
                    colors={['#1a3a8c', '#1565C0']}
                    style={styles.filterBtnActive}
                  >
                    <Text style={styles.filterIconActive}>{icon}</Text>
                    <Text style={styles.filterLabelActive}>{f}</Text>
                  </LinearGradient>
                ) : (
                  <View style={styles.filterBtnInactive}>
                    <Text style={styles.filterIconInactive}>{icon}</Text>
                    <Text style={styles.filterLabelInactive}>{f}</Text>
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>

        {/* ── Call List ── */}
        <View style={styles.callList}>
          {filtered.map((call) => (
            <CallCard key={call.id} call={call} />
          ))}
        </View>
      </ScrollView>

      {/* ── Bottom Navigation ── */}
      <View style={styles.bottomNav}>
        {tabs.map((tab) => {
          const isActive = tab.name === 'Call Log';
          return (
            <TouchableOpacity
              key={tab.name}
              style={styles.tabItem}
              onPress={() => tab.route !== 'CallLog' && navigation.navigate(tab.route as any)}
              activeOpacity={0.7}
            >
              {isActive ? (
                <LinearGradient
                  colors={['#1a3a8c', '#1565C0']}
                  style={styles.activeTabBg}
                >
                  <Text style={styles.tabIconActive}>{tab.icon}</Text>
                  <Text style={styles.tabLabelActive}>{tab.name}</Text>
                </LinearGradient>
              ) : (
                <View style={styles.inactiveTabBg}>
                  <Text style={styles.tabIcon}>{tab.icon}</Text>
                  <Text style={styles.tabLabel}>{tab.name}</Text>
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f6fb' },
  scrollView: { flex: 1 },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 52,
    paddingBottom: 24,
  },

  // ── Header ──
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  logoCircle: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: '#1a3a8c',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoIcon: { fontSize: 20 },
  appName: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1a3a8c',
    letterSpacing: 0.3,
  },
  alertBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e53935',
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 25,
    gap: 6,
  },
  alertBell: { fontSize: 14 },
  alertText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 13,
    letterSpacing: 1,
  },

  // ── Title ──
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  titleTextBlock: { flex: 1 },
  pageTitle: {
    fontSize: 28,
    fontWeight: '900',
    color: '#1a1a5e',
    marginBottom: 4,
  },
  titleAccent: { color: '#1565C0' },
  pageSubtitle: {
    fontSize: 13,
    color: '#888',
    fontWeight: '400',
  },
  filterIconBtn: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.07,
    shadowRadius: 4,
    elevation: 2,
  },
  filterIconText: { fontSize: 18 },

  // ── Filter Tabs ──
  filterRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 20,
  },
  filterBtnWrapper: { flex: 1 },
  filterBtnActive: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 25,
    gap: 5,
  },
  filterBtnInactive: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 25,
    backgroundColor: '#fff',
    gap: 5,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  filterIconActive: { fontSize: 13, color: '#fff' },
  filterIconInactive: { fontSize: 13 },
  filterLabelActive: {
    fontSize: 13,
    fontWeight: '700',
    color: '#fff',
  },
  filterLabelInactive: {
    fontSize: 13,
    fontWeight: '600',
    color: '#555',
  },

  // ── Call Cards ──
  callList: { gap: 14 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    overflow: 'hidden',
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    gap: 12,
  },
  avatarCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarIcon: { fontSize: 24 },
  cardInfo: { flex: 1 },
  callerName: {
    fontSize: 15,
    fontWeight: '800',
    color: '#1a1a5e',
    marginBottom: 2,
  },
  callerPhone: {
    fontSize: 13,
    color: '#555',
    marginBottom: 4,
  },
  timeRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  clockIcon: { fontSize: 11 },
  callTime: { fontSize: 12, color: '#999' },
  cardRight: {
    alignItems: 'flex-end',
    gap: 8,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  chevron: {
    fontSize: 22,
    color: '#1565C0',
    fontWeight: '700',
  },

  // ── AI Note ──
  aiNote: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.04)',
  },
  aiNoteIcon: { fontSize: 14 },
  aiNoteText: {
    flex: 1,
    fontSize: 12,
    fontWeight: '600',
  },
  aiNoteChevron: { fontSize: 18, fontWeight: '700' },

  // ── Bottom Nav ──
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    paddingTop: 8,
    paddingBottom: 20,
    paddingHorizontal: 6,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    gap: 2,
  },
  tabItem: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  activeTabBg: {
    width: '100%',
    alignItems: 'center',
    paddingVertical: 8,
    borderRadius: 14,
    gap: 2,
  },
  inactiveTabBg: {
    width: '100%',
    alignItems: 'center',
    paddingVertical: 8,
    gap: 2,
  },
  tabIcon: { fontSize: 20, opacity: 0.55 },
  tabIconActive: { fontSize: 20, color: '#fff' },
  tabLabel: { fontSize: 10, color: '#999', fontWeight: '600' },
  tabLabelActive: { fontSize: 10, color: '#fff', fontWeight: '700' },
});
