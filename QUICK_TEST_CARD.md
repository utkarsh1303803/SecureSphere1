# 🎯 Quick Test Card - Call Detection

## 📱 PHONE PE (5 Minutes Test)

### Step 1: App Kholo
- App icon tap karo
- Home screen load hone do

### Step 2: Call Detection Screen
- Home pe "Call Detection" card (🔍) tap karo
- Screen khul jayegi

### Step 3: Permission Do
- "Request Call Screening Permission" tap karo
- Dialog mein apna app select karo
- "OK" karo
- Status "✓ Active" (green) hona chahiye

### Step 4: Simulate Test
- "Simulate Incoming Call" tap karo
- **Alert aana chahiye:**
  - ✅ "Incoming Call Detected"
  - ✅ "Analyzing for scam..."
  - ✅ Phone number: +1234567890
  - ✅ Time dikhe
  - ✅ 5 sec baad auto-close

### Step 5: Real Call Test
- Dusre phone se call karo
- **Alert phone ring se PEHLE aana chahiye**
- Call normally proceed hogi

---

## ✅ SUCCESS = Sab ✅ Mile

---

## 🐛 Problem?

**Alert nahi aaya?**
→ Permission check karo, app restart karo

**Permission nahi mil raha?**
→ Android 10+ chahiye

**Real call pe nahi aaya?**
→ System settings check karo

---

## 💻 COMPUTER PE (Commands)

### App Launch:
```bash
adb shell am start -n com.railrakshak.app/.MainActivity
```

### Logs Dekho:
```bash
adb logcat | findstr CallScreening
```

### App Restart:
```bash
adb shell am force-stop com.railrakshak.app
adb shell am start -n com.railrakshak.app/.MainActivity
```

---

## 📊 Quick Checklist

- [ ] App khula
- [ ] Call Detection screen khula
- [ ] Permission diya
- [ ] Status "Active"
- [ ] Simulate - Alert aaya ✅
- [ ] Real call - Alert aaya ✅
- [ ] Koi crash nahi

**7/7 = SUCCESS! 🎉**
