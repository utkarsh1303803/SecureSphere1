import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ScrollView,
  Switch,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type NavigationProp = StackNavigationProp<RootStackParamList>;

interface ToggleSetting {
  id: string;
  icon: string;
  label: string;
  value: boolean;
}

interface MenuSetting {
  id: string;
  icon: string;
  label: string;
}

export default function SettingsScreen() {
  const navigation = useNavigation<NavigationProp>();

  const [toggles, setToggles] = useState<ToggleSetting[]>([
    { id: 'mute', icon: '🔇', label: 'Auto-mute Scam Calls', value: true },
    { id: 'alerts', icon: '📍', label: 'Send Alerts to Contacts', value: true },
    { id: 'voice', icon: '🔔', label: 'Voice Warning When Scam Detected', value: false },
    { id: 'transcription', icon: '📄', label: 'Show Live Transcription', value: true },
  ]);

  const menuItems: MenuSetting[] = [
    { id: 'language', icon: '🌐', label: 'Change Language' },
    { id: 'how', icon: '❓', label: 'How does this app work?' },
  ];

  const handleToggle = (id: string) => {
    setToggles((prev) =>
      prev.map((t) => (t.id === id ? { ...t, value: !t.value } : t))
    );
  };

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

        {/* ── Title ── */}
        <Text style={styles.pageTitle}>Settings</Text>
        <Text style={styles.pageSubtitle}>Customize your protection preferences.</Text>

        {/* ── Toggle Settings ── */}
        <View style={styles.section}>
          {toggles.map((item, index) => (
            <View key={item.id}>
              <View style={styles.toggleRow}>
                <Text style={styles.settingIcon}>{item.icon}</Text>
                <Text style={styles.settingLabel}>{item.label}</Text>
                <Switch
                  value={item.value}
                  onValueChange={() => handleToggle(item.id)}
                  trackColor={{ false: '#d0d0d8', true: '#1a1a5e' }}
                  thumbColor="#ffffff"
                  ios_backgroundColor="#d0d0d8"
                />
              </View>
              {index < toggles.length - 1 && <View style={styles.divider} />}
            </View>
          ))}
        </View>

        {/* ── Menu Items ── */}
        <View style={styles.section}>
          {menuItems.map((item, index) => (
            <View key={item.id}>
              <TouchableOpacity style={styles.menuRow} activeOpacity={0.7}>
                <Text style={styles.settingIcon}>{item.icon}</Text>
                <Text style={styles.menuLabel}>{item.label}</Text>
                <Text style={styles.chevron}>›</Text>
              </TouchableOpacity>
              {index < menuItems.length - 1 && <View style={styles.divider} />}
            </View>
          ))}
        </View>

        {/* ── Contact Support ── */}
        <TouchableOpacity style={styles.supportBtn} activeOpacity={0.8}>
          <Text style={styles.supportIcon}>🎧</Text>
          <Text style={styles.supportText}>Contact Support</Text>
        </TouchableOpacity>

        {/* ── Footer ── */}
        <View style={styles.footer}>
          <View style={styles.appIconBox}>
            <Text style={styles.appIconLetter}>G</Text>
          </View>
          <Text style={styles.footerVersion}>EcoShield Protection v2.4.0</Text>
          <Text style={styles.footerTagline}>Secure &amp; Private Communication</Text>
        </View>
      </ScrollView>

      {/* ── Bottom Navigation ── */}
      <View style={styles.bottomNav}>
        {tabs.map((tab) => {
          const isActive = tab.name === 'Settings';
          return (
            <TouchableOpacity
              key={tab.name}
              style={[styles.tabItem, isActive && styles.tabItemActive]}
              onPress={() => {
                if (!isActive) navigation.navigate(tab.route as any);
              }}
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
  container: { flex: 1, backgroundColor: '#f2f2f7' },
  scrollView: { flex: 1 },
  scrollContent: { paddingHorizontal: 16, paddingTop: 52, paddingBottom: 24 },

  // ── Header ──
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 22,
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
  pageTitle: { fontSize: 30, fontWeight: '800', color: '#1a1a5e', marginBottom: 4 },
  pageSubtitle: { fontSize: 14, color: '#666', lineHeight: 20, marginBottom: 24 },

  // ── Sections ──
  section: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    marginBottom: 16,
    paddingHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  divider: {
    height: 1,
    backgroundColor: '#f0f0f5',
    marginLeft: 40,
  },

  // Toggle Row
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    gap: 12,
  },
  settingIcon: { fontSize: 20, width: 28, textAlign: 'center' },
  settingLabel: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: '#1a1a5e',
    lineHeight: 20,
  },

  // Menu Row
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 18,
    gap: 12,
  },
  menuLabel: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: '#1a1a5e',
  },
  chevron: {
    fontSize: 22,
    color: '#aaa',
    fontWeight: '300',
  },

  // ── Support Button ──
  supportBtn: {
    backgroundColor: '#1a5c3a',
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    gap: 10,
    marginBottom: 32,
  },
  supportIcon: { fontSize: 20 },
  supportText: { color: '#ffffff', fontWeight: '800', fontSize: 16 },

  // ── Footer ──
  footer: { alignItems: 'center', paddingBottom: 8 },
  appIconBox: {
    width: 64,
    height: 64,
    borderRadius: 16,
    backgroundColor: '#b0b0b8',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  appIconLetter: { fontSize: 30, fontWeight: '900', color: '#ffffff' },
  footerVersion: { fontSize: 13, color: '#888', fontWeight: '500', marginBottom: 2 },
  footerTagline: { fontSize: 12, color: '#aaa', fontWeight: '400' },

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
  tabItemActive: { backgroundColor: 'rgba(255,255,255,0.18)' },
  tabIcon: { fontSize: 20, marginBottom: 3, opacity: 0.55 },
  tabIconActive: { opacity: 1 },
  tabLabel: { fontSize: 10, color: 'rgba(255,255,255,0.55)', fontWeight: '600' },
  tabLabelActive: { color: '#ffffff' },
});
