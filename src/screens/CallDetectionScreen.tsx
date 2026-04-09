import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { useCallDetection } from '../hooks/useCallDetection';
import { CallDetectionAlert } from '../components/CallDetectionAlert';

type NavigationProp = StackNavigationProp<RootStackParamList>;

export const CallDetectionScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const {
    hasPermission,
    incomingCall,
    isAnalyzing,
    requestPermission,
    checkPermission,
    simulateCall,
    dismissAlert,
  } = useCallDetection();

  const [testPhoneNumber, setTestPhoneNumber] = useState('+1234567890');

  const handleRequestPermission = async () => {
    try {
      const result = await requestPermission();
      Alert.alert('Permission Request', result);
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to request permission');
    }
  };

  const handleCheckPermission = async () => {
    const permission = await checkPermission();
    Alert.alert(
      'Permission Status',
      permission
        ? 'App is set as default caller ID and spam app'
        : 'Permission not granted'
    );
  };

  const handleSimulateCall = () => {
    if (!testPhoneNumber.trim()) {
      Alert.alert('Error', 'Please enter a phone number');
      return;
    }
    simulateCall(testPhoneNumber);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <Text style={styles.title}>Call Detection System</Text>

      <View style={styles.statusCard}>
        <Text style={styles.statusLabel}>Permission Status:</Text>
        <View style={[styles.statusBadge, hasPermission ? styles.statusActive : styles.statusInactive]}>
          <Text style={styles.statusText}>
            {hasPermission ? '✓ Active' : '✗ Inactive'}
          </Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Setup</Text>
        
        <TouchableOpacity
          style={styles.button}
          onPress={handleRequestPermission}
          activeOpacity={0.7}
        >
          <Text style={styles.buttonText}>Request Call Screening Permission</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.buttonSecondary]}
          onPress={handleCheckPermission}
          activeOpacity={0.7}
        >
          <Text style={styles.buttonTextSecondary}>Check Permission Status</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Testing</Text>
        <Text style={styles.description}>
          Simulate an incoming call to test the detection system
        </Text>

        <TextInput
          style={styles.input}
          value={testPhoneNumber}
          onChangeText={setTestPhoneNumber}
          placeholder="Enter phone number"
          keyboardType="phone-pad"
        />

        <TouchableOpacity
          style={[styles.button, styles.buttonTest]}
          onPress={handleSimulateCall}
          activeOpacity={0.7}
        >
          <Text style={styles.buttonText}>Simulate Incoming Call</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Voice Analysis</Text>
        <Text style={styles.description}>
          Test real-time voice scam detection during a call
        </Text>

        <TouchableOpacity
          style={[styles.button, styles.buttonVoice]}
          onPress={() => navigation.navigate('LiveCall')}
          activeOpacity={0.7}
        >
          <Text style={styles.buttonText}>🎤 Test Voice Analysis</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.infoSection}>
        <Text style={styles.infoTitle}>How it works:</Text>
        <Text style={styles.infoText}>
          1. Grant call screening permission to make this app the default caller ID app
        </Text>
        <Text style={styles.infoText}>
          2. When a call comes in, the system intercepts it before ringing
        </Text>
        <Text style={styles.infoText}>
          3. The phone number is extracted and displayed
        </Text>
        <Text style={styles.infoText}>
          4. The number can be sent to backend for scam analysis
        </Text>
      </View>

      <CallDetectionAlert
        visible={isAnalyzing}
        callData={incomingCall}
        onDismiss={dismissAlert}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  contentContainer: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#333',
    marginBottom: 24,
    textAlign: 'center',
  },
  statusCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statusLabel: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
  statusBadge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  statusActive: {
    backgroundColor: '#4CAF50',
  },
  statusInactive: {
    backgroundColor: '#F44336',
  },
  statusText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },
  section: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  description: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
  },
  button: {
    backgroundColor: '#2196F3',
    borderRadius: 8,
    paddingVertical: 14,
    paddingHorizontal: 20,
    alignItems: 'center',
    marginBottom: 12,
  },
  buttonSecondary: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#2196F3',
  },
  buttonTest: {
    backgroundColor: '#FF9800',
  },
  buttonVoice: {
    backgroundColor: '#9C27B0',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  buttonTextSecondary: {
    color: '#2196F3',
    fontSize: 16,
    fontWeight: '600',
  },
  input: {
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  infoSection: {
    backgroundColor: '#E3F2FD',
    borderRadius: 12,
    padding: 20,
    marginTop: 8,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1976D2',
    marginBottom: 12,
  },
  infoText: {
    fontSize: 14,
    color: '#555',
    marginBottom: 8,
    lineHeight: 20,
  },
});
