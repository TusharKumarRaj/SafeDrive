/**
 * SafeDrive — Dashboard Screen (Home Tab)
 *
 * The main landing screen showing:
 * - Hero banner image
 * - Quick start drive CTA
 * - Last drive summary
 * - Overall statistics
 * - Safety tips with custom icons
 */

import { ScoreRing } from '@/components/ScoreRing';
import { StatCard } from '@/components/StatCard';
import {
  BrakeIcon,
  CarIcon,
  ChartIcon,
  PhoneDownIcon,
  ShieldIcon,
  StarIcon,
  TimerIcon,
  TurnIcon,
  WarningIcon
} from '@/constants/icons';
import { BorderRadius, Colors, Fonts, Shadows, Spacing, Typography } from '@/constants/theme';
import { useDrive } from '@/context/DriveContext';
import { getScoreColor } from '@/types/driving';
import { formatDuration, formatRelativeTime } from '@/utils/format';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function DashboardScreen() {
  const insets = useSafeAreaInsets();
  const { driveHistory, isActive } = useDrive();
  const lastDrive = driveHistory[0];

  const totalDrives = driveHistory.length;
  const averageScore = totalDrives > 0
    ? Math.round(driveHistory.reduce((sum, d) => sum + d.score, 0) / totalDrives)
    : 0;
  const totalEvents = driveHistory.reduce((sum, d) => sum + d.events.length, 0);
  const totalDuration = driveHistory.reduce((sum, d) => sum + d.duration, 0);

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[
        styles.scrollContent,
        { paddingTop: insets.top },
      ]}
      showsVerticalScrollIndicator={false}
    >
      {/* ─── Hero Banner ──────────────────────────────────────────────── */}
      <View style={styles.heroContainer}>
        <Image
          source={require('../../../assets/images/hero_banner.png')}
          style={styles.heroImage}
          resizeMode="cover"
        />
        <LinearGradient
          colors={['transparent', Colors.background]}
          style={styles.heroGradient}
        />
        <View style={styles.heroContent}>
          <View>
            <Text style={[styles.greeting, { fontFamily: Fonts.medium }]}>Welcome to</Text>
            <Text style={[styles.appTitle, { fontFamily: Fonts.bold }]}>SafeDrive</Text>
          </View>
        </View>
      </View>

      {/* ─── Start Drive CTA ──────────────────────────────────────── */}
      <View style={styles.ctaWrapper}>
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => router.push('/(tabs)/drive')}
        >
          <View
            style={[styles.ctaCard, Shadows.md]}
          >
            <View style={styles.ctaContent}>
              <View style={styles.ctaTextSection}>
                <Text style={[styles.ctaTitle, { fontFamily: Fonts.bold }]}>
                  {isActive ? 'Drive in Progress' : 'Start a Drive'}
                </Text>
                <Text style={[styles.ctaSubtitle, { fontFamily: Fonts.regular }]}>
                  {isActive
                    ? 'Tap to view your active session'
                    : 'Begin monitoring your driving behavior'}
                </Text>
              </View>
              {isActive ? (
                <View style={styles.ctaIconWrapper}>
                  <ChartIcon size={28} color={Colors.primary} />
                </View>
              ) : (
                <View style={styles.ctaHamsterWrapper}>
                  <View style={styles.hamsterBgCircle} />
                  <Image
                    source={require('../../../assets/images/hamster.png')}
                    style={styles.ctaHamsterImage}
                    resizeMode="contain"
                  />
                </View>
              )}
            </View>
            <View style={styles.ctaDecorCircle1} />
            <View style={styles.ctaDecorCircle2} />
          </View>
        </TouchableOpacity>
      </View>

      {/* ─── Last Drive Summary ────────────────────────────────────── */}
      {lastDrive && (
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { fontFamily: Fonts.semiBold }]}>Last Drive</Text>
            <Text style={[styles.sectionSubtitle, { fontFamily: Fonts.medium }]}>
              {formatRelativeTime(lastDrive.startTime)}
            </Text>
          </View>

          <View style={[styles.lastDriveCard, Shadows.sm]}>
            <ScoreRing score={lastDrive.score} size={120} showRating />

            <View style={styles.lastDriveStats}>
              <View style={styles.lastDriveStat}>
                <Text style={[styles.lastDriveStatLabel, { fontFamily: Fonts.medium }]}>Duration</Text>
                <Text style={[styles.lastDriveStatValue, { fontFamily: Fonts.bold }]}>
                  {formatDuration(lastDrive.duration)}
                </Text>
              </View>
              <View style={styles.lastDriveDivider} />
              <View style={styles.lastDriveStat}>
                <Text style={[styles.lastDriveStatLabel, { fontFamily: Fonts.medium }]}>Events</Text>
                <Text style={[
                  styles.lastDriveStatValue,
                  { color: lastDrive.events.length > 0 ? Colors.warning : Colors.success, fontFamily: Fonts.bold },
                ]}>
                  {lastDrive.events.length}
                </Text>
              </View>
              <View style={styles.lastDriveDivider} />
              <View style={styles.lastDriveStat}>
                <Text style={[styles.lastDriveStatLabel, { fontFamily: Fonts.medium }]}>Score</Text>
                <Text style={[
                  styles.lastDriveStatValue,
                  { color: getScoreColor(lastDrive.score), fontFamily: Fonts.bold },
                ]}>
                  {lastDrive.score}
                </Text>
              </View>
            </View>
          </View>
        </View>
      )}

      {/* ─── Overall Stats ─────────────────────────────────────────── */}
      {totalDrives > 0 && (
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { fontFamily: Fonts.semiBold }]}>Overall Statistics</Text>

          <View style={styles.statsGrid}>
            <StatCard
              label="Total Drives"
              value={totalDrives}
              icon={<CarIcon size={20} color={Colors.primary} />}
              accentColor={Colors.primary}
            />
            <StatCard
              label="Avg Score"
              value={averageScore}
              icon={<StarIcon size={20} color={getScoreColor(averageScore)} />}
              accentColor={getScoreColor(averageScore)}
            />
          </View>

          <View style={styles.statsGrid}>
            <StatCard
              label="Total Events"
              value={totalEvents}
              icon={<WarningIcon size={20} color={Colors.warning} />}
              accentColor={Colors.warning}
            />
            <StatCard
              label="Drive Time"
              value={formatDuration(totalDuration)}
              icon={<TimerIcon size={20} color={Colors.info} />}
              accentColor={Colors.info}
            />
          </View>
        </View>
      )}

      {/* ─── Safety Tips ──────────────────────────────────────────── */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { fontFamily: Fonts.semiBold }]}>Safety Tips</Text>
        <View style={styles.tipsContainer}>
          {SAFETY_TIPS.map((tip, index) => (
            <View key={index} style={[styles.tipCard, Shadows.sm]}>
              <View style={[styles.tipIconContainer, { backgroundColor: Colors.primaryMuted }]}>
                {tip.icon}
              </View>
              <View style={styles.tipContent}>
                <Text style={[styles.tipTitle, { fontFamily: Fonts.semiBold }]}>{tip.title}</Text>
                <Text style={[styles.tipDescription, { fontFamily: Fonts.regular }]}>{tip.description}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* ─── Empty State ──────────────────────────────────────────── */}
      {totalDrives === 0 && (
        <View style={styles.emptyState}>
          <CarIcon size={48} color={Colors.textMuted} />
          <Text style={[styles.emptyTitle, { fontFamily: Fonts.semiBold }]}>No Drives Yet</Text>
          <Text style={[styles.emptySubtitle, { fontFamily: Fonts.regular }]}>
            Start your first drive to see your safety score and driving insights.
          </Text>
        </View>
      )}

      <View style={{ height: Spacing['4xl'] }} />
    </ScrollView>
  );
}

