# Call Detection System - Setup Guide

## Overview
This system implements real-time incoming call detection using Android's CallScreeningService. It intercepts calls before they ring, extracts the phone number, and displays an alert to analyze for potential scams.

## Architecture

### Android Native Layer (Kotlin)
- **CallScreeningServiceImpl.kt**: Intercepts incoming calls using Android's CallScreeningService
- **CallDetectionModule.kt**: React Native bridge module that exposes native functionality to JavaScript
- **CallDetectionPackage.kt**: Registers the native module with React Native

### React Native Layer (TypeScript)
- **CallDetectionService.ts**: Service wrapper for the native module
- **useCallDetection.ts**: React hook for managing call detection state
- **CallDetectionAlert.tsx**: UI component that displays incoming call alerts
- **GlobalCallDetection.tsx**: Global wrapper component for app-wide call detection
- **CallDetectionScreen.tsx**: Demo/testing screen

## Setup Instructions

### 1. Build the Android App
```bash
cd android
./gradlew clean
./gradlew assembleDebug
cd ..
```

### 2. Install on Device
```bash
npx react-native run-android
```

### 3. Grant Permissions
1. Open the app
2. Navigate to the "Call Detection" screen
3. Tap "Request Call Screening Permission"
4. In the system dialog, select your app as the default caller ID and spam app
5. Confirm the selection

### 4. Test the System

#### Option A: Simulate a Call (Testing)
1. In the Call Detection screen, enter a test phone number
2. Tap "Simulate Incoming Call"
3. You should see the alert: "Incoming call detected – analyzing for scam"

#### Option B: Real Call Test
1. Call your device from another phone
2. The app will intercept the call before it rings
3. The alert will appear automatically
4. The call will proceed normally (not blocked)

## How It Works

### Call Flow
1. **Incoming Call** → Android system detects incoming call
2. **CallScreeningService** → Your app intercepts the call (if set as default)
3. **Extract Number** → Phone number is extracted from call details
4. **Emit Event** → Native module sends event to React Native
5. **Display Alert** → React Native shows "Analyzing for scam" message
6. **Allow Call** → Call proceeds normally (rings on device)

### Key Features
- ✅ Real-time call interception before ringing
- ✅ Phone number extraction
- ✅ Event-driven architecture (React Native events)
- ✅ Non-blocking (calls proceed normally)
- ✅ Works as default caller ID app
- ✅ Fully on-device processing

## API Reference

### CallDetectionService

```typescript
// Request permission to be default caller ID app
await CallDetectionService.requestPermission();

// Check if permission is granted
const hasPermission = await CallDetectionService.checkPermission();

// Listen for incoming calls
const unsubscribe = CallDetectionService.addCallListener((event) => {
  console.log('Phone:', event.phoneNumber);
  console.log('Time:', event.timestamp);
});

// Simulate a call (testing only)
CallDetectionService.simulateCall('+1234567890');
```

### useCallDetection Hook

```typescript
const {
  hasPermission,      // boolean: permission status
  incomingCall,       // IncomingCallEvent | null
  isAnalyzing,        // boolean: show alert
  requestPermission,  // () => Promise<string>
  checkPermission,    // () => Promise<boolean>
  simulateCall,       // (phoneNumber: string) => void
  dismissAlert,       // () => void
} = useCallDetection();
```

## Backend Integration (Future)

To send the phone number to your Node.js backend for analysis:

```typescript
// In useCallDetection.ts, modify the listener:
const unsubscribe = CallDetectionService.addCallListener(async (event) => {
  setIncomingCall(event);
  setIsAnalyzing(true);

  // Send to backend
  try {
    const response = await fetch('https://your-api.com/analyze-call', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        phoneNumber: event.phoneNumber,
        timestamp: event.timestamp,
      }),
    });
    
    const result = await response.json();
    // Handle scam detection result
    if (result.isScam) {
      // Show warning to user
    }
  } catch (error) {
    console.error('Backend analysis failed:', error);
  }
});
```

## Requirements

- Android 10 (API 29) or higher (for CallScreeningService role)
- Android 7.0 (API 24) or higher (for CallScreeningService)
- READ_PHONE_STATE permission (already in AndroidManifest.xml)
- READ_CALL_LOG permission (already in AndroidManifest.xml)

## Troubleshooting

### Alert Not Showing
1. Check permission: Tap "Check Permission Status"
2. Ensure app is set as default caller ID app
3. Check logs: `adb logcat | grep CallScreening`

### Permission Request Not Working
- Requires Android 10+
- Some devices may not support this feature
- Try on a physical device (not emulator)

### Calls Not Being Intercepted
1. Verify app is default caller ID app in system settings
2. Check AndroidManifest.xml has the service declared
3. Restart the app after granting permission

## Files Modified/Created

### Created:
- `src/services/CallDetectionService.ts`
- `src/hooks/useCallDetection.ts`
- `src/components/CallDetectionAlert.tsx`
- `src/components/GlobalCallDetection.tsx`
- `src/screens/CallDetectionScreen.tsx`
- `android/app/src/main/java/com/railrakshak/app/CallScreeningServiceImpl.kt`
- `android/app/src/main/java/com/railrakshak/app/CallDetectionModule.kt`
- `android/app/src/main/java/com/railrakshak/app/CallDetectionPackage.kt`

### Modified:
- `App.tsx` - Added GlobalCallDetection component
- `src/navigation/AppNavigator.tsx` - Added CallDetection screen
- `android/app/src/main/java/com/railrakshak/app/MainApplication.kt` - Registered package
- `android/app/src/main/AndroidManifest.xml` - Added service and permissions

## Next Steps

1. Test with real incoming calls
2. Implement backend API for scam analysis
3. Add call blocking functionality (if needed)
4. Store call history in local database
5. Add user preferences for auto-blocking
6. Implement machine learning model for on-device scam detection
