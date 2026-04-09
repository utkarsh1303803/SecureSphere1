import React from 'react';
import { View, Text } from 'react-native';

interface PermissionRowProps {
  icon: string;
  title: string;
  isGranted: boolean;
}

export default function PermissionRow({ icon, title, isGranted }: PermissionRowProps) {
  return (
    <View className="flex-row items-center justify-between py-3 border-b border-white/10">
      <View className="flex-row items-center">
        <Text className="text-2xl mr-3">{icon}</Text>
        <Text className="text-white text-base font-medium">{title}</Text>
      </View>
      <Text className="text-lg">{isGranted ? '✅' : '❌'}</Text>
    </View>
  );
}
