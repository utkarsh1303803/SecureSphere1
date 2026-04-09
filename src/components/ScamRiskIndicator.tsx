import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface ScamRiskIndicatorProps {
  score: number;
  level: 'LOW' | 'MEDIUM' | 'HIGH';
  color: string;
  showLabel?: boolean;
  size?: 'small' | 'medium' | 'large';
}

export const ScamRiskIndicator: React.FC<ScamRiskIndicatorProps> = ({
  score,
  level,
  color,
  showLabel = true,
  size = 'medium',
}) => {
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(progressAnim, {
      toValue: score,
      useNativeDriver: false,
      tension: 40,
      friction: 8,
    }).start();
  }, [score]);

  const getRiskConfig = () => {
    switch (level) {
      case 'LOW':
        return { label: 'LOW RISK', bg: '#e8f5e9', textColor: '#2e7d32' };
      case 'MEDIUM':
        return { label: 'MEDIUM RISK', bg: '#fff3e0', textColor: '#f57f17' };
      case 'HIGH':
        return { label: 'HIGH RISK', bg: '#ffebee', textColor: '#e53935' };
    }
  };

  const config = getRiskConfig();
  const sizeConfig = getSizeConfig(size);

  return (
    <View style={styles.container}>
      {showLabel && (
        <View style={styles.header}>
          <Text style={[styles.title, { fontSize: sizeConfig.titleSize }]}>Risk Level</Text>
          <View style={[styles.badge, { backgroundColor: config.bg }]}>
            <Text style={[styles.badgeText, { color: config.textColor, fontSize: sizeConfig.badgeSize }]}>
              {config.label}
            </Text>
          </View>
        </View>
      )}

      <View style={styles.scoreContainer}>
        <Text style={[styles.scoreText, { fontSize: sizeConfig.scoreSize }]}>
          {Math.round(score)}
          <Text style={[styles.percentSign, { fontSize: sizeConfig.percentSize }]}>%</Text>
        </Text>
      </View>

      <View style={[styles.progressContainer, { height: sizeConfig.barHeight }]}>
        <View style={[styles.progressBarBase, { height: sizeConfig.barHeight }]}>
          <LinearGradient
            colors={['#2e7d32', '#f59e0b', '#e53935']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.progressGradient}
          />
          <Animated.View
            style={[
              styles.indicator,
              {
                left: progressAnim.interpolate({
                  inputRange: [0, 100],
                  outputRange: ['0%', '100%'],
                }),
                width: sizeConfig.indicatorSize,
                height: sizeConfig.indicatorSize,
                borderRadius: sizeConfig.indicatorSize / 2,
              },
            ]}
          />
        </View>
        <View style={styles.progressLabels}>
          <Text style={[styles.labelText, { fontSize: sizeConfig.labelSize }]}>SAFE</Text>
          <Text style={[styles.labelText, { fontSize: sizeConfig.labelSize }]}>SCAM</Text>
        </View>
      </View>
    </View>
  );
};

const getSizeConfig = (size: 'small' | 'medium' | 'large') => {
  switch (size) {
    case 'small':
      return {
        titleSize: 12,
        badgeSize: 9,
        scoreSize: 24,
        percentSize: 12,
        barHeight: 6,
        indicatorSize: 14,
        labelSize: 9,
      };
    case 'large':
      return {
        titleSize: 18,
        badgeSize: 13,
        scoreSize: 56,
        percentSize: 24,
        barHeight: 12,
        indicatorSize: 24,
        labelSize: 13,
      };
    default: // medium
      return {
        titleSize: 15,
        badgeSize: 11,
        scoreSize: 42,
        percentSize: 18,
        barHeight: 10,
        indicatorSize: 20,
        labelSize: 11,
      };
  }
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    fontWeight: '800',
    color: '#1a1a5e',
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  scoreContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  scoreText: {
    fontWeight: '900',
    color: '#1a1a5e',
  },
  percentSign: {
    color: '#999',
    fontWeight: '600',
  },
  progressContainer: {
    width: '100%',
  },
  progressBarBase: {
    backgroundColor: '#eee',
    borderRadius: 5,
    overflow: 'visible',
    position: 'relative',
  },
  progressGradient: {
    height: '100%',
    width: '100%',
    borderRadius: 5,
  },
  indicator: {
    position: 'absolute',
    top: '50%',
    marginTop: -10,
    backgroundColor: '#fff',
    borderWidth: 3,
    borderColor: '#1a1a5e',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  progressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  labelText: {
    fontWeight: '800',
    color: '#999',
    letterSpacing: 1,
  },
});
