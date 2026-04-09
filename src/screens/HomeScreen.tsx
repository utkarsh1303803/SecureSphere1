import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Dimensions,
  StatusBar,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type NavigationProp = StackNavigationProp<RootStackParamList>;
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');
const CARD_SIZE = (width - 48 - 12) / 2; // 2 columns, 16px side padding each side, 12px gap

export default function HomeScreen() {
  const [activeTab, setActiveTab] = useState('Home');
  const navigation = useNavigation<NavigationProp>();

  const handleTabPress = (tabName: string) => {
    const routeMap: Record<string, keyof RootStackParamList> = {
      'Call Log': 'CallLog',
      'Contacts': 'Contacts',
      'Settings': 'Settings',
      'Help': 'Help',
    };
    if (routeMap[tabName]) {
      navigation.navigate(routeMap[tabName]);
    } else {
      setActiveTab(tabName);
    }
  };

  const tabs = [
    { name: 'Home', icon: '🏠' },
    { name: 'Call Log', icon: '🕐' },
    { name: 'Contacts', icon: '👤' },
    { name: 'Settings', icon: '⚙️' },
    { name: 'Help', icon: '❓' },
  ];

  const featureCards = [
    { icon: '🛡️', label: 'Call\nProtection', route: 'LiveCall' },
    { icon: '🕐', label: 'Call History', route: 'CallLog' },
    { icon: '👤', label: 'Emergency\nContacts', route: 'Contacts' },
    { icon: '🎙️', label: 'Live\nTranscription', route: 'LiveCall' },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f2f2f7" />

      {/* Scrollable Content */}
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

        {/* ── Welcome ── */}
        <View style={styles.welcomeSection}>
          <Text style={styles.welcomeBack}>Welcome back,</Text>
          <View style={styles.helloRow}>
            <Text style={styles.helloName}>Hello, Priya</Text>
            <View style={styles.protectionBadge}>
              <View style={styles.greenDot} />
              <Text style={styles.protectionText}>Protection: ON</Text>
            </View>
          </View>
        </View>

        {/* ── 2×2 Feature Grid ── */}
        <View style={styles.grid}>
          {featureCards.map((card, index) => (
            <TouchableOpacity
              key={index}
              style={styles.card}
              activeOpacity={0.7}
              onPress={() => card.route && navigation.navigate(card.route as any)}
            >
              <Text style={styles.cardIcon}>{card.icon}</Text>
              <Text style={styles.cardLabel}>{card.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* ── Safety Banner ── */}
        <LinearGradient
          colors={['#8B1A1A', '#c0392b', '#e74c3c']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.banner}
        >
          {/* Decorative diagonal lines */}
          <View style={styles.bannerDecor1} />
          <View style={styles.bannerDecor2} />
          <Text style={styles.bannerText}>
            Your safety is our{'\n'}priority today.
          </Text>
        </LinearGradient>

        {/* ── Report Scam Button ── */}
        <TouchableOpacity style={styles.reportBtn} activeOpacity={0.85}>
          <Text style={styles.reportIcon}>⚠️</Text>
          <Text style={styles.reportText}>REPORT A SCAM NOW</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* ── Bottom Navigation ── */}
      <View style={styles.bottomNav}>
        {tabs.map((tab) => {
          const isActive = activeTab === tab.name;
          return (
            <TouchableOpacity
              key={tab.name}
              style={[styles.tabItem, isActive && styles.tabItemActive]}
              onPress={() => handleTabPress(tab.name)}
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
    marginBottom: 24,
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

  // ── Welcome ──
  welcomeSection: {
    marginBottom: 24,
  },
  welcomeBack: {
    fontSize: 15,
    color: '#555',
    fontWeight: '400',
    marginBottom: 4,
  },
  helloRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flexWrap: 'wrap',
  },
  helloName: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1a1a5e',
  },
  protectionBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e8f8ee',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 5,
    gap: 6,
  },
  greenDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#27ae60',
  },
  protectionText: {
    color: '#27ae60',
    fontWeight: '700',
    fontSize: 13,
  },

  // ── Grid ──
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 20,
  },
  card: {
    width: CARD_SIZE,
    height: CARD_SIZE * 0.88,
    backgroundColor: '#ffffff',
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'flex-start',
    paddingHorizontal: 18,
    paddingVertical: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  cardIcon: {
    fontSize: 28,
    marginBottom: 14,
    color: '#1a1a5e',
  },
  cardLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1a1a5e',
    lineHeight: 21,
  },

  // ── Banner ──
  banner: {
    borderRadius: 20,
    padding: 28,
    marginBottom: 18,
    overflow: 'hidden',
    minHeight: 130,
    justifyContent: 'flex-end',
  },
  bannerDecor1: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(255,255,255,0.06)',
    top: -60,
    right: -40,
  },
  bannerDecor2: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255,255,255,0.04)',
    top: 10,
    right: 60,
  },
  bannerText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#ffffff',
    lineHeight: 28,
  },

  // ── Report Button ──
  reportBtn: {
    backgroundColor: '#c0392b',
    borderRadius: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    gap: 10,
    marginBottom: 8,
    shadowColor: '#c0392b',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 6,
  },
  reportIcon: {
    fontSize: 20,
  },
  reportText: {
    color: '#ffffff',
    fontWeight: '800',
    fontSize: 16,
    letterSpacing: 1,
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
    backgroundColor: 'rgba(255,255,255,0.12)',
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
