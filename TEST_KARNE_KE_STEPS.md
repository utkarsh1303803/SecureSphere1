# 📱 Call Detection System - Testing Steps

## ✅ Setup Complete Hai:
- Metro Bundler: Running ✅
- App Installed: com.railrakshak.app ✅
- Phone Connected: USB ✅

---

## 🧪 STEP 1: App Ko Load Karo

### Phone Pe:
1. **App icon dhundo** - "RailRakshak" ya "SecureSphere" naam se
2. **App tap karke kholo**
3. **Wait karo** 5-10 seconds - App Metro se connect ho raha hai

### Kya Dikhna Chahiye:
- ✅ Splash screen
- ✅ Home screen load ho jaye
- ✅ Koi red error screen nahi aana chahiye

### Agar App Nahi Khul Raha:
```bash
# Computer terminal mein ye command run karo:
adb shell am start -n com.railrakshak.app/.MainActivity
```

---

## 🧪 STEP 2: Call Detection Screen Pe Jao

### Phone Pe:
1. **Home screen** pe 4 cards dikhenge:
   - 📞 Call Protection
   - 🔍 **Call Detection** ← Ye wala
   - 🕐 Call History
   - 📚 Learning Zone

2. **"Call Detection" card** pe tap karo (🔍 icon wala)

### Kya Dikhna Chahiye:
- ✅ Naya screen khulega: "Call Detection System"
- ✅ Upar "Permission Status" dikhega
- ✅ Red badge: "✗ Inactive"
- ✅ 3 buttons dikhenge:
  - "Request Call Screening Permission" (blue)
  - "Check Permission Status" (white)
  - "Simulate Incoming Call" (orange)

---

## 🧪 STEP 3: Permission Request Karo

### Phone Pe:
1. **"Request Call Screening Permission"** button tap karo (blue wala)

### Kya Hoga:
- ✅ Android system dialog khulega
- ✅ Title: "Default caller ID & spam app"
- ✅ List mein apps dikhenge

### Dialog Mein:
1. **Apna app dhundo**: "RailRakshak" ya "SecureSphere"
2. **App pe tap karo** - Select ho jayega
3. **"OK"** ya **"Set as default"** button dabao

### Wapas App Mein:
- ✅ Permission Status ab **"✓ Active"** (green) hona chahiye

---

## 🧪 STEP 4: Permission Verify Karo

### Phone Pe:
1. **"Check Permission Status"** button tap karo (white wala)

### Kya Dikhna Chahiye:
- ✅ Alert popup aayega
- ✅ Message: **"App is set as default caller ID and spam app"**
- ✅ "OK" button

### Agar "Permission not granted" Dikhe:
- Step 3 repeat karo
- System settings check karo (neeche dekho)

---

## 🧪 STEP 5: Simulate Call Test (MAIN TEST!)

### Phone Pe:
1. **Phone number field** mein number likha hoga: `+1234567890`
2. **"Simulate Incoming Call"** button tap karo (orange wala)

### 🎯 KYA HONA CHAHIYE (IMPORTANT!):

**Immediately (turant):**
- ✅ **Popup alert aayega** screen ke beech mein
- ✅ **Title**: "Incoming Call Detected"
- ✅ **Message**: "Analyzing for scam..."
- ✅ **Phone number**: +1234567890
- ✅ **Time**: Current time
- ✅ **Loading spinner** ghumega
- ✅ **"Dismiss" button** neeche

**5 Seconds Baad:**
- ✅ Alert automatically band ho jayega

### Test Successful Hai Agar:
- ✅ Alert aaya
- ✅ Phone number correctly dikha
- ✅ Time dikha
- ✅ 5 second baad auto-dismiss hua
- ✅ Koi crash nahi hua

---

## 🧪 STEP 6: Custom Number Se Test

### Phone Pe:
1. **Phone number field** mein apna number type karo
   - Example: `+919876543210`
2. **"Simulate Incoming Call"** tap karo

### Verify:
- ✅ Alert mein tumhara number dikhna chahiye
- ✅ Baaki sab same

---

## 🧪 STEP 7: Multiple Times Test

### Phone Pe:
1. **3-4 baar** "Simulate Incoming Call" tap karo
2. Har baar alert aana chahiye

### Verify:
- ✅ Har baar alert aata hai
- ✅ App crash nahi hota
- ✅ Performance smooth hai

---

## 🧪 STEP 8: Real Call Test (FINAL TEST!)

### Setup:
1. **Dusra phone** ya **kisi friend ka phone** lo
2. **Test phone ka number** note karo

### Test:
1. Dusre phone se **apne test phone ko call karo**
2. **Dhyan se dekho** kya hota hai

### 🎯 KYA HONA CHAHIYE:

**Call Aate Hi (Phone Ring Se PEHLE):**
- ✅ **Alert popup aayega**
- ✅ **Caller ka number** dikhega
- ✅ **"Analyzing for scam..."** message
- ✅ **Loading spinner**

**Alert Ke Baad:**
- ✅ Phone **ring karega** normally
- ✅ Call **receive kar sakte ho**
- ✅ Call **normally kaam karegi**

### Test Successful Hai Agar:
- ✅ Alert phone ring se PEHLE aaya
- ✅ Caller ka number correctly dikha
- ✅ Call normally proceed hua
- ✅ Call receive kar paye
- ✅ Call quality normal thi

---

