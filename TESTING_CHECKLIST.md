# Testing Checklist - Call Detection System

## Pre-Testing Setup

- [ ] Android device with Android 10+ (API 29 or higher)
- [ ] Physical device recommended (emulator may not fully support)
- [ ] USB debugging enabled
- [ ] Device connected to computer

## Build & Installation

```bash
# Clean build
cd android
./gradlew clean
cd ..

# Install on device
npx react-native run-android
```

- [ ] App builds successfully
- [ ] App installs on device
- [ ] App launches without crashes
- [ ] No red screen errors

## Permission Testing

### 1. Check Initial State
- [ ] Open app
- [ ] Navigate to "Call Detection" screen (tap card on home)
- [ ] Verify "Permission Status" shows "✗ Inactive"

### 2. Request Permission
- [ ] Tap "Request Call Screening Permission"
- [ ] System dialog appears
- [ ] Select your app from the list
- [ ] Confirm selection
- [ ] Return to app
- [ ] Tap "Check Permission Status"
- [ ] Verify alert shows "App is set as default caller ID and spam app"
- [ ] Verify "Permission Status" badge shows "✓ Active"

## Simulated Call Testing

### 1. Basic Simulation
- [ ] In Call Detection screen, verify default number is shown
- [ ] Tap "Simulate Incoming Call"
- [ ] Alert appears with:
  - [ ] Title: "Incoming Call Detected"
  - [ ] Message: "Analyzing for scam..."
  - [ ] Phone number displayed
  - [ ] Timestamp displayed
  - [ ] Loading spinner visible
- [ ] Alert auto-dismisses after 5 seconds
- [ ] OR tap "Dismiss" button to close manually

### 2. Custom Number Simulation
- [ ] Enter custom phone number (e.g., +1234567890)
- [ ] Tap "Simulate Incoming Call"
- [ ] Verify alert shows the custom number
- [ ] Dismiss alert

### 3. Multiple Simulations
- [ ] Simulate call 3 times in quick succession
- [ ] Verify each alert appears
- [ ] Verify no crashes or freezes

## Real Call Testing

### 1. Incoming Call from Known Number
- [ ] Call your device from another phone
- [ ] Alert appears BEFORE phone starts ringing
- [ ] Alert shows correct phone number
- [ ] Alert shows current timestamp
- [ ] Phone rings normally after alert appears
- [ ] Can answer call normally
- [ ] Call functions normally

### 2. Incoming Call from Unknown Number
- [ ] Call from a number not in contacts
- [ ] Alert appears with full number
- [ ] Call proceeds normally

### 3. Multiple Incoming Calls
- [ ] Receive 2-3 calls in succession
- [ ] Each call triggers alert
- [ ] No crashes or performance issues

## Global Detection Testing

### 1. Detection on Different Screens
- [ ] Navigate to Home screen
- [ ] Simulate or receive call
- [ ] Alert appears on Home screen
- [ ] Navigate to Settings screen
- [ ] Simulate or receive call
- [ ] Alert appears on Settings screen
- [ ] Navigate to Call Log screen
- [ ] Simulate or receive call
- [ ] Alert appears on Call Log screen

### 2. Alert Behavior
- [ ] Alert appears as modal overlay
- [ ] Alert is centered on screen
- [ ] Alert has semi-transparent background
- [ ] Can dismiss alert by tapping "Dismiss"
- [ ] Can dismiss alert by tapping outside (on overlay)
- [ ] Alert auto-dismisses after 5 seconds

## Edge Cases

### 1. Permission Revoked
- [ ] Go to device Settings → Apps → Your App
- [ ] Change default caller ID app to another app
- [ ] Return to your app
- [ ] Tap "Check Permission Status"
- [ ] Verify shows "Permission not granted"
- [ ] Receive a call
- [ ] Verify alert does NOT appear (permission revoked)

### 2. App in Background
- [ ] Minimize app (press home button)
- [ ] Receive incoming call
- [ ] Verify alert appears (may need to open app)
- [ ] Note: Background behavior depends on Android version

### 3. App Closed
- [ ] Force close app
- [ ] Receive incoming call
- [ ] Note: Service may not run when app is fully closed
- [ ] This is expected behavior for security

## Performance Testing

- [ ] No lag when alert appears
- [ ] No lag when dismissing alert
- [ ] No memory leaks (test with multiple calls)
- [ ] Battery usage is reasonable
- [ ] No excessive CPU usage

## Logs & Debugging

### Check Logs
```bash
# Filter for call screening logs
adb logcat | grep CallScreening

# Filter for React Native logs
adb logcat | grep ReactNative
```

### Expected Log Output
```
CallScreeningService: Incoming call detected from: +1234567890
```

- [ ] Logs show incoming calls
- [ ] No error messages in logs
- [ ] No crash reports

## UI/UX Testing

### Alert Design
- [ ] Alert is visually appealing
- [ ] Text is readable
- [ ] Colors are appropriate
- [ ] Animations are smooth
- [ ] Loading spinner rotates smoothly
- [ ] Button is easy to tap

### Responsiveness
- [ ] Alert appears within 1 second of call
- [ ] Dismiss button responds immediately
- [ ] No UI freezing or stuttering

## Integration Testing

### Navigation
- [ ] Can navigate to Call Detection screen from Home
- [ ] Can navigate back from Call Detection screen
- [ ] Navigation doesn't break after receiving call

### State Management
- [ ] Permission state persists across app restarts
- [ ] Alert state resets properly after dismissal
- [ ] No stale data displayed

## Final Verification

- [ ] All tests passed
- [ ] No crashes encountered
- [ ] No errors in logs
- [ ] Performance is acceptable
- [ ] Ready for backend integration

## Known Limitations

- ⚠️ Requires Android 10+ (API 29) for permission system
- ⚠️ May not work on all Android devices (manufacturer restrictions)
- ⚠️ Service may not run when app is fully closed
- ⚠️ Background behavior varies by Android version
- ⚠️ Some devices require additional permissions

## Troubleshooting

### Alert Not Appearing
1. Check permission status
2. Verify app is default caller ID app in system settings
3. Check logs for errors
4. Restart app
5. Restart device

### Permission Request Fails
1. Verify Android version is 10+
2. Try on different device
3. Check if device supports CallScreeningService
4. Check manufacturer restrictions

### Calls Not Intercepted
1. Verify permission is granted
2. Check service is declared in AndroidManifest.xml
3. Verify app is default caller ID app
4. Restart app after granting permission

## Test Results

Date: _______________
Tester: _______________
Device: _______________
Android Version: _______________

Overall Status: [ ] PASS  [ ] FAIL

Notes:
_______________________________________
_______________________________________
_______________________________________
