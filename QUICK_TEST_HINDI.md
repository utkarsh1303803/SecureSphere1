# ⚡ Quick Test Guide (Hindi)

## 🚀 5 Minute Test

### Step 1: Build Karo (2 min)
```bash
cd android
./gradlew clean
cd ..
npm run android
```

### Step 2: Permission Lo (1 min)
1. App kholo
2. "Call Detection" card tap karo
3. "Request Call Screening Permission" tap karo
4. Apna app select karo
5. OK karo

### Step 3: Test Karo (2 min)
1. "Simulate Incoming Call" tap karo
2. Alert aana chahiye: "Incoming call detected – analyzing for scam"
3. ✅ Working!

---

## 📱 Real Call Test

1. Dusre phone se call karo
2. Alert phone ring se PEHLE aayega
3. Phone number dikhega
4. Call normally receive hoga

---

## ✅ Success Signs

- ✅ Permission Status: "✓ Active" (green)
- ✅ Simulate pe alert aata hai
- ✅ Real call pe alert aata hai
- ✅ Phone number correctly dikhta hai
- ✅ Koi crash nahi

---

## ❌ Problem?

**Alert nahi aa raha?**
→ Permission check karo, app restart karo

**Permission nahi mil raha?**
→ Android 10+ chahiye, physical device use karo

**Real call pe kaam nahi kar raha?**
→ System settings mein app ko default caller ID set karo

---

## 🎯 Commands

```bash
# Build
npm run android

# Logs dekhne ke liye
adb logcat | grep CallScreening

# Clean build
cd android && ./gradlew clean && cd ..
```

---

## 📍 Navigation

Home Screen → "Call Detection" card (🔍 icon)

---

## 🎉 Done!

Agar simulate call pe alert aa gaya, to **system ready hai**!

Ab backend integration kar sakte ho scam detection ke liye.

---

**Detailed steps:** `TESTING_STEPS_HINDI.md` dekho
