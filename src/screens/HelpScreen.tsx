import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { LinearGradient } from 'expo-linear-gradient';

type NavigationProp = StackNavigationProp<RootStackParamList>;

export default function HelpScreen() {
  const navigation = useNavigation<NavigationProp>();

  const faqItems = [
    {
      q: 'How does scam detection work?',
      a: 'SecureSphere uses AI to analyze call patterns and voice signatures in real time to identify known scam techniques.',
    },
    {
      q: 'Are my calls private?',
      a: 'Absolutely. All analysis is performed locally on your device. We never record or store your private conversations.',
    },
    {
      q: 'What should I do if a call is flagged?',
      a: 'Hang up immediately. You can also report the number through the "Report a Scam" button on the Home screen.',
    },
  ];

  const tabs = [
    { name: 'Home', icon: '🏠', route: 'Home' },
    { name: 'Call Log', icon: '📞', route: 'CallLog' },
    { name: 'Scans', icon: '📧', route: 'Contacts' },
    { name: 'Contacts', icon: '👤', route: 'Contacts' },
    { name: 'Settings', icon: '⚙️', route: 'Settings' },
  ] as const;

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
          <View>
            <Text style={styles.pageTitle}>
              Help &{' '}
              <Text style={styles.titleAccent}>Support</Text>
            </Text>
            <Text style={styles.pageSubtitle}>
              Learn how to stay protected with SecureSphere
            </Text>
          </View>
        </View>

        {/* ── Support Channels ── */}
        <View style={styles.supportRow}>
          <TouchableOpacity style={styles.supportChannel}>
            <LinearGradient
              colors={['#1a3a8c', '#1565C0']}
              style={styles.channelIcon}
            >
              <Text style={styles.iconText}>💬</Text>
            </LinearGradient>
            <Text style={styles.channelLabel}>Live Chat</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.supportChannel}>
            <LinearGradient
              colors={['#2e7d32', '#388e3c']}
              style={styles.channelIcon}
            >
              <Text style={styles.iconText}>📞</Text>
            </LinearGradient>
            <Text style={styles.channelLabel}>Call Center</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.supportChannel}>
            <LinearGradient
              colors={['#e53935', '#d32f2f']}
              style={styles.channelIcon}
            >
              <Text style={styles.iconText}>📧</Text>
            </LinearGradient>
            <Text style={styles.channelLabel}>Email Us</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionHeader}>FREQUENTLY ASKED QUESTIONS</Text>

        {/* ── FAQ Cards ── */}
        <View style={styles.faqList}>
          {faqItems.map((item, index) => (
            <TouchableOpacity key={index} style={styles.faqCard} activeOpacity={0.7}>
              <View style={styles.faqHeader}>
                <Text style={styles.faqQuestion}>{item.q}</Text>
                <Text style={styles.chevron}>›</Text>
              </View>
              <Text style={styles.faqAnswer}>{item.a}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* ── Safety Tip Card ── */}
        <LinearGradient
          colors={['#fff8e1', '#fff9c4']}
          style={styles.safetyTip}
        >
          <Text style={styles.safetyIcon}>💡</Text>
          <View style={styles.safetyContent}>
            <Text style={styles.safetyTitle}>Safety Pro-Tip</Text>
            <Text style={styles.safetyText}>
              Never share your OTP or bank details over the phone, even if the caller sounds official.
            </Text>
          </View>
        </LinearGradient>
      </ScrollView>

      {/* ── Bottom Navigation ── */}
      <View style={styles.bottomNav}>
        {tabs.map((tab) => {
          const isActive = tab.name === 'Home'; // Adjusting to match the theme where Home is selected if not on specific pages
          // Actually, let's keep it consistent. If on Help, maybe it should be highlighted if it was in the nav.
          // But Help is NOT in the 5-tab main nav anymore.
          return (
            <TouchableOpacity
              key={tab.name}
              style={styles.tabItem}
              onPress={() => tab.route !== 'Home' && navigation.navigate(tab.route as any)}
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
  scrollContent: { paddingHorizontal: 16, paddingTop: 52, paddingBottom: 24 },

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
  appName: { fontSize: 20, fontWeight: '800', color: '#1a3a8c', letterSpacing: 0.3 },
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
  alertText: { color: '#fff', fontWeight: '800', fontSize: 13, letterSpacing: 1 },

  // ── Title ──
  titleRow: { marginBottom: 24 },
  pageTitle: { fontSize: 28, fontWeight: '900', color: '#1a1a5e', marginBottom: 4 },
  titleAccent: { color: '#1565C0' },
  pageSubtitle: { fontSize: 13, color: '#888' },

  // ── Support Channels ──
  supportRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
    gap: 12,
  },
  supportChannel: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#1a3a8c',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  channelIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  iconText: { fontSize: 20, color: '#fff' },
  channelLabel: { fontSize: 12, fontWeight: '700', color: '#1a1a5e' },

  // ── FAQ ──
  sectionHeader: {
    fontSize: 12,
    fontWeight: '800',
    color: '#999',
    letterSpacing: 1.2,
    marginBottom: 12,
    marginLeft: 4,
  },
  faqList: { gap: 12, marginBottom: 24 },
  faqCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#1a3a8c',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  faqHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  faqQuestion: { flex: 1, fontSize: 15, fontWeight: '800', color: '#1a1a5e' },
  chevron: { fontSize: 20, color: '#1565C0', fontWeight: '700' },
  faqAnswer: { fontSize: 13, color: '#666', lineHeight: 18 },

  // ── Safety Tip ──
  safetyTip: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    padding: 16,
    gap: 12,
    borderWidth: 1,
    borderColor: '#ffe082',
  },
  safetyIcon: { fontSize: 28 },
  safetyContent: { flex: 1 },
  safetyTitle: { fontSize: 14, fontWeight: '800', color: '#f57f17', marginBottom: 2 },
  safetyText: { fontSize: 12, color: '#5d4037', lineHeight: 16 },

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
