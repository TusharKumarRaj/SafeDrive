/**
 * SafeDrive — Event Timeline Component
 *
 * Vertical timeline displaying detected events in chronological order
 * with connecting lines and Expo vector icons.
 */

import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  DrivingEvent,
  EVENT_LABELS,
  EVENT_PENALTIES,
  EVENT_COLORS,
} from '@/types/driving';
import { EventIcon } from '@/constants/icons';
import { Colors, Fonts, Typography, Spacing, BorderRadius } from '@/constants/theme';
import { formatTime } from '@/utils/format';

interface EventTimelineProps {
  events: DrivingEvent[];
  maxHeight?: number;
}

export function EventTimeline({ events, maxHeight = 400 }: EventTimelineProps) {
  if (events.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Ionicons name="sparkles-outline" size={36} color={Colors.primary} />
        <Text style={[styles.emptyTitle, { fontFamily: Fonts.semiBold }]}>
          No Events Yet
        </Text>
        <Text style={[styles.emptySubtitle, { fontFamily: Fonts.regular }]}>
          Drive safely and your timeline will stay clean!
        </Text>
      </View>
    );
  }

  const sortedEvents = [...events].reverse();

  return (
    <ScrollView
      style={[styles.container, { maxHeight }]}
      showsVerticalScrollIndicator={false}
      nestedScrollEnabled
    >
      {sortedEvents.map((event, index) => {
        const color = EVENT_COLORS[event.type];
        const isLast = index === sortedEvents.length - 1;

        return (
          <View key={event.id} style={styles.timelineItem}>
            {/* Timeline connector */}
            <View style={styles.connector}>
              <View style={[styles.dot, { backgroundColor: color }]}>
                <EventIcon type={event.type} size={10} color="#fff" />
              </View>
              {!isLast && (
                <View style={[styles.line, { backgroundColor: color + '30' }]} />
              )}
            </View>

            {/* Event content */}
            <View style={[styles.eventCard, { borderLeftColor: color }]}>
              <View style={styles.eventHeader}>
                <Text style={[styles.eventLabel, { fontFamily: Fonts.semiBold }]}>
                  {EVENT_LABELS[event.type]}
                </Text>
                <Text style={[styles.eventPenalty, { color, fontFamily: Fonts.bold }]}>
                  {EVENT_PENALTIES[event.type]}
                </Text>
              </View>
              <Text style={[styles.eventDescription, { fontFamily: Fonts.regular }]}>
                {event.description}
              </Text>
              <View style={styles.eventFooter}>
                <Text style={[styles.eventTime, { fontFamily: Fonts.regular }]}>
                  {formatTime(event.timestamp)}
                </Text>
                <View style={[styles.severityDot, { backgroundColor: getSeverityColor(event.severity) }]} />
                <Text style={[styles.eventSeverity, { fontFamily: Fonts.medium }]}>
                  {event.severity}
                </Text>
              </View>
            </View>
          </View>
        );
      })}
    </ScrollView>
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
  container: {},
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: Spacing['3xl'],
    gap: Spacing.sm,
  },
  emptyTitle: {
    fontSize: Typography.size.lg,
    color: Colors.text,
  },
  emptySubtitle: {
    fontSize: Typography.size.sm,
    color: Colors.textMuted,
    textAlign: 'center',
  },
  timelineItem: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.xs,
  },
  connector: {
    alignItems: 'center',
    width: 24,
  },
  dot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    marginTop: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  line: {
    width: 2,
    flex: 1,
    marginTop: 4,
  },
  eventCard: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    borderLeftWidth: 3,
    marginBottom: Spacing.sm,
    gap: Spacing.xs,
  },
  eventHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  eventLabel: {
    flex: 1,
    fontSize: Typography.size.sm,
    color: Colors.text,
  },
  eventPenalty: {
    fontSize: Typography.size.sm,
  },
  eventDescription: {
    fontSize: Typography.size.xs,
    color: Colors.textSecondary,
    lineHeight: 16,
  },
  eventFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  eventTime: {
    fontSize: Typography.size.xs,
    color: Colors.textMuted,
  },
  severityDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginLeft: Spacing.xs,
  },
  eventSeverity: {
    fontSize: Typography.size.xs,
    color: Colors.textMuted,
    textTransform: 'capitalize',
  },
});
