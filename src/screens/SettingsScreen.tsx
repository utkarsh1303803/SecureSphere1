import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ScrollView,
  Switch,
  Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { LinearGradient } from 'expo-linear-gradient';

type NavigationProp = StackNavigationProp<RootStackParamList>;

interface ToggleSetting {
  id: string;
  icon: string;
  label: string;
  value: boolean;
  color: string;
}

interface MenuSetting {
  id: string;
  icon: string;
  label: string;
  description: string;
}

export default function SettingsScreen() {
  const navigation = useNavigation<NavigationProp>();

  const [toggles, setToggles] = useState<ToggleSetting[]>([
    { id: 'mute', icon: '🔇', label: 'Auto-mute Scam Calls', value: true, color: '#1a3a8c' },
    { id: 'alerts', icon: '📍', label: 'Send Alerts to Contacts', value: true, color: '#e53935' },
    { id: 'voice', icon: '🔔', label: 'Voice Warning', value: false, color: '#f59e0b' },
    { id: 'transcription', icon: '📄', label: 'Live Transcription', value: true, color: '#2e7d32' },
  ]);

  const menuItems: MenuSetting[] = [
    { id: 'language', icon: '🌐', label: 'Language Settings', description: 'Change app language' },
    { id: 'how', icon: '❓', label: 'Help & FAQ', description: 'Learn how it works' },
    { id: 'privacy', icon: '🔒', label: 'Privacy Policy', description: 'Data protection details' },
  ];

  const handleToggle = (id: string) => {
    setToggles((prev) =>
      prev.map((t) => (t.id === id ? { ...t, value: !t.value } : t))
    );
  };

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
              Settings &{' '}
              <Text style={styles.titleAccent}>Privacy</Text>
            </Text>
            <Text style={styles.pageSubtitle}>
              Customize your protection preferences
            </Text>
          </View>
        </View>

        {/* ── Protection Summary Card ── */}
        <LinearGradient
          colors={['#1a3a8c', '#1565C0']}
          style={styles.summaryCard}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.summaryContent}>
            <View>
              <Text style={styles.summaryTitle}>Protection Active</Text>
              <Text style={styles.summaryText}>Your device is fully secured</Text>
            </View>
            <View style={styles.summaryCheck}>
              <Text style={styles.checkIcon}>✓</Text>
            </View>
          </View>
        </LinearGradient>

        <Text style={styles.sectionHeader}>CORE PROTECTION</Text>
        
        {/* ── Toggle Settings ── */}
        <View style={styles.cardList}>
          {toggles.map((item) => (
            <View key={item.id} style={styles.settingCard}>
              <View style={[styles.iconBox, { backgroundColor: item.color + '15' }]}>
                <Text style={styles.settingIcon}>{item.icon}</Text>
              </View>
              <View style={styles.settingInfo}>
                <Text style={styles.settingLabel}>{item.label}</Text>
              </View>
              <Switch
                value={item.value}
                onValueChange={() => handleToggle(item.id)}
                trackColor={{ false: '#d0d0d8', true: '#1a3a8c' }}
                thumbColor="#ffffff"
              />
            </View>
          ))}
        </View>

        <Text style={styles.sectionHeader}>SUPPORT & INFO</Text>

        {/* ── Menu Items ── */}
        <View style={styles.cardList}>
          {menuItems.map((item) => (
            <TouchableOpacity key={item.id} style={styles.menuCard} activeOpacity={0.7}>
              <View style={styles.iconBoxGray}>
                <Text style={styles.settingIcon}>{item.icon}</Text>
              </View>
              <View style={styles.settingInfo}>
                <Text style={styles.menuLabel}>{item.label}</Text>
                <Text style={styles.menuDesc}>{item.description}</Text>
              </View>
              <Text style={styles.chevron}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* ── Contact Support ── */}
        <TouchableOpacity style={styles.supportBtn} activeOpacity={0.85}>
          <LinearGradient
            colors={['#1a5c3a', '#2e7d32']}
            style={styles.supportGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Text style={styles.supportIcon}>🎧</Text>
            <Text style={styles.supportText}>CONTACT CUSTOMER SUPPORT</Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* ── Version Info ── */}
        <View style={styles.footer}>
          <Text style={styles.footerVersion}>SecureSphere v2.4.0</Text>
          <Text style={styles.footerTagline}>Designed for secure communication</Text>
        </View>
      </ScrollView>

      {/* ── Bottom Navigation ── */}
      <View style={styles.bottomNav}>
        {tabs.map((tab) => {
          const isActive = tab.name === 'Settings';
          return (
            <TouchableOpacity
              key={tab.name}
              style={styles.tabItem}
              onPress={() => tab.route !== 'Settings' && navigation.navigate(tab.route as any)}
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
  titleRow: { marginBottom: 18 },
  pageTitle: { fontSize: 28, fontWeight: '900', color: '#1a1a5e', marginBottom: 4 },
  titleAccent: { color: '#1565C0' },
  pageSubtitle: { fontSize: 13, color: '#888' },

  // ── Summary Card ──
  summaryCard: {
    borderRadius: 18,
    padding: 20,
    marginBottom: 24,
    shadowColor: '#1a3a8c',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5,
  },
  summaryContent: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  summaryTitle: { fontSize: 18, fontWeight: '800', color: '#fff', marginBottom: 2 },
  summaryText: { fontSize: 13, color: 'rgba(255,255,255,0.8)' },
  summaryCheck: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkIcon: { color: '#fff', fontSize: 20, fontWeight: '900' },

  // ── Sections ──
  sectionHeader: {
    fontSize: 12,
    fontWeight: '800',
    color: '#999',
    letterSpacing: 1.2,
    marginBottom: 12,
    marginLeft: 4,
  },
  cardList: { gap: 12, marginBottom: 24 },

  settingCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#1a3a8c',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  menuCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#1a3a8c',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  iconBoxGray: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#f0f2f8',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  settingIcon: { fontSize: 20 },
  settingInfo: { flex: 1 },
  settingLabel: { fontSize: 15, fontWeight: '700', color: '#1a1a5e' },
  menuLabel: { fontSize: 15, fontWeight: '700', color: '#1a1a5e', marginBottom: 1 },
  menuDesc: { fontSize: 12, color: '#888' },
  chevron: { fontSize: 22, color: '#1565C0', fontWeight: '700' },

  // ── Support Button ──
  supportBtn: {
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 24,
    shadowColor: '#2e7d32',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  supportGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    gap: 10,
  },
  supportIcon: { fontSize: 20 },
  supportText: { color: '#fff', fontWeight: '900', fontSize: 14, letterSpacing: 1 },

  // ── Footer ──
  footer: { alignItems: 'center', marginBottom: 20 },
  footerVersion: { fontSize: 13, color: '#aaa', fontWeight: '600', marginBottom: 4 },
  footerTagline: { fontSize: 11, color: '#ccc' },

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
