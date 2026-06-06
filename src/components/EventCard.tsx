/**
 * SafeDrive — Event Card Component
 *
 * Displays a detected driving event with Expo icon, description,
 * severity indicator, and penalty amount. No emojis.
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { DrivingEvent, EVENT_LABELS, EVENT_PENALTIES, EVENT_COLORS } from '@/types/driving';
import { EventIcon } from '@/constants/icons';
import { Colors, Fonts, Typography, Spacing, BorderRadius } from '@/constants/theme';
import { formatTime } from '@/utils/format';

interface EventCardProps {
  event: DrivingEvent;
  compact?: boolean;
}

export function EventCard({ event, compact = false }: EventCardProps) {
  const color = EVENT_COLORS[event.type];
  const penalty = EVENT_PENALTIES[event.type];

  if (compact) {
    return (
      <View style={[styles.compactContainer, { borderLeftColor: color }]}>
        <EventIcon type={event.type} size={16} color={color} />
        <View style={styles.compactContent}>
          <Text style={[styles.compactLabel, { fontFamily: Fonts.medium }]}>
            {EVENT_LABELS[event.type]}
          </Text>
          <Text style={[styles.compactTime, { fontFamily: Fonts.regular }]}>
            {formatTime(event.timestamp)}
          </Text>
        </View>
        <Text style={[styles.compactPenalty, { color, fontFamily: Fonts.bold }]}>
          {penalty}
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={[styles.iconContainer, { backgroundColor: color + '15' }]}>
        <EventIcon type={event.type} size={22} color={color} />
      </View>

      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={[styles.label, { fontFamily: Fonts.semiBold }]}>
            {EVENT_LABELS[event.type]}
          </Text>
          <View style={[styles.severityBadge, { backgroundColor: getSeverityColor(event.severity) + '20' }]}>
            <Text style={[styles.severityText, { color: getSeverityColor(event.severity), fontFamily: Fonts.bold }]}>
              {event.severity.toUpperCase()}
            </Text>
          </View>
        </View>
        <Text style={[styles.description, { fontFamily: Fonts.regular }]}>
          {event.description}
        </Text>
        <View style={styles.footer}>
          <Text style={[styles.time, { fontFamily: Fonts.regular }]}>
            {formatTime(event.timestamp)}
          </Text>
          <Text style={[styles.penalty, { color, fontFamily: Fonts.bold }]}>
            {penalty} pts
          </Text>
        </View>
      </View>
    </View>
  );
}

function getSeverityColor(severity: string): string {
  switch (severity) {
    case 'high': return Colors.danger;
    case 'medium': return Colors.warning;
    default: return Colors.info;
  }
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.base,
    marginBottom: Spacing.sm,
    gap: Spacing.md,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    gap: Spacing.xs,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  label: {
    fontSize: Typography.size.md,
    color: Colors.text,
  },
  severityBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.sm,
  },
  severityText: {
    fontSize: Typography.size.xs,
    letterSpacing: 0.5,
  },
  description: {
    fontSize: Typography.size.sm,
    color: Colors.textSecondary,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  time: {
    fontSize: Typography.size.xs,
    color: Colors.textMuted,
  },
  penalty: {
    fontSize: Typography.size.sm,
  },
  compactContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.xs,
    borderLeftWidth: 3,
    gap: Spacing.sm,
  },
  compactContent: {
    flex: 1,
  },
  compactLabel: {
    fontSize: Typography.size.sm,
    color: Colors.text,
  },
  compactTime: {
    fontSize: Typography.size.xs,
    color: Colors.textMuted,
  },
  compactPenalty: {
    fontSize: Typography.size.sm,
  },
});
