import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, StatusBar, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type NavigationProp = StackNavigationProp<RootStackParamList>;

export default function HelpScreen() {
  const navigation = useNavigation<NavigationProp>();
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
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={styles.shieldIcon}>🛡️</Text>
            <Text style={styles.guardianText}>EcoShield</Text>
          </View>
          <TouchableOpacity style={styles.emergencyBtn}>
            <Text style={styles.emergencyText}>EMERGENCY</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.pageTitle}>Help</Text>
        <Text style={styles.pageSubtitle}>Learn how to use EcoShield.</Text>
        <View style={styles.placeholder}>
          <Text style={styles.placeholderIcon}>❓</Text>
          <Text style={styles.placeholderText}>Help & FAQ coming soon.</Text>
        </View>
      </ScrollView>
      <View style={styles.bottomNav}>
        {tabs.map((tab) => {
          const isActive = tab.name === 'Help';
          return (
            <TouchableOpacity
              key={tab.name}
              style={[styles.tabItem, isActive && styles.tabItemActive]}
              onPress={() => { if (!isActive) navigation.navigate(tab.route as any); }}
              activeOpacity={0.7}
            >
              <Text style={[styles.tabIcon, isActive && styles.tabIconActive]}>{tab.icon}</Text>
              <Text style={[styles.tabLabel, isActive && styles.tabLabelActive]}>{tab.name}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f2f7' },
  scrollContent: { paddingHorizontal: 16, paddingTop: 52, paddingBottom: 20 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  shieldIcon: { fontSize: 22 },
  guardianText: { fontSize: 22, fontWeight: '800', color: '#1a1a5e' },
  emergencyBtn: { backgroundColor: '#c0392b', paddingHorizontal: 18, paddingVertical: 9, borderRadius: 8 },
  emergencyText: { color: '#fff', fontWeight: '800', fontSize: 13, letterSpacing: 0.8 },
  pageTitle: { fontSize: 30, fontWeight: '800', color: '#1a1a5e', marginBottom: 4 },
  pageSubtitle: { fontSize: 14, color: '#777', marginBottom: 32 },
  placeholder: { alignItems: 'center', paddingTop: 60 },
  placeholderIcon: { fontSize: 64, marginBottom: 16 },
  placeholderText: { fontSize: 16, color: '#999', fontWeight: '500' },
  bottomNav: { flexDirection: 'row', backgroundColor: '#1a1a5e', paddingVertical: 10, paddingBottom: 20, paddingHorizontal: 4 },
  tabItem: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: 6, borderRadius: 10 },
  tabItemActive: { backgroundColor: 'rgba(255,255,255,0.18)' },
  tabIcon: { fontSize: 20, marginBottom: 3, opacity: 0.55 },
  tabIconActive: { opacity: 1 },
  tabLabel: { fontSize: 10, color: 'rgba(255,255,255,0.55)', fontWeight: '600' },
  tabLabelActive: { color: '#ffffff' },
});
