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
import { LinearGradient } from 'expo-linear-gradient';

type NavigationProp = StackNavigationProp<RootStackParamList>;

interface Contact {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  relation: string;
  trusted: boolean;
}

const MAX_CONTACTS = 5;

const AVATAR_COLORS = [
  ['#1565C0', '#1a3a8c'],
  ['#2e7d32', '#1b5e20'],
  ['#6a1b9a', '#4a148c'],
  ['#e65100', '#bf360c'],
  ['#00695c', '#004d40'],
];

const INITIAL_CONTACTS: Contact[] = [
  {
    id: '1',
    firstName: 'Ananya',
    lastName: 'Sharma',
    phone: '+91 98765 43210',
    relation: 'MOM',
    trusted: true,
  },
  {
    id: '2',
    firstName: 'Rohan',
    lastName: 'Mehta',
    phone: '+91 87654 32109',
    relation: 'DAD',
    trusted: true,
  },
  {
    id: '3',
    firstName: 'Neha',
    lastName: 'Gupta',
    phone: '+91 99887 65432',
    relation: 'BESTIE',
    trusted: false,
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
    { name: 'Call Log', icon: '📞', route: 'CallLog' },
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
          <View>
            <Text style={styles.pageTitle}>
              Emergency{' '}
              <Text style={styles.titleAccent}>Contacts</Text>
            </Text>
            <Text style={styles.pageSubtitle}>
              These people will be alerted if a scam is detected
            </Text>
          </View>
        </View>

        {/* ── Stats Strip ── */}
        <LinearGradient
          colors={['#1a3a8c', '#1565C0']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.statsStrip}
        >
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{contacts.length}</Text>
            <Text style={styles.statLabel}>Saved</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{slotsRemaining}</Text>
            <Text style={styles.statLabel}>Remaining</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{MAX_CONTACTS}</Text>
            <Text style={styles.statLabel}>Max Slots</Text>
          </View>
        </LinearGradient>

        {/* ── Add Contact Button ── */}
        <TouchableOpacity style={styles.addBtn} activeOpacity={0.85}>
          <View style={styles.addBtnIconWrap}>
            <Text style={styles.addBtnIcon}>+</Text>
          </View>
          <Text style={styles.addBtnText}>ADD EMERGENCY CONTACT</Text>
        </TouchableOpacity>

        {/* ── Contact Cards ── */}
        <View style={styles.cardList}>
          {contacts.map((contact, index) => {
            const colors = AVATAR_COLORS[index % AVATAR_COLORS.length];
            return (
              <View key={contact.id} style={styles.card}>
                {/* Card Header */}
                <View style={styles.cardTop}>
                  <LinearGradient
                    colors={colors as [string, string]}
                    style={styles.avatar}
                  >
                    <Text style={styles.avatarText}>
                      {getInitials(contact.firstName, contact.lastName)}
                    </Text>
                  </LinearGradient>

                  <View style={styles.cardInfo}>
                    <View style={styles.nameRow}>
                      <Text style={styles.contactName}>
                        {contact.firstName} {contact.lastName}
                      </Text>
                      <View style={[
                        styles.relationBadge,
                        { backgroundColor: contact.trusted ? '#e8f5e9' : '#fff8e1' }
                      ]}>
                        <Text style={[
                          styles.relationText,
                          { color: contact.trusted ? '#2e7d32' : '#f57f17' }
                        ]}>
                          {contact.relation}
                        </Text>
                      </View>
                    </View>
                    <Text style={styles.phoneText}>{contact.phone}</Text>
                    <View style={styles.trustRow}>
                      <Text style={styles.trustIcon}>
                        {contact.trusted ? '🛡️' : '⚠️'}
                      </Text>
                      <Text style={[
                        styles.trustLabel,
                        { color: contact.trusted ? '#2e7d32' : '#d97706' }
                      ]}>
                        {contact.trusted ? 'Trusted Contact' : 'Unverified'}
                      </Text>
                    </View>
                  </View>
                </View>

                {/* Divider */}
                <View style={styles.cardDivider} />

                {/* Action Row */}
                <View style={styles.actionRow}>
                  <TouchableOpacity style={styles.callBtn} activeOpacity={0.8}>
                    <Text style={styles.callBtnIcon}>📞</Text>
                    <Text style={styles.callBtnText}>Call Now</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.msgBtn} activeOpacity={0.8}>
                    <Text style={styles.msgBtnIcon}>💬</Text>
                    <Text style={styles.msgBtnText}>Message</Text>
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
            );
          })}
        </View>

        {/* ── Empty Slots ── */}
        {slotsRemaining > 0 && (
          <TouchableOpacity style={styles.slotsCard} activeOpacity={0.7}>
            <Text style={styles.slotsPlus}>+</Text>
            <Text style={styles.slotsText}>
              {slotsRemaining} more slots available
            </Text>
            <Text style={styles.slotsArrow}>›</Text>
          </TouchableOpacity>
        )}

        {/* ── Info Note ── */}
        <View style={styles.infoNote}>
          <Text style={styles.infoNoteIcon}>💡</Text>
          <Text style={styles.infoNoteText}>
            Emergency contacts will be <Text style={{ fontWeight: '800' }}>instantly alerted</Text> when a scam call is detected.
          </Text>
        </View>
      </ScrollView>

      {/* ── Bottom Navigation ── */}
      <View style={styles.bottomNav}>
        {tabs.map((tab) => {
          const isActive = tab.name === 'Contacts';
          return (
            <TouchableOpacity
              key={tab.name}
              style={styles.tabItem}
              onPress={() => {
                if (!isActive) navigation.navigate(tab.route as any);
              }}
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

  // ── Stats Strip ──
  statsStrip: {
    flexDirection: 'row',
    borderRadius: 16,
    paddingVertical: 16,
    marginBottom: 18,
    overflow: 'hidden',
  },
  statItem: { flex: 1, alignItems: 'center' },
  statNumber: { fontSize: 24, fontWeight: '900', color: '#fff', marginBottom: 2 },
  statLabel: { fontSize: 11, color: 'rgba(255,255,255,0.75)', fontWeight: '600' },
  statDivider: {
    width: 1,
    backgroundColor: 'rgba(255,255,255,0.25)',
    marginVertical: 4,
  },

  // ── Add Button ──
  addBtn: {
    backgroundColor: '#1a3a8c',
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    gap: 10,
    marginBottom: 20,
    shadowColor: '#1a3a8c',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  addBtnIconWrap: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addBtnIcon: { color: '#fff', fontSize: 18, fontWeight: '900', lineHeight: 22 },
  addBtnText: { color: '#fff', fontWeight: '800', fontSize: 14, letterSpacing: 1 },

  // ── Cards ──
  cardList: { gap: 14, marginBottom: 14 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 18,
    overflow: 'hidden',
    shadowColor: '#1a3a8c',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 3,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 16,
    gap: 14,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: '#fff', fontWeight: '900', fontSize: 18 },
  cardInfo: { flex: 1 },
  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  contactName: { fontSize: 16, fontWeight: '800', color: '#1a1a5e' },
  relationBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  relationText: { fontSize: 11, fontWeight: '800', letterSpacing: 0.5 },
  phoneText: { fontSize: 13, color: '#555', marginBottom: 6 },
  trustRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  trustIcon: { fontSize: 12 },
  trustLabel: { fontSize: 12, fontWeight: '600' },

  cardDivider: { height: 1, backgroundColor: '#f0f0f0', marginHorizontal: 16 },

  // ── Action Row ──
  actionRow: {
    flexDirection: 'row',
    gap: 8,
    padding: 12,
  },
  callBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#e8f5e9',
    borderRadius: 10,
    paddingVertical: 11,
    gap: 6,
  },
  callBtnIcon: { fontSize: 15 },
  callBtnText: { color: '#2e7d32', fontWeight: '700', fontSize: 13 },
  msgBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#e8eaf6',
    borderRadius: 10,
    paddingVertical: 11,
    gap: 6,
  },
  msgBtnIcon: { fontSize: 15 },
  msgBtnText: { color: '#1a3a8c', fontWeight: '700', fontSize: 13 },
  deleteBtn: {
    width: 44,
    height: 44,
    backgroundColor: '#fdecea',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteBtnIcon: { fontSize: 16 },

  // ── Slots Card ──
  slotsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#d0d8f0',
    borderStyle: 'dashed',
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    backgroundColor: '#f8f9ff',
    gap: 10,
  },
  slotsPlus: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#e8eaf6',
    textAlign: 'center',
    lineHeight: 32,
    fontSize: 22,
    color: '#1a3a8c',
    fontWeight: '700',
  },
  slotsText: { flex: 1, fontSize: 13, color: '#666', fontWeight: '500' },
  slotsArrow: { fontSize: 22, color: '#1565C0', fontWeight: '700' },

  // ── Info Note ──
  infoNote: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#fffbeb',
    borderRadius: 12,
    padding: 14,
    gap: 10,
    borderWidth: 1,
    borderColor: '#fde68a',
  },
  infoNoteIcon: { fontSize: 16, marginTop: 1 },
  infoNoteText: { flex: 1, fontSize: 13, color: '#92400e', lineHeight: 20 },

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
