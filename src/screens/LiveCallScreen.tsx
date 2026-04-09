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
import { LiveCallAnalysis } from '../components/LiveCallAnalysis';
import VoiceAnalysisService from '../services/VoiceAnalysisService';

type NavigationProp = StackNavigationProp<RootStackParamList>;

const TEST_SCAM_TEXTS = [
  "This is urgent! Your bank account will be blocked. Transfer money immediately to avoid legal action.",
  "Hello sir, I am calling from Income Tax Department. You have pending tax of 50000 rupees. Pay now or police will arrest you.",
  "Your Aadhaar card is blocked. Click this link immediately to verify your details or face legal consequences.",
  "Congratulations! You won 10 lakh rupees lottery. Send 5000 processing fee to claim your prize now.",
  "This is your bank manager. Your account has suspicious activity. Share your OTP to secure your account."
];

export default function LiveCallScreen() {
  const navigation = useNavigation<NavigationProp>();

  const handleEndCall = () => {
    navigation.goBack();
  };

  const handleReportScam = () => {
    // TODO: Implement scam reporting
    console.log('Report scam');
    navigation.goBack();
  };

  const testKeywordDetection = (text: string) => {
    VoiceAnalysisService.simulateScamText(text);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f4f6fb" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>‹</Text>
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>
        <View style={styles.headerTitle}>
          <Text style={styles.logoIconHeader}>🛡️</Text>
          <Text style={styles.appNameHeader}>RailRakshak Live</Text>
        </View>
        <View style={{ width: 60 }} />
      </View>

      {/* Page Title */}
      <View style={styles.titleSection}>
        <Text style={styles.pageTitle}>Call Analysis</Text>
        <Text style={styles.pageSubtitle}>Real-time voice scam detection</Text>
      </View>

      {/* Live Call Analysis Component */}
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <LiveCallAnalysis onEndCall={handleEndCall} onReportScam={handleReportScam} />
        
        {/* Test Keyword Detection Panel */}
        <View style={styles.testPanel}>
          <Text style={styles.testTitle}>🧪 Test Keyword Detection</Text>
          <Text style={styles.testSubtitle}>Tap to simulate scam text analysis</Text>
          
          {TEST_SCAM_TEXTS.map((text, index) => (
            <TouchableOpacity
              key={index}
              style={styles.testButton}
              onPress={() => testKeywordDetection(text)}
            >
              <View style={styles.testButtonHeader}>
                <Text style={styles.testButtonNumber}>Test {index + 1}</Text>
                <Text style={styles.testButtonIcon}>▶</Text>
              </View>
              <Text style={styles.testButtonText} numberOfLines={2}>
                {text}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#f4f6fb' 
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 52,
    paddingBottom: 12,
  },
  backBtn: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 4 
  },
  backIcon: { 
    fontSize: 32, 
    color: '#1a3a8c', 
    fontWeight: '300' 
  },
  backText: { 
    fontSize: 16, 
    color: '#1a3a8c', 
    fontWeight: '600' 
  },
  headerTitle: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 6 
  },
  logoIconHeader: { 
    fontSize: 20 
  },
  appNameHeader: { 
    fontSize: 16, 
    fontWeight: '800', 
    color: '#1a3a8c' 
  },
  titleSection: { 
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  pageTitle: { 
    fontSize: 28, 
    fontWeight: '900', 
    color: '#1a1a5e', 
    marginBottom: 4 
  },
  pageSubtitle: { 
    fontSize: 14, 
    color: '#888' 
  },
  scrollView: { 
    flex: 1 
  },
  testPanel: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    margin: 16,
    marginTop: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  testTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a1a5e',
    marginBottom: 4,
  },
  testSubtitle: {
    fontSize: 13,
    color: '#888',
    marginBottom: 16,
  },
  testButton: {
    backgroundColor: '#f0f4ff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#d0e0ff',
  },
  testButtonHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  testButtonNumber: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1a3a8c',
  },
  testButtonIcon: {
    fontSize: 12,
    color: '#1a3a8c',
  },
  testButtonText: {
    fontSize: 13,
    color: '#555',
    lineHeight: 18,
  },
});
