import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Dimensions,
  StatusBar,
  Switch,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { LinearGradient } from 'expo-linear-gradient';

type NavigationProp = StackNavigationProp<RootStackParamList>;

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const [offlineMode, setOfflineMode] = useState(true);
  const [activeTab, setActiveTab] = useState('Home');
  const navigation = useNavigation<NavigationProp>();

  const handleTabPress = (tabName: string) => {
    const routeMap: Record<string, keyof RootStackParamList> = {
      'Call Log': 'CallLog',
      'Scans': 'Contacts',
      'Contacts': 'Contacts',
      'Settings': 'Settings',
    };
    if (routeMap[tabName]) {
      navigation.navigate(routeMap[tabName]);
    } else {
      setActiveTab(tabName);
    }
  };

  const featureCards = [
    { icon: '📞', label: 'Call\nProtection', route: 'LiveCall' },
    { icon: '🔍', label: 'Call\nDetection', route: 'CallDetection' },
    { icon: '🕐', label: 'Call\nHistory', route: 'CallLog' },
    { icon: '📚', label: 'Learning\nZone', route: 'Help' },
  ];

  const tabs = [
    { name: 'Home', icon: '🏠' },
    { name: 'Call Log', icon: '📞' },
    { name: 'Scans', icon: '📧' },
    { name: 'Contacts', icon: '👤' },
    { name: 'Settings', icon: '⚙️' },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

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
            <Text style={styles.alertIcon}>🚨</Text>
            <Text style={styles.alertText}>ALERT</Text>
          </TouchableOpacity>
        </View>

        {/* ── Welcome ── */}
        <View style={styles.welcomeSection}>
          <Text style={styles.welcomeBack}>Welcome back,</Text>
          <View style={styles.helloRow}>
            <Text style={styles.helloName}>Hello, Priya!</Text>
            <View style={styles.offlineBadge}>
              <Text style={styles.offlineIcon}>🔒</Text>
              <Text style={styles.offlineText}>Thinking Offline</Text>
              <Switch
                value={offlineMode}
                onValueChange={setOfflineMode}
                trackColor={{ false: '#ccc', true: '#27ae60' }}
                thumbColor="#fff"
                style={styles.switch}
              />
            </View>
          </View>
        </View>

        {/* ── Protection Banner ── */}
        <View style={styles.protectionBanner}>
          <Text style={styles.protectionBannerText}>
            <Text style={styles.bold}>SecureSphere AI</Text>
            {' '}is protecting you{'\n'}
            Detecting scam calls & digital risks in{' '}
            <Text style={styles.bold}>real time</Text>
          </Text>
        </View>

        {/* ── Feature Cards (4 in a row) ── */}
        <View style={styles.featureRow}>
          {featureCards.map((card, index) => (
            <TouchableOpacity
              key={index}
              style={styles.featureCard}
              activeOpacity={0.7}
              onPress={() => card.route && navigation.navigate(card.route as any)}
            >
              <Text style={styles.featureIcon}>{card.icon}</Text>
              <Text style={styles.featureLabel}>{card.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* ── Status Banner ── */}
        <LinearGradient
          colors={['#1a3a8c', '#1565C0', '#1976D2']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.statusBanner}
        >
          {/* Decorative blobs */}
          <View style={styles.blob1} />
          <View style={styles.blob2} />
          <View style={styles.bannerContent}>
            <View style={styles.bannerTextBlock}>
              <Text style={styles.bannerTitle}>No threats detected!</Text>
              <Text style={styles.bannerSubtitle}>
                <Text style={styles.bannerBold}>Stay alert</Text>
                {' '}and safe online.
              </Text>
            </View>
            <View style={styles.shieldBadge}>
              <LinearGradient
                colors={['#00c853', '#1de9b6']}
                style={styles.shieldGradient}
              >
                <Text style={styles.shieldCheck}>✓</Text>
              </LinearGradient>
            </View>
          </View>
        </LinearGradient>

        {/* ── Report Scam Button ── */}
        <TouchableOpacity style={styles.reportBtn} activeOpacity={0.85}>
          <Text style={styles.reportIcon}>⚠️</Text>
          <Text style={styles.reportText}>REPORT A SCAM</Text>
        </TouchableOpacity>

        {/* ── Info Card ── */}
        <View style={styles.infoCard}>
          <View style={styles.infoIconWrap}>
            <Text style={styles.infoIcon}>📘</Text>
          </View>
          <View style={styles.infoTextWrap}>
            <Text style={styles.infoTitle}>
              Welcome your <Text style={styles.bold}>scam</Text> Detect Always ✏️
            </Text>
            <Text style={styles.infoSub}>
              Find <Text style={styles.bold}>scam alerts</Text> now.
            </Text>
          </View>
          <Text style={styles.infoArrow}>›</Text>
        </View>
      </ScrollView>

      {/* ── Bottom Navigation ── */}
      <View style={styles.bottomNav}>
        {tabs.map((tab, i) => {
          const isActive = activeTab === tab.name;
          return (
            <TouchableOpacity
              key={tab.name}
              style={styles.tabItem}
              onPress={() => handleTabPress(tab.name)}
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
                  <View style={styles.tabIconWrapper}>
                    <Text style={styles.tabIcon}>{tab.icon}</Text>
                    {/* Notification badge */}
                    {tab.name === 'Settings' && (
                      <View style={styles.badge}>
                        <Text style={styles.badgeText}>1</Text>
                      </View>
                    )}
                  </View>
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
  container: {
    flex: 1,
    backgroundColor: '#f4f6fb',
  },
  scrollView: { flex: 1 },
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
    gap: 8,
  },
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
  alertIcon: { fontSize: 14 },
  alertText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 13,
    letterSpacing: 1,
  },

  // ── Welcome ──
  welcomeSection: { marginBottom: 14 },
  welcomeBack: {
    fontSize: 15,
    color: '#666',
    marginBottom: 4,
  },
  helloRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flexWrap: 'wrap',
  },
  helloName: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1a1a5e',
  },
  offlineBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e8f5e9',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
    gap: 4,
    borderWidth: 1,
    borderColor: '#c8e6c9',
  },
  offlineIcon: { fontSize: 12 },
  offlineText: {
    fontSize: 11,
    color: '#2e7d32',
    fontWeight: '700',
  },
  switch: { transform: [{ scaleX: 0.75 }, { scaleY: 0.75 }] },

  // ── Protection Banner ──
  protectionBanner: {
    backgroundColor: '#eef1f8',
    borderRadius: 12,
    padding: 14,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#dde3f0',
  },
  protectionBannerText: {
    fontSize: 13.5,
    color: '#333',
    lineHeight: 20,
  },
  bold: { fontWeight: '800', color: '#1a1a5e' },

  // ── Feature Cards ──
  featureRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 18,
  },
  featureCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 4,
    shadowColor: '#1a3a8c',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
    elevation: 3,
  },
  featureIcon: {
    fontSize: 24,
    marginBottom: 8,
    color: '#1a3a8c',
  },
  featureLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#1a1a5e',
    textAlign: 'center',
    lineHeight: 15,
  },

  // ── Status Banner ──
  statusBanner: {
    borderRadius: 18,
    padding: 20,
    marginBottom: 16,
    overflow: 'hidden',
    minHeight: 120,
  },
  blob1: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.06)',
    top: -80,
    right: -60,
  },
  blob2: {
    position: 'absolute',
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: 'rgba(255,255,255,0.04)',
    bottom: -60,
    left: 20,
  },
  bannerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  bannerTextBlock: { flex: 1 },
  bannerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#fff',
    marginBottom: 6,
  },
  bannerSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.85)',
  },
  bannerBold: {
    fontWeight: '800',
    color: '#fff',
  },
  shieldBadge: {
    marginLeft: 16,
    shadowColor: '#00c853',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 8,
  },
  shieldGradient: {
    width: 64,
    height: 64,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shieldCheck: {
    fontSize: 30,
    color: '#fff',
    fontWeight: '900',
  },

  // ── Report Button ──
  reportBtn: {
    backgroundColor: '#e53935',
    borderRadius: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    gap: 10,
    marginBottom: 14,
    shadowColor: '#e53935',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 6,
  },
  reportIcon: { fontSize: 18 },
  reportText: {
    color: '#fff',
    fontWeight: '900',
    fontSize: 16,
    letterSpacing: 1.2,
  },

  // ── Info Card ──
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 14,
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#eee',
  },
  infoIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#eef1f8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoIcon: { fontSize: 22 },
  infoTextWrap: { flex: 1 },
  infoTitle: {
    fontSize: 13,
    color: '#333',
    marginBottom: 3,
  },
  infoSub: {
    fontSize: 12,
    color: '#666',
  },
  infoArrow: {
    fontSize: 22,
    color: '#1a3a8c',
    fontWeight: '700',
  },

  // ── Bottom Nav ──
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    paddingTop: 8,
    paddingBottom: 20,
    paddingHorizontal: 10,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    gap: 4,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeTabBg: {
    width: '100%',
    alignItems: 'center',
    paddingVertical: 8,
    borderRadius: 14,
    gap: 3,
  },
  inactiveTabBg: {
    width: '100%',
    alignItems: 'center',
    paddingVertical: 8,
    gap: 3,
  },
  tabIconWrapper: {
    position: 'relative',
  },
  tabIcon: { fontSize: 22, opacity: 0.6 },
  tabIconActive: { fontSize: 22, color: '#fff' },
  tabLabel: {
    fontSize: 10,
    color: '#999',
    fontWeight: '600',
  },
  tabLabelActive: {
    fontSize: 10,
    color: '#fff',
    fontWeight: '700',
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -8,
    backgroundColor: '#e53935',
    borderRadius: 10,
    width: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: '#fff',
    fontSize: 9,
    fontWeight: '900',
  },
});