const SAFETY_TIPS = [
  {
    icon: <PhoneDownIcon size={24} color={Colors.primary} />,
    title: 'Phone Down',
    description: 'Keep your phone secured in a mount to avoid handling penalties.',
  },
  {
    icon: <BrakeIcon size={24} color={Colors.primary} />,
    title: 'Smooth Braking',
    description: 'Anticipate stops early and brake gradually for better scores.',
  },
  {
    icon: <TurnIcon size={24} color={Colors.primary} />,
    title: 'Gentle Turns',
    description: 'Reduce speed before turns to avoid sharp turn detection.',
  },
];

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    paddingBottom: Spacing.xl,
  },
  heroContainer: {
    height: 200,
    width: '100%',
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
  heroContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    position: 'absolute',
    bottom: Spacing.md,
    left: Spacing.lg,
    right: Spacing.lg,
  },
  greeting: {
    fontSize: Typography.size.md,
    color: Colors.textSecondary,
  },
  appTitle: {
    fontSize: Typography.size['3xl'],
    color: Colors.text,
    letterSpacing: -0.5,
  },
  ctaWrapper: {
    paddingHorizontal: Spacing.lg,
  },
  ctaCard: {
    borderRadius: BorderRadius.xl,
    padding: Spacing.xl,
    marginBottom: Spacing.xl,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: Colors.primaryLight,
  },
  ctaContent: {
    flexDirection: 'row',
    alignItems: 'center',
    zIndex: 1,
  },
  ctaTextSection: {
    flex: 1,
  },
  ctaTitle: {
    fontSize: Typography.size.xl,
    color: Colors.textOnPrimary,
    marginBottom: Spacing.xs,
  },
  ctaSubtitle: {
    fontSize: Typography.size.sm,
    color: 'rgba(255,255,255,0.8)',
    lineHeight: 20,
  },
  ctaIconWrapper: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaHamsterWrapper: {
    width: 80,
    height: 80,
    marginRight: -Spacing.xs,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hamsterBgCircle: {
    position: 'absolute',
    width: 30,
    height: 30,
    borderRadius: 30,
    backgroundColor: Colors.surface,
  },
  ctaHamsterImage: {
    width: 80,
    height: 80,
  },
  ctaDecorCircle1: {
    position: 'absolute',
    right: -20,
    top: -20,
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  ctaDecorCircle2: {
    position: 'absolute',
    right: 40,
    bottom: -30,
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  section: {
    marginBottom: Spacing.xl,
    paddingHorizontal: Spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontSize: Typography.size.lg,
    color: Colors.text,
  },
  sectionSubtitle: {
    fontSize: Typography.size.sm,
    color: Colors.textMuted,
  },
  lastDriveCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.xl,
    padding: Spacing.xl,
    alignItems: 'center',
    gap: Spacing.lg,
  },
  lastDriveStats: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.lg,
    width: '100%',
  },
  lastDriveStat: {
    alignItems: 'center',
    gap: 2,
    flex: 1,
  },
  lastDriveStatLabel: {
    fontSize: Typography.size.xs,
    color: Colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  lastDriveStatValue: {
    fontSize: Typography.size.lg,
    color: Colors.text,
  },
  lastDriveDivider: {
    width: 1,
    height: 32,
    backgroundColor: Colors.divider,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.md,
  },
  tipsContainer: {
    gap: Spacing.sm,
    marginTop: Spacing.sm,
  },
  tipCard: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.base,
    gap: Spacing.md,
    alignItems: 'center',
  },
  tipIconContainer: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tipContent: {
    flex: 1,
    gap: 2,
  },
  tipTitle: {
    fontSize: Typography.size.md,
    color: Colors.text,
  },
  tipDescription: {
    fontSize: Typography.size.sm,
    color: Colors.textSecondary,
    lineHeight: 18,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: Spacing['3xl'],
    gap: Spacing.sm,
  },
  emptyTitle: {
    fontSize: Typography.size.xl,
    color: Colors.text,
    marginTop: Spacing.sm,
  },
  emptySubtitle: {
    fontSize: Typography.size.md,
    color: Colors.textMuted,
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: Spacing.xl,
  },
});
