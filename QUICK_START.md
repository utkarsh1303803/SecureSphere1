# Quick Start Guide - Call Detection System

## What's Been Implemented

✅ **Android Native Layer**
- CallScreeningService that intercepts incoming calls
- React Native bridge module for communication
- Event-driven architecture

✅ **React Native Frontend**
- Service wrapper for native module
- Custom hook for state management
- Alert component for displaying call notifications
- Demo/testing screen
- Global call detection across the app

✅ **Integration**
- Added to app navigation
- Global detection component in App.tsx
- Feature card on home screen

## How to Use

### 1. Build & Run
```bash
# Clean and build Android
cd android
./gradlew clean
cd ..

# Run on device
npx react-native run-android
```

### 2. Grant Permission
1. Open the app
2. Tap the "Call Detection" card on the home screen
3. Tap "Request Call Screening Permission"
4. Select your app as the default caller ID app
5. Confirm

### 3. Test It

**Option A: Simulate (Easy Testing)**
1. In Call Detection screen, enter a phone number
2. Tap "Simulate Incoming Call"
3. Alert appears: "Incoming call detected – analyzing for scam"

**Option B: Real Call**
1. Call your device from another phone
2. Alert appears automatically before the phone rings
3. Call proceeds normally

## What Happens When a Call Comes In

```
Incoming Call
    ↓
CallScreeningService intercepts
    ↓
Phone number extracted
    ↓
Event sent to React Native
    ↓
Alert displayed: "Incoming call detected – analyzing for scam"
    ↓
Call proceeds normally (rings)
```

## Key Files

**Android (Kotlin)**
- `android/app/src/main/java/com/railrakshak/app/CallScreeningServiceImpl.kt`
- `android/app/src/main/java/com/railrakshak/app/CallDetectionModule.kt`
- `android/app/src/main/java/com/railrakshak/app/CallDetectionPackage.kt`

**React Native (TypeScript)**
- `src/services/CallDetectionService.ts` - Native module wrapper
- `src/hooks/useCallDetection.ts` - React hook
- `src/components/CallDetectionAlert.tsx` - Alert UI
- `src/components/GlobalCallDetection.tsx` - Global wrapper
- `src/screens/CallDetectionScreen.tsx` - Demo screen

**Modified**
- `App.tsx` - Added GlobalCallDetection
- `src/navigation/AppNavigator.tsx` - Added CallDetection route
- `src/screens/HomeScreen.tsx` - Added feature card
- `android/app/src/main/AndroidManifest.xml` - Service declaration
- `android/app/src/main/java/com/railrakshak/app/MainApplication.kt` - Package registration

## Next Steps (Backend Integration)

To send phone numbers to your Node.js backend:

```typescript
// In src/hooks/useCallDetection.ts
const unsubscribe = CallDetectionService.addCallListener(async (event) => {
  setIncomingCall(event);
  setIsAnalyzing(true);

  // Send to backend
  try {
    const response = await fetch('YOUR_API_URL/analyze-call', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        phoneNumber: event.phoneNumber,
        timestamp: event.timestamp,
      }),
    });
    
    const data = await response.json();
    // Handle response (e.g., show if it's a scam)
  } catch (error) {
    console.error('Backend error:', error);
  }
});
```

## Troubleshooting

**Alert not showing?**
- Check permission status in Call Detection screen
- Ensure app is set as default caller ID app
- Check logs: `adb logcat | grep CallScreening`

**Permission request fails?**
- Requires Android 10+ (API 29)
- Test on physical device (not emulator)
- Some devices may not support this feature

**Calls not intercepted?**
- Verify app is default caller ID app in system settings
- Restart app after granting permission
- Check AndroidManifest.xml has service declared

## Requirements

- Android 10+ (API 29) for permission system
- Android 7.0+ (API 24) for CallScreeningService
- Physical device recommended (emulator may not support)

## Support

For detailed documentation, see `CALL_DETECTION_SETUP.md`
