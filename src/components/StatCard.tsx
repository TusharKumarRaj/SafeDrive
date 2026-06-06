/**
 * SafeDrive — Stat Card Component
 *
 * A reusable card showing label + value with an icon component slot.
 * Uses Poppins typography and themed styling.
 */

import React, { ReactNode } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Fonts, Typography, Spacing, BorderRadius } from '@/constants/theme';

interface StatCardProps {
  label: string;
  value: string | number;
  icon?: ReactNode;
  accentColor?: string;
  subtitle?: string;
  compact?: boolean;
}

export function StatCard({
  label,
  value,
  icon,
  accentColor = Colors.primary,
  subtitle,
  compact = false,
}: StatCardProps) {
  if (compact) {
    return (
      <View style={styles.compactContainer}>
        <View style={[styles.compactAccent, { backgroundColor: accentColor }]} />
        <View style={styles.compactContent}>
          <Text style={[styles.compactLabel, { fontFamily: Fonts.medium }]}>{label}</Text>
          <Text style={[styles.compactValue, { color: accentColor, fontFamily: Fonts.bold }]}>
            {value}
          </Text>
        </View>
        {icon && <View>{icon}</View>}
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {icon && (
        <View style={[styles.iconContainer, { backgroundColor: accentColor + '15' }]}>
          {icon}
        </View>
      )}
      <Text style={[styles.label, { fontFamily: Fonts.medium }]}>{label}</Text>
      <Text style={[styles.value, { color: accentColor, fontFamily: Fonts.bold }]}>{value}</Text>
      {subtitle && (
        <Text style={[styles.subtitle, { fontFamily: Fonts.regular }]}>{subtitle}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.base,
    alignItems: 'center',
    gap: Spacing.xs,
    flex: 1,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xs,
  },
  label: {
    fontSize: Typography.size.xs,
    color: Colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  value: {
    fontSize: Typography.size.xl,
  },
  subtitle: {
    fontSize: Typography.size.xs,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  compactContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.base,
    gap: Spacing.md,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  compactAccent: {
    width: 4,
    height: 32,
    borderRadius: 2,
  },
  compactContent: {
    flex: 1,
  },
  compactLabel: {
    fontSize: Typography.size.xs,
    color: Colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  compactValue: {
    fontSize: Typography.size.lg,
  },
});
