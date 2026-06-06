/**
 * SafeDrive — History Screen
 *
 * Displays a list of past driving sessions with scores,
 * durations, and event counts. Features an empty state image.
 */

import {
  ChevronRightIcon,
  TimerIcon,
  TrashIcon,
  TrendDownIcon,
  TrendUpIcon,
  WarningIcon
} from '@/constants/icons';
import { BorderRadius, Colors, Fonts, Shadows, Spacing, Typography } from '@/constants/theme';
import { useDrive } from '@/context/DriveContext';
import { getSafetyRating, getScoreColor } from '@/types/driving';
import { formatDate, formatDuration, formatTime } from '@/utils/format';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function HistoryScreen() {
  const insets = useSafeAreaInsets();
  const { driveHistory, clearHistory } = useDrive();

  const handleClearHistory = () => {
    Alert.alert(
      'Clear History',
      'Are you sure you want to delete all drive history? This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear All',
          style: 'destructive',
          onPress: clearHistory,
        },
      ],
    );
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={{ 
        paddingTop: driveHistory.length === 0 ? insets.top : insets.top + Spacing.base,
        paddingBottom: Spacing['4xl'] 
      }}
      showsVerticalScrollIndicator={false}
    >
      {driveHistory.length === 0 && (
        <View style={styles.heroContainer}>
          <Image
            source={require('../../../assets/images/empty_history.png')}
            style={styles.heroImage}
            resizeMode="cover"
          />
          <LinearGradient
            colors={['transparent', Colors.background]}
            style={styles.heroGradient}
          />
        </View>
      )}

      <View style={styles.scrollContent}>
        <View style={styles.header}>
          <View>
            <Text style={[styles.title, { fontFamily: Fonts.bold }]}>Drive History</Text>
            <Text style={[styles.subtitle, { fontFamily: Fonts.regular }]}>
              {driveHistory.length} drive{driveHistory.length !== 1 ? 's' : ''} recorded
            </Text>
          </View>
          {driveHistory.length > 0 && (
            <TouchableOpacity onPress={handleClearHistory} style={styles.clearButton}>
              <TrashIcon size={16} color={Colors.danger} />
              <Text style={[styles.clearButtonText, { fontFamily: Fonts.semiBold }]}>Clear All</Text>
            </TouchableOpacity>
          )}
        </View>

        {driveHistory.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={[styles.emptyTitle, { fontFamily: Fonts.bold }]}>No Drive History</Text>
            <Text style={[styles.emptySubtitle, { fontFamily: Fonts.regular }]}>
              Complete your first drive to see it appear here.
            </Text>
          </View>
        ) : (
        <View style={styles.driveList}>
          {driveHistory.map((drive) => {
            const scoreColor = getScoreColor(drive.score);
            const rating = getSafetyRating(drive.score);

            return (
              <TouchableOpacity
                key={drive.id}
                style={[styles.driveCard, Shadows.sm]}
                activeOpacity={0.7}
              >
                <View style={[styles.scoreCircle, { borderColor: scoreColor }]}>
                  <Text style={[styles.scoreValue, { color: scoreColor, fontFamily: Fonts.bold }]}>
                    {drive.score}
                  </Text>
                </View>

                <View style={styles.driveInfo}>
                  <View style={styles.driveInfoHeader}>
                    <Text style={[styles.driveDate, { fontFamily: Fonts.semiBold }]}>
                      {formatDate(drive.startTime)}
                    </Text>
                    <View
                      style={[
                        styles.ratingBadge,
                        { backgroundColor: scoreColor + '18' },
                      ]}
                    >
                      <Text style={[styles.ratingText, { color: scoreColor, fontFamily: Fonts.bold }]}>
                        {rating}
                      </Text>
                    </View>
                  </View>
                  <Text style={[styles.driveTime, { fontFamily: Fonts.regular }]}>
                    {formatTime(drive.startTime)}
                    {drive.endTime ? ` – ${formatTime(drive.endTime)}` : ''}
                  </Text>
                  <View style={styles.driveMetrics}>
                    <View style={styles.metric}>
                      <TimerIcon size={14} color={Colors.textSecondary} />
                      <Text style={[styles.metricValue, { fontFamily: Fonts.medium }]}>
                        {formatDuration(drive.duration)}
                      </Text>
                    </View>
                    <View style={styles.metric}>
                      <WarningIcon size={14} color={drive.events.length > 0 ? Colors.warning : Colors.success} />
                      <Text
                        style={[
                          styles.metricValue,
                          {
                            color: drive.events.length > 0 ? Colors.warning : Colors.success,
                            fontFamily: Fonts.medium
                          },
                        ]}
                      >
                        {drive.events.length} event{drive.events.length !== 1 ? 's' : ''}
                      </Text>
                    </View>
                  </View>
                </View>

                <ChevronRightIcon size={24} color={Colors.textMuted} />
              </TouchableOpacity>
            );
          })}
        </View>
      )}

      {driveHistory.length >= 2 && (
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { fontFamily: Fonts.semiBold }]}>Drive Comparison</Text>
          <View style={[styles.comparisonCard, Shadows.sm]}>
            <View style={styles.comparisonRow}>
              <Text style={[styles.comparisonLabel, { fontFamily: Fonts.medium }]}>Best Score</Text>
              <Text
                style={[
                  styles.comparisonValue,
                  {
                    color: getScoreColor(Math.max(...driveHistory.map((d) => d.score))),
                    fontFamily: Fonts.bold
                  },
                ]}
              >
                {Math.max(...driveHistory.map((d) => d.score))}
              </Text>
            </View>
            <View style={styles.comparisonDivider} />
            <View style={styles.comparisonRow}>
              <Text style={[styles.comparisonLabel, { fontFamily: Fonts.medium }]}>Worst Score</Text>
              <Text
                style={[
                  styles.comparisonValue,
                  {
                    color: getScoreColor(Math.min(...driveHistory.map((d) => d.score))),
                    fontFamily: Fonts.bold
                  },
                ]}
              >
                {Math.min(...driveHistory.map((d) => d.score))}
              </Text>
            </View>
            <View style={styles.comparisonDivider} />
            <View style={styles.comparisonRow}>
              <Text style={[styles.comparisonLabel, { fontFamily: Fonts.medium }]}>Average</Text>
              <Text
                style={[
                  styles.comparisonValue,
                  {
                    color: getScoreColor(
                      Math.round(driveHistory.reduce((s, d) => s + d.score, 0) / driveHistory.length)
                    ),
                    fontFamily: Fonts.bold
                  },
                ]}
              >
                {Math.round(driveHistory.reduce((s, d) => s + d.score, 0) / driveHistory.length)}
              </Text>
            </View>
            <View style={styles.comparisonDivider} />
            <View style={styles.comparisonRow}>
              <Text style={[styles.comparisonLabel, { fontFamily: Fonts.medium }]}>Trend</Text>
              <View style={styles.trendContainer}>
                {driveHistory.length >= 2 ? (
                  driveHistory[0].score >= driveHistory[1].score ? (
                    <>
                      <TrendUpIcon size={18} color={Colors.success} />
                      <Text style={[styles.trendValue, { color: Colors.success, fontFamily: Fonts.semiBold }]}>
                        Improving
                      </Text>
                    </>
                  ) : (
                    <>
                      <TrendDownIcon size={18} color={Colors.danger} />
                      <Text style={[styles.trendValue, { color: Colors.danger, fontFamily: Fonts.semiBold }]}>
                        Declining
                      </Text>
                    </>
                  )
                ) : (
                  <Text style={[styles.comparisonValue, { fontFamily: Fonts.regular }]}>—</Text>
                )}
              </View>
            </View>
          </View>
        </View>
      )}

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.xl,
  },
  title: {
    fontSize: Typography.size['2xl'],
    color: Colors.text,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: Typography.size.sm,
    color: Colors.textMuted,
    marginTop: 2,
  },
  clearButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.dangerLight,
  },
  clearButtonText: {
    fontSize: Typography.size.sm,
    color: Colors.danger,
  },
  driveList: {
    gap: Spacing.md,
  },
  driveCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.xl,
    padding: Spacing.base,
    gap: Spacing.md,
  },
  scoreCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.surface,
  },
  scoreValue: {
    fontSize: Typography.size.lg,
  },
  driveInfo: {
    flex: 1,
    gap: 4,
  },
  driveInfoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  driveDate: {
    fontSize: Typography.size.md,
    color: Colors.text,
  },
  ratingBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.sm,
  },
  ratingText: {
    fontSize: Typography.size.xs,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  driveTime: {
    fontSize: Typography.size.sm,
    color: Colors.textMuted,
  },
  driveMetrics: {
    flexDirection: 'row',
    gap: Spacing.lg,
    marginTop: 2,
  },
  metric: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  metricValue: {
    fontSize: Typography.size.sm,
    color: Colors.textSecondary,
  },
  emptyState: {
    alignItems: 'center',
    paddingTop: Spacing.xl,
    gap: Spacing.sm,
  },
  heroContainer: {
    width: '100%',
    height: 300,
    position: 'relative',
    marginBottom: Spacing.xl,
  },
  heroImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  heroGradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 100,
  },
  emptyTitle: {
    fontSize: Typography.size.xl,
    color: Colors.text,
  },
  emptySubtitle: {
    fontSize: Typography.size.md,
    color: Colors.textMuted,
    textAlign: 'center',
    lineHeight: 22,
  },
  section: {
    marginTop: Spacing.xl,
  },
  sectionTitle: {
    fontSize: Typography.size.lg,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  comparisonCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  comparisonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  comparisonLabel: {
    fontSize: Typography.size.md,
    color: Colors.textSecondary,
  },
  comparisonValue: {
    fontSize: Typography.size.lg,
    color: Colors.text,
  },
  comparisonDivider: {
    height: 1,
    backgroundColor: Colors.divider,
  },
  trendContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  trendValue: {
    fontSize: Typography.size.md,
  },
});
