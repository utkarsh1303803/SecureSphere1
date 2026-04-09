import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';

export default function OverlayScreen() {
  const navigation = useNavigation();

  return (
    <LinearGradient
      colors={['#8B0000', '#FF3B30']}
      className="flex-1 justify-center items-center px-6"
    >
      <Text className="text-white text-5xl font-black text-center mb-8 shadow-xl shadow-black">
        🚨 धोखाधड़ी कॉल!
      </Text>

      <View className="bg-white/20 px-6 py-3 rounded-xl mb-8 border border-white/30">
        <Text className="text-white text-xl font-bold">जोखिम: अति उच्च (95%)</Text>
      </View>

      <View className="items-center mb-10 w-full bg-black/20 p-6 rounded-2xl border border-white/10">
        <Text className="text-white/80 text-lg mb-2">Target Number</Text>
        <Text className="text-white text-3xl font-extrabold tracking-widest mb-4">📞 +91-9876543210</Text>
        <Text className="text-white text-center text-lg font-medium leading-relaxed">
          Gemini ML Analyzer: "Suspicious pattern detected requesting banking details immediately."
        </Text>
      </View>

      <TouchableOpacity
        onPress={() => navigation.goBack()}
        className="w-full bg-white py-5 rounded-full items-center mb-6 shadow-2xl shadow-black"
      >
        <Text className="text-scamRedDark text-2xl font-black">📵 काट दो! (Cut it!)</Text>
      </TouchableOpacity>

      <TouchableOpacity
        className="w-full border-2 border-white py-4 rounded-full items-center mb-10 bg-black/20"
      >
        <Text className="text-white text-xl font-bold">🔊 स्पीकर ऑन (Speaker On)</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text className="text-white/80 text-lg font-bold underline">
          अनदेखा करें (Ignore)
        </Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}
