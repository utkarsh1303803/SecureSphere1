import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ScrollView,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type NavigationProp = StackNavigationProp<RootStackParamList>;

interface Contact {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  relation: string;
  relationColor: string;
  relationTextColor: string;
}

const MAX_CONTACTS = 5;

const INITIAL_CONTACTS: Contact[] = [
  {
    id: '1',
    firstName: 'Ananya',
    lastName: 'Sharma',
    phone: '+91 98765 43210',
    relation: 'BETI',
    relationColor: '#ffe0ec',
    relationTextColor: '#c0392b',
  },
  {
    id: '2',
    firstName: 'Rohan',
    lastName: 'Mehta',
    phone: '+91 87654 32109',
    relation: 'BETA',
    relationColor: '#e0f7e9',
    relationTextColor: '#1a7a4a',
  },
  {
    id: '3',
    firstName: 'Neha',
    lastName: 'Gupta',
    phone: '+91 99887 65432',
    relation: 'PADOSI',
    relationColor: '#d4f5e2',
    relationTextColor: '#1a7a4a',
  },
];

function getInitials(firstName: string, lastName: string) {
  return `${firstName[0]}${lastName[0]}`.toUpperCase();
}

export default function ContactsScreen() {
  const navigation = useNavigation<NavigationProp>();
  const [contacts, setContacts] = useState<Contact[]>(INITIAL_CONTACTS);

  const slotsRemaining = MAX_CONTACTS - contacts.length;

  const handleDelete = (id: string) => {
    Alert.alert('Remove Contact', 'Are you sure you want to remove this contact?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Remove',
        style: 'destructive',
        onPress: () => setContacts((prev) => prev.filter((c) => c.id !== id)),
      },
    ]);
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
        <Text style={styles.pageTitle}>Emergency Contacts</Text>
        <Text style={styles.pageSubtitle}>
          These people will be alerted if a scam is detected
        </Text>

        {/* ── Add Contact Button ── */}
        <TouchableOpacity style={styles.addBtn} activeOpacity={0.8}>
          <Text style={styles.addBtnIcon}>👤+</Text>
          <Text style={styles.addBtnText}>ADD CONTACT</Text>
        </TouchableOpacity>

        {/* ── Contact Cards ── */}
        <View style={styles.cardList}>
          {contacts.map((contact) => (
            <View key={contact.id} style={styles.card}>
              {/* Top row: avatar + info + badge */}
              <View style={styles.cardTop}>
                {/* Avatar */}
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>
                    {getInitials(contact.firstName, contact.lastName)}
                  </Text>
                </View>

                {/* Name + Phone */}
                <View style={styles.cardInfo}>
                  <View style={styles.nameRow}>
                    <Text style={styles.contactName}>
                      {contact.firstName}{'\n'}{contact.lastName}
                    </Text>
                    <View
                      style={[
                        styles.relationBadge,
                        { backgroundColor: contact.relationColor },
                      ]}
                    >
                      <Text style={[styles.relationText, { color: contact.relationTextColor }]}>
                        {contact.relation}
                      </Text>
                    </View>
                  </View>
                  <Text style={styles.phoneText}>{contact.phone}</Text>
                </View>
              </View>

              {/* Action Row */}
              <View style={styles.actionRow}>
                <TouchableOpacity style={styles.callBtn} activeOpacity={0.8}>
                  <Text style={styles.callBtnIcon}>📞</Text>
                  <Text style={styles.callBtnText}>Call Now</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.deleteBtn}
                  activeOpacity={0.8}
                  onPress={() => handleDelete(contact.id)}
                >
                  <Text style={styles.deleteBtnIcon}>🗑️</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        {/* ── Slots Remaining ── */}
        <View style={styles.slotsCard}>
          <Text style={styles.slotsIcon}>👤+</Text>
          <Text style={styles.slotsText}>{slotsRemaining} slots remaining</Text>
        </View>
      </ScrollView>

      {/* ── Bottom Navigation ── */}
      <View style={styles.bottomNav}>
        {tabs.map((tab) => {
          const isActive = tab.name === 'Contacts';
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
    marginBottom: 20,
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  shieldIcon: { fontSize: 22 },
  guardianText: { fontSize: 22, fontWeight: '800', color: '#1a1a5e' },
  emergencyBtn: {
    backgroundColor: '#ffe0ec',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  emergencyText: { color: '#c0392b', fontWeight: '800', fontSize: 13, letterSpacing: 0.5 },

  // ── Title ──
  pageTitle: { fontSize: 28, fontWeight: '800', color: '#1a1a5e', marginBottom: 6 },
  pageSubtitle: { fontSize: 14, color: '#666', lineHeight: 20, marginBottom: 24 },

  // ── Add Button ──
  addBtn: {
    backgroundColor: '#27ae60',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    gap: 10,
    marginBottom: 24,
  },
  addBtnIcon: { fontSize: 18, color: '#fff' },
  addBtnText: {
    color: '#ffffff',
    fontWeight: '800',
    fontSize: 15,
    letterSpacing: 1,
  },

  // ── Cards ──
  cardList: { gap: 16 },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 14,
    marginBottom: 16,
  },

  // Avatar
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#1a1a5e',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: '#ffffff', fontWeight: '800', fontSize: 16 },

  // Info
  cardInfo: { flex: 1 },
  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  contactName: { fontSize: 15, fontWeight: '700', color: '#1a1a5e', lineHeight: 20 },
  phoneText: { fontSize: 13, color: '#555', marginTop: 2 },

  // Relation badge
  relationBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  relationText: { fontSize: 11, fontWeight: '800', letterSpacing: 0.5 },

  // Action Row
  actionRow: { flexDirection: 'row', gap: 10 },
  callBtn: {
    flex: 1,
    backgroundColor: '#1a5c3a',
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    gap: 8,
  },
  callBtnIcon: { fontSize: 16 },
  callBtnText: { color: '#ffffff', fontWeight: '700', fontSize: 14 },
  deleteBtn: {
    width: 48,
    height: 48,
    backgroundColor: '#fdecea',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteBtnIcon: { fontSize: 18 },

  // ── Slots Remaining ──
  slotsCard: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 32,
    marginTop: 8,
    borderWidth: 1.5,
    borderColor: '#e0e0e0',
    borderStyle: 'dashed',
    borderRadius: 16,
  },
  slotsIcon: { fontSize: 36, marginBottom: 10, opacity: 0.35 },
  slotsText: { fontSize: 14, color: '#999', fontWeight: '500' },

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
