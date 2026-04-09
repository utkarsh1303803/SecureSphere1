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

type NavigationProp = StackNavigationProp<RootStackParamList>;

type CallStatus = 'SCAM' | 'SAFE' | 'SUSPICIOUS';
type FilterType = 'All' | 'Scam' | 'Safe';

interface CallRecord {
  id: string;
  name: string;
  phone: string;
  time: string;
  status: CallStatus;
}

const ALL_CALLS: CallRecord[] = [
  {
    id: '1',
    name: 'Anjaan Caller',
    phone: '+91 98765 43210',
    time: 'Aaj, 2:45 PM',
    status: 'SCAM',
  },
  {
    id: '2',
    name: 'Ananya Sharma',
    phone: '+91 87654 32109',
    time: 'Aaj, 11:20 AM',
    status: 'SAFE',
  },
  {
    id: '3',
    name: 'Loan Recovery Agent',
    phone: '+91 80000 44990',
    time: 'Kal, 4:15 PM',
    status: 'SUSPICIOUS',
  },
  {
    id: '4',
    name: 'Dr. Rajesh Verma',
    phone: '+91 99123 45678',
    time: 'Kal, 9:05 AM',
    status: 'SAFE',
  },
  {
    id: '5',
    name: 'Income Tax Dept.',
    phone: '+91 18001 23000',
    time: '24 Oct, 2:10 PM',
    status: 'SCAM',
  },
];

function CallIcon({ status }: { status: CallStatus }) {
  if (status === 'SAFE') {
    return (
      <View style={[styles.iconCircle, { backgroundColor: '#e8f8ee' }]}>
        <Text style={{ fontSize: 20 }}>👤</Text>
      </View>
    );
  }
  if (status === 'SUSPICIOUS') {
    return (
      <View style={[styles.iconCircle, { backgroundColor: '#fff0e0' }]}>
        <Text style={{ fontSize: 20 }}>❗</Text>
      </View>
    );
  }
  // SCAM
  return (
    <View style={[styles.iconCircle, { backgroundColor: '#fdecea' }]}>
      <Text style={{ fontSize: 20 }}>⚠️</Text>
    </View>
  );
}

function StatusBadge({ status }: { status: CallStatus }) {
  const config = {
    SCAM: { bg: '#fdecea', text: '#c0392b', label: 'SCAM' },
    SAFE: { bg: '#27ae60', text: '#ffffff', label: 'SAFE' },
    SUSPICIOUS: { bg: '#f39c12', text: '#ffffff', label: 'SUSPICIOUS' },
  };
  const c = config[status];
  return (
    <View style={[styles.badge, { backgroundColor: c.bg }]}>
      <Text style={[styles.badgeText, { color: c.text }]}>{c.label}</Text>
    </View>
  );
}