## 🧪 STEP 9: Different Screens Pe Test

### Test 1: Home Screen
1. **Back button** daba ke Home screen pe jao
2. **Simulate call** karo ya **real call** karo
3. ✅ Alert Home screen pe bhi dikhna chahiye

### Test 2: Settings Screen
1. **Settings** pe jao
2. **Simulate/Real call** karo
3. ✅ Alert Settings screen pe bhi dikhna chahiye

### Test 3: Any Screen
- Alert **har screen pe** dikhna chahiye
- Ye **global feature** hai

---

## ✅ SUCCESS CRITERIA

### Sab Test Pass Hain Agar:

**Permission:**
- ✅ Permission successfully granted
- ✅ Status "Active" dikha raha hai

**Simulate Test:**
- ✅ Alert aata hai
- ✅ Phone number correctly dikhta hai
- ✅ Time dikhta hai
- ✅ Auto-dismiss hota hai
- ✅ Multiple times kaam karta hai

**Real Call Test:**
- ✅ Alert phone ring se pehle aata hai
- ✅ Caller number correctly dikhta hai
- ✅ Call normally proceed hoti hai
- ✅ Call receive kar sakte hain

**Global Test:**
- ✅ Alert har screen pe dikhta hai
- ✅ Koi crash nahi
- ✅ Performance smooth hai

---

## 🐛 TROUBLESHOOTING

### Problem 1: Alert Nahi Aa Raha

**Solution:**
```bash
# Computer terminal mein:
adb logcat | findstr CallScreening
```

**Check Karo:**
1. Permission granted hai?
2. App default caller ID app hai?
3. Logs mein error hai?

**Fix:**
1. App restart karo
2. Permission phir se do
3. Phone restart karo

---

### Problem 2: Permission Request Fail

**Reason:**
- Android version 10 se kam hai
- Device support nahi karta
- Manufacturer restriction hai

**Solution:**
1. Android version check karo: Settings → About Phone
2. Dusre device pe try karo
3. Physical device use karo (emulator nahi)

---

### Problem 3: Real Call Pe Alert Nahi Aata

**Check:**
1. System Settings → Apps → RailRakshak
2. "Default apps" section
3. "Caller ID and spam" mein tumhara app selected hai?

**Fix:**
1. Manually system settings se set karo
2. App restart karo
3. Permission phir se grant karo

---

### Problem 4: App Crash Ho Raha Hai

**Logs Dekho:**
```bash
# Computer terminal mein:
adb logcat | findstr "AndroidRuntime"
```

**Fix:**
1. App uninstall karo
2. Phir se install karo:
   ```bash
   adb install -r android\app\build\outputs\apk\debug\app-debug.apk
   ```
3. Fresh start karo

---

## 📊 TEST RESULTS FORM

### Test Date: __________
### Tester: __________
### Phone Model: __________
### Android Version: __________

**Results:**

| Test | Status | Notes |
|------|--------|-------|
| App Launch | ⬜ Pass ⬜ Fail | |
| Permission Request | ⬜ Pass ⬜ Fail | |
| Permission Verify | ⬜ Pass ⬜ Fail | |
| Simulate Call | ⬜ Pass ⬜ Fail | |
| Custom Number | ⬜ Pass ⬜ Fail | |
| Multiple Calls | ⬜ Pass ⬜ Fail | |
| Real Call | ⬜ Pass ⬜ Fail | |
| Global Alert | ⬜ Pass ⬜ Fail | |

**Overall Status:** ⬜ PASS ⬜ FAIL

**Comments:**
_________________________________
_________________________________
_________________________________

---

## 🎉 NEXT STEPS (After Testing)

Agar sab tests pass ho gaye:

1. ✅ **Backend Integration** - Phone number backend ko bhejo
2. ✅ **Scam Analysis** - Backend se scam check karo
3. ✅ **Database** - Call history save karo
4. ✅ **Blocking** - Scam calls block karo (optional)
5. ✅ **ML Model** - On-device scam detection

---

## 📞 QUICK COMMANDS

### App Launch:
```bash
adb shell am start -n com.railrakshak.app/.MainActivity
```

### App Restart:
```bash
adb shell am force-stop com.railrakshak.app
adb shell am start -n com.railrakshak.app/.MainActivity
```

### Logs Dekho:
```bash
adb logcat | findstr CallScreening
```

### App Uninstall:
```bash
adb uninstall com.railrakshak.app
```

### App Install:
```bash
adb install -r android\app\build\outputs\apk\debug\app-debug.apk
```

---

## 🎯 TESTING CHECKLIST (Quick)

- [ ] App launch hua
- [ ] Home screen dikha
- [ ] Call Detection screen khula
- [ ] Permission request kiya
- [ ] Permission granted
- [ ] Status "Active" dikha
- [ ] Simulate call - Alert aaya
- [ ] Phone number correctly dikha
- [ ] Time dikha
- [ ] Auto-dismiss hua
- [ ] Custom number test - Pass
- [ ] Multiple times test - Pass
- [ ] Real call test - Alert aaya
- [ ] Alert phone ring se pehle aaya
- [ ] Call normally proceed hua
- [ ] Different screens test - Pass
- [ ] Koi crash nahi hua

**Total: ___/18 Tests Passed**

---

## 🚀 READY TO TEST!

Ab phone uthao aur testing shuru karo! 📱

**Good Luck! 🎉**
