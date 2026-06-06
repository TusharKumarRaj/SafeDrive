/**
 * SafeDrive — Score Ring Component
 *
 * Animated circular progress showing the driving score.
 * Clean ring with colour-coded fill and rating badge.
 */

import { Colors, Fonts, Spacing, Typography } from '@/constants/theme';
import { getSafetyRating, getScoreColor } from '@/types/driving';
import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';

interface ScoreRingProps {
  score: number;
  size?: number;
  strokeWidth?: number;
  animated?: boolean;
  showRating?: boolean;
}

export function ScoreRing({
  score,
  size = 200,
  strokeWidth = 12,
  animated = true,
  showRating = true,
}: ScoreRingProps) {
  const animatedValue = useRef(new Animated.Value(0)).current;
  const color = getScoreColor(score);
  const rating = getSafetyRating(score);

  useEffect(() => {
    if (animated) {
      Animated.spring(animatedValue, {
        toValue: score,
        useNativeDriver: false,
        friction: 8,
        tension: 40,
      }).start();
    } else {
      animatedValue.setValue(score);
    }
  }, [score, animated]);

  const innerSize = size - strokeWidth * 2;
  const progress = score / 100;
  const borderRadius = size / 2;
  const isSmall = size < 150;

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      {/* Background ring */}
      <View
        style={[
          styles.ring,
          {
            width: size,
            height: size,
            borderRadius,
            borderWidth: strokeWidth,
            borderColor: Colors.divider,
          },
        ]}
      />

      {/* Faint full-color ring */}
      <View style={[styles.ring, {
        width: size,
        height: size,
        borderRadius,
        borderWidth: strokeWidth,
        borderColor: color,
        opacity: 0.15,
      }]} />

      {/* Progress ring (quadrant-based) */}
      <View style={[styles.ring, {
        width: size,
        height: size,
        borderRadius,
        borderWidth: strokeWidth + 1,
        borderColor: color,
        borderTopColor: progress >= 0.25 ? color : 'transparent',
        borderRightColor: progress >= 0.5 ? color : 'transparent',
        borderBottomColor: progress >= 0.75 ? color : 'transparent',
        borderLeftColor: progress >= 1.0 ? color : progress > 0 ? color : 'transparent',
        transform: [{ rotate: '-90deg' }],
      }]} />

      {/* Inner circle */}
      <View
        style={[
          styles.innerCircle,
          {
            width: innerSize,
            height: innerSize,
            borderRadius: innerSize / 2,
          },
        ]}
      >
        <Text
          style={{ textAlign: 'center', paddingHorizontal: isSmall ? 16 : 24 }}
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          <Text style={[styles.scoreText, { color, fontFamily: Fonts.bold, fontSize: isSmall ? Typography.size.xl : Typography.size['4xl'] }]}>
            {Math.round(score)}
          </Text>
          <Text style={[styles.outOfText, { fontFamily: Fonts.medium, fontSize: isSmall ? Typography.size.xs : Typography.size.lg }]}>
            <Text style={{ fontSize: isSmall ? Typography.size.xs : Typography.size.md }}> / </Text>
            100
          </Text>
        </Text>
        {showRating && (
          <View style={[styles.ratingBadge, { backgroundColor: color + '18', paddingHorizontal: isSmall ? 8 : 12, marginTop: isSmall ? 4 : 8 }]}>
            <Text style={[styles.ratingText, { color, fontFamily: Fonts.semiBold, letterSpacing: isSmall ? 0.5 : 1, fontSize: isSmall ? 9 : Typography.size.xs }]}>
              {rating}
            </Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  ring: {
    position: 'absolute',
  },
  innerCircle: {
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 4,
  },
  scoreText: {
    letterSpacing: -1,
  },
  outOfText: {
    color: Colors.textMuted,
  },
  ratingBadge: {
    paddingVertical: 3,
    borderRadius: 20,
  },
  ratingText: {
    textTransform: 'uppercase',
  },
});
