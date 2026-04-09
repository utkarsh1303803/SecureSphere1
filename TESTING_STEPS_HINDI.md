# Call Detection System - Testing Steps (Hindi)

## 📱 Zaruri Cheezein

- Android phone (Android 10 ya usse upar)
- USB cable
- Computer mein USB debugging on ho

---

## 🚀 Step 1: App Build Karo

```bash
# Terminal mein ye commands run karo:

# Pehle clean karo
cd android
./gradlew clean
cd ..

# Ab app build aur install karo
npm run android
```

**Kya hona chahiye:**
- ✅ App build ho jaye bina error ke
- ✅ Phone mein app install ho jaye
- ✅ App khul jaye automatically

---

## 🔐 Step 2: Permission Lo

### 2.1 Call Detection Screen Kholo
1. App kholo
2. Home screen pe **"Call Detection"** card pe tap karo (🔍 icon wala)
3. Screen khul jayegi

### 2.2 Permission Status Check Karo
- Upar **"Permission Status"** dekho
- Abhi **"✗ Inactive"** dikhega (red color mein)

### 2.3 Permission Request Karo
1. **"Request Call Screening Permission"** button pe tap karo (blue button)
2. Android ka dialog box khulega
3. List mein apna app dhundo: **"RailRakshak"** ya **"SecureSphere"**
4. App ko select karo
5. **"OK"** ya **"Set as default"** pe tap karo
6. Wapas app mein aa jao

### 2.4 Verify Karo
1. **"Check Permission Status"** button pe tap karo (white button)
2. Alert dikhega: **"App is set as default caller ID and spam app"**
3. Upar **"Permission Status"** ab **"✓ Active"** dikhega (green color mein)

---

## 🧪 Step 3: Test Karo (Simulate Call)

### 3.1 Pehla Test
1. Call Detection screen mein raho
2. Neeche **"Testing"** section mein phone number likha hoga: `+1234567890`
3. **"Simulate Incoming Call"** button pe tap karo (orange button)

**Kya hona chahiye:**
- ✅ Ek popup/alert aayega screen pe
- ✅ Alert mein likha hoga: **"Incoming Call Detected"**
- ✅ Neeche likha hoga: **"Analyzing for scam..."**
- ✅ Phone number dikhega: `+1234567890`
- ✅ Time dikhega
- ✅ Loading spinner ghumega
- ✅ 5 second baad alert apne aap band ho jayega
- ✅ Ya **"Dismiss"** button pe tap karke band kar sakte ho

### 3.2 Apna Number Test Karo
1. Phone number field mein apna number likho (jaise: `+919876543210`)
2. **"Simulate Incoming Call"** pe tap karo
3. Alert mein tumhara number dikhna chahiye

### 3.3 Multiple Times Test Karo
1. 3-4 baar simulate karo
2. Har baar alert aana chahiye
3. App crash nahi hona chahiye

---

## 📞 Step 4: Real Call Test Karo

### 4.1 Dusre Phone Se Call Karo
1. Kisi dusre phone se apne test phone ko call karo
2. **Dhyan do:** Alert phone ring hone se PEHLE aayega

**Kya hona chahiye:**
- ✅ Call aate hi alert popup aayega
- ✅ Alert mein caller ka number dikhega
- ✅ Alert mein current time dikhega
- ✅ Alert ke baad phone ring karega
- ✅ Call normal receive ho jayega
- ✅ Call normally kaam karega

### 4.2 Unknown Number Se Test Karo
1. Kisi unknown number se call karo
2. Alert mein pura number dikhna chahiye
3. Call normally proceed hona chahiye

---

## 🌍 Step 5: Different Screens Pe Test Karo

### 5.1 Home Screen Pe
1. Back button daba ke Home screen pe jao
2. Ab simulate call karo ya real call karo
3. Alert Home screen pe bhi dikhna chahiye

### 5.2 Settings Screen Pe
1. Settings pe jao
2. Call simulate/receive karo
3. Alert Settings screen pe bhi dikhna chahiye

### 5.3 Kisi Bhi Screen Pe
- Alert har screen pe dikhna chahiye
- Ye global feature hai

---

## ✅ Quick Checklist

### Permission Test
- [ ] Permission request kiya
- [ ] App ko default caller ID app set kiya
- [ ] Permission status "Active" dikha raha hai

### Simulate Test
- [ ] Default number se simulate kiya - Alert aaya
- [ ] Custom number se simulate kiya - Alert aaya
- [ ] Multiple times test kiya - Har baar alert aaya

### Real Call Test
- [ ] Real call receive kiya - Alert aaya
- [ ] Alert phone ring se pehle aaya
- [ ] Call normally receive hua
- [ ] Call quality normal thi

### Global Test
- [ ] Home screen pe alert aaya
- [ ] Settings screen pe alert aaya
- [ ] Different screens pe kaam kar raha hai

---

## 🐛 Problem Ho To

### Alert Nahi Aa Raha
**Solution:**
1. Permission check karo - "Check Permission Status" button dabao
2. Phone settings mein jao:
   - Settings → Apps → RailRakshak → Default apps
   - Check karo "Caller ID and spam" mein tumhara app selected hai
3. App restart karo
4. Phone restart karo

### Permission Request Kaam Nahi Kar Raha
**Solution:**
1. Check karo phone Android 10 ya usse upar hai
2. Dusre phone pe try karo
3. Physical device use karo (emulator pe kaam nahi karega)

### Real Call Pe Alert Nahi Aa Raha
**Solution:**
1. Permission granted hai confirm karo
2. App ko default caller ID app set karo system settings mein
3. Permission dene ke baad app restart karo
4. Logs check karo:
   ```bash
   adb logcat | grep CallScreening
   ```

---

## 📊 Expected Results

### Successful Test
```
✅ Permission granted
✅ Simulate call - Alert aaya
✅ Real call - Alert aaya
✅ Alert phone ring se pehle aaya
✅ Phone number correctly dikha
✅ Call normally proceed hua
✅ Koi crash nahi hua
```

### Logs Mein Ye Dikhna Chahiye
```
CallScreeningService: Incoming call detected from: +1234567890
```

---

## 🎯 Final Verification

Sab kuch test karne ke baad:

1. **Permission:** ✅ Active
2. **Simulate Call:** ✅ Working
3. **Real Call:** ✅ Working
4. **Alert Display:** ✅ Showing correctly
5. **Phone Number:** ✅ Displaying correctly
6. **No Crashes:** ✅ Stable

---

## 📝 Notes

- **Android 10+ zaruri hai** permission system ke liye
- **Physical device recommended** - Emulator pe properly kaam nahi karega
- **App fully closed ho to** service kaam nahi karega (ye normal hai)
- **Background mein** app ho to bhi kaam karega

---

## 🎉 Success!

Agar sab steps pass ho gaye, to tumhara call detection system **ready hai**!

Ab tum:
- Real-time incoming calls detect kar sakte ho
- Phone numbers extract kar sakte ho
- Backend API se connect kar sakte ho scam analysis ke liye
- Users ko scam calls se protect kar sakte ho

---

## 🆘 Help Chahiye?

Agar koi problem aa rahi hai to:
1. Logs check karo: `adb logcat | grep CallScreening`
2. TESTING_CHECKLIST.md dekho (detailed English version)
3. CALL_DETECTION_SETUP.md dekho (complete documentation)

**All the best! 🚀**