export default function CallLogScreen() {
  const [activeFilter, setActiveFilter] = useState<FilterType>('All');
  const navigation = useNavigation<NavigationProp>();

  const handleTabPress = (route: string) => {
    if (route !== 'CallLog') {
      navigation.navigate(route as any);
    }
  };

  const filters: FilterType[] = ['All', 'Scam', 'Safe'];

  const filtered = ALL_CALLS.filter((c) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Scam') return c.status === 'SCAM' || c.status === 'SUSPICIOUS';
    if (activeFilter === 'Safe') return c.status === 'SAFE';
    return true;
  });

  const tabs = [
    { name: 'Home', icon: '🏠', route: 'Home' },
    { name: 'Call Log', icon: '🕐', route: 'CallLog' },
    { name: 'Contacts', icon: '👤', route: 'Contacts' },
    { name: 'Settings', icon: '⚙️', route: 'Settings' },
    { name: 'Help', icon: '❓', route: 'Help' },
  ];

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
        <View style={styles.titleSection}>
          <Text style={styles.pageTitle}>Call Log</Text>
          <Text style={styles.pageSubtitle}>Review recent activity and threats.</Text>
        </View>

        {/* ── Filter Tabs ── */}
        <View style={styles.filterRow}>
          {filters.map((f) => (
            <TouchableOpacity
              key={f}
              style={[styles.filterBtn, activeFilter === f && styles.filterBtnActive]}
              onPress={() => setActiveFilter(f)}
              activeOpacity={0.8}
            >
              <Text style={[styles.filterText, activeFilter === f && styles.filterTextActive]}>
                {f}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* ── Call List ── */}
        <View style={styles.callList}>
          {filtered.map((call) => (
            <TouchableOpacity key={call.id} style={styles.callCard} activeOpacity={0.7}>
              <CallIcon status={call.status} />
              <View style={styles.callInfo}>
                <Text style={styles.callName}>{call.name}</Text>
                <Text style={styles.callPhone}>{call.phone}</Text>
                <Text style={styles.callTime}>{call.time}</Text>
              </View>
              <StatusBadge status={call.status} />
            </TouchableOpacity>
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
              style={[styles.tabItem, isActive && styles.tabItemActive]}
              onPress={() => handleTabPress(tab.route)}
              activeOpacity={0.7}
            >
              <Text style={[styles.tabIcon, isActive && styles.tabIconActive]}>
                {tab.icon}
              </Text>
              <Text style={[styles.tabLabel, isActive && styles.tabLabelActive]}>
                {tab.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f7',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 52,
    paddingBottom: 20,
  },

  // ── Header ──
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  shieldIcon: {
    fontSize: 22,
  },
  guardianText: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1a1a5e',
    letterSpacing: 0.3,
  },
  emergencyBtn: {
    backgroundColor: '#c0392b',
    paddingHorizontal: 18,
    paddingVertical: 9,
    borderRadius: 8,
  },
  emergencyText: {
    color: '#ffffff',
    fontWeight: '800',
    fontSize: 13,
    letterSpacing: 0.8,
  },

  // ── Title ──
  titleSection: {
    marginBottom: 20,
  },
  pageTitle: {
    fontSize: 30,
    fontWeight: '800',
    color: '#1a1a5e',
    marginBottom: 4,
  },
  pageSubtitle: {
    fontSize: 14,
    color: '#777',
    fontWeight: '400',
  },

  // ── Filters ──
  filterRow: {
    flexDirection: 'row',
    backgroundColor: '#e8e8ed',
    borderRadius: 10,
    padding: 4,
    marginBottom: 20,
  },
  filterBtn: {
    flex: 1,
    paddingVertical: 9,
    alignItems: 'center',
    borderRadius: 8,
  },
  filterBtnActive: {
    backgroundColor: '#1a1a5e',
  },
  filterText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#555',
  },
  filterTextActive: {
    color: '#ffffff',
  },

  // ── Call Cards ──
  callList: {
    gap: 12,
  },
  callCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  callInfo: {
    flex: 1,
  },
  callName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1a1a5e',
    marginBottom: 2,
  },
  callPhone: {
    fontSize: 13,
    color: '#444',
    marginBottom: 2,
  },
  callTime: {
    fontSize: 12,
    color: '#999',
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    alignSelf: 'center',
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.5,
  },

  // ── Bottom Nav ──
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#1a1a5e',
    paddingVertical: 10,
    paddingBottom: 20,
    paddingHorizontal: 4,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 6,
    borderRadius: 10,
  },
  tabItemActive: {
    backgroundColor: 'rgba(255,255,255,0.18)',
  },
  tabIcon: {
    fontSize: 20,
    marginBottom: 3,
    opacity: 0.55,
  },
  tabIconActive: {
    opacity: 1,
  },
  tabLabel: {
    fontSize: 10,
    color: 'rgba(255,255,255,0.55)',
    fontWeight: '600',
  },
  tabLabelActive: {
    color: '#ffffff',
  },
});
