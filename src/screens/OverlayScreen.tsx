import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');

export default function OverlayScreen() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      
      <LinearGradient
        colors={['#8B1A1A', '#c53935', '#e53935']}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        {/* Large Background Icon */}
        <View style={styles.bgIconContainer}>
          <Text style={styles.bgIcon}>🚨</Text>
        </View>

        <View style={styles.content}>
          {/* Alert Header */}
          <View style={styles.alertHeader}>
            <View style={styles.alertIconCircle}>
              <Text style={styles.alertIconText}>⚠️</Text>
            </View>
            <Text style={styles.alertTitle}>धोखाधड़ी कॉल! (Scam Alert)</Text>
          </View>

          {/* Risk Badge */}
          <View style={styles.riskBadge}>
            <Text style={styles.riskText}>Risk Level: HIGH (98%)</Text>
          </View>

          {/* Analyze Box */}
          <View style={styles.analyzeBox}>
            <Text style={styles.numberLabel}>TARGET NUMBER</Text>
            <Text style={styles.phoneNumber}>+91-98765-43210</Text>
            
            <View style={styles.mlBox}>
              <View style={styles.mlTag}>
                <Text style={styles.mlTagText}>SECURESPHERE AI ANALYSIS</Text>
              </View>
              <Text style={styles.mlText}>
                "Suspicious pattern detected: Caller is asking for OTP/Banking details. Pattern matches known financial scam tactics."
              </Text>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionSection}>
            <TouchableOpacity 
              style={styles.hangUpBtn} 
              activeOpacity={0.9}
              onPress={() => navigation.goBack()}
            >
              <Text style={styles.hangUpIcon}>📵</Text>
              <Text style={styles.hangUpText}>काट दो! (END CALL)</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.speakerBtn} activeOpacity={0.8}>
              <Text style={styles.speakerIcon}>🔊</Text>
              <Text style={styles.speakerText}>SPEAKER ON</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              onPress={() => navigation.goBack()}
              style={styles.ignoreContainer}
            >
              <Text style={styles.ignoreText}>अनदेखा करें (Ignore)</Text>
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  gradient: { flex: 1 },
  
  bgIconContainer: {
    position: 'absolute',
    top: '10%',
    right: -20,
    opacity: 0.1,
  },
  bgIcon: { fontSize: 200 },

  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: '30%',
    alignItems: 'center',
  },

  alertHeader: {
    alignItems: 'center',
    marginBottom: 20,
  },
  alertIconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.4)',
  },
  alertIconText: { fontSize: 40 },
  alertTitle: {
    fontSize: 28,
    fontWeight: '900',
    color: '#fff',
    textAlign: 'center',
    letterSpacing: 0.5,
  },

  riskBadge: {
    backgroundColor: 'rgba(0,0,0,0.3)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
    marginBottom: 32,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  riskText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 16,
  },

  analyzeBox: {
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 24,
    padding: 24,
    marginBottom: 40,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  numberLabel: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.7)',
    fontWeight: '800',
    letterSpacing: 1.5,
    marginBottom: 6,
    textAlign: 'center',
  },
  phoneNumber: {
    fontSize: 26,
    fontWeight: '900',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 20,
    letterSpacing: 1,
  },
  mlBox: {
    backgroundColor: 'rgba(0,0,0,0.2)',
    padding: 16,
    borderRadius: 16,
  },
  mlTag: {
    alignSelf: 'flex-start',
    backgroundColor: '#fff',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    marginBottom: 8,
  },
  mlTagText: {
    color: '#e53935',
    fontSize: 10,
    fontWeight: '900',
  },
  mlText: {
    color: '#fff',
    fontSize: 14,
    lineHeight: 22,
    fontWeight: '600',
  },

  actionSection: {
    width: '100%',
    gap: 16,
  },
  hangUpBtn: {
    width: '100%',
    backgroundColor: '#fff',
    paddingVertical: 18,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 8,
  },
  hangUpIcon: { fontSize: 24 },
  hangUpText: {
    color: '#e53935',
    fontSize: 20,
    fontWeight: '900',
  },

  speakerBtn: {
    width: '100%',
    backgroundColor: 'rgba(0,0,0,0.25)',
    paddingVertical: 18,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  speakerIcon: { fontSize: 22 },
  speakerText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '800',
  },

  ignoreContainer: {
    alignItems: 'center',
    paddingTop: 10,
  },
  ignoreText: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 15,
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
});
