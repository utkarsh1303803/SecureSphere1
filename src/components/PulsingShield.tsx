import React, { useEffect } from 'react';
import { View, Text } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
} from 'react-native-reanimated';

interface PulsingShieldProps {
  isActive: boolean;
}

export default function PulsingShield({ isActive }: PulsingShieldProps) {
  const scale = useSharedValue(1);

  useEffect(() => {
    if (isActive) {
      scale.value = withRepeat(
        withSequence(
          withTiming(1.1, { duration: 1000 }),
          withTiming(1.0, { duration: 1000 })
        ),
        -1, // infinite
        true // reverse
      );
    } else {
      scale.value = withTiming(1, { duration: 300 });
    }
  }, [isActive]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  const shieldColor = isActive ? 'bg-safeGreen/30' : 'bg-accentPurple/30';
  const innerColor = isActive ? 'bg-safeGreen' : 'bg-accentPurple';
  const icon = isActive ? '🛡️' : '⚠️';

  return (
    <View className="items-center justify-center my-6">
      <Animated.View
        className={`w-40 h-40 rounded-full items-center justify-center ${shieldColor}`}
        style={animatedStyle}
      >
        <View className={`w-32 h-32 rounded-full items-center justify-center ${innerColor} shadow-lg shadow-black/50`}>
          <Text className="text-6xl">{icon}</Text>
        </View>
      </Animated.View>
    </View>
  );
}
