/**
 * SafeDrive — Drive Summary Screen
 *
 * Displayed after a drive ends. Shows:
 * - Final driving score with animated ring
 * - Drive statistics and event breakdown
 * - AI-generated driving feedback with custom icons
 */

import { EventTimeline } from '@/components/EventTimeline';
import { ScoreRing } from '@/components/ScoreRing';
import {
  BrakeIcon,
  CalendarIcon,
  CheckCircleIcon,
  ClockIcon,
  EventIcon,
  HomeIcon,
  MotionIcon,
  PartyIcon,
  PhoneDownIcon,
  ShareIcon,
  TimerIcon,
  TrophyIcon,
  TurnIcon,
  WarningIcon
} from '@/constants/icons';
import { BorderRadius, Colors, Fonts, Shadows, Spacing, Typography } from '@/constants/theme';
import { useDrive } from '@/context/DriveContext';
import {
  DrivingEventType,
  EVENT_PENALTIES,
  getSafetyRating,
  getScoreColor,
} from '@/types/driving';
import { formatDate, formatDuration, formatTime } from '@/utils/format';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useMemo } from 'react';
import {
  Image,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

export default function SummaryScreen() {
  const insets = useSafeAreaInsets();
  const { currentSession, currentEvents, eventBreakdown } = useDrive();

  const session = currentSession;
  const score = session?.score ?? 0;
  const rating = getSafetyRating(score);
  const scoreColor = getScoreColor(score);
  const duration = session?.duration ?? 0;
  const events = currentEvents;

  const feedback = useMemo(() => generateFeedback(events, score), [events, score]);

  const handleShare = async () => {
    try {
      await Share.share({
        message: `🛡️ SafeDrive Report\n\n📊 Score: ${score}/100 (${rating})\n⏱️ Duration: ${formatDuration(duration)}\n⚠️ Events: ${events.length}\n\nDrive safe! 🚗`,
      });
    } catch { }
  };

  const handleBackToDashboard = () => {
    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView style={styles.screen} edges={['bottom']}>
      <ScrollView
        style={styles.screen}
        contentContainerStyle={{ paddingTop: insets.top, paddingBottom: Spacing['4xl'] }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.heroContainer}>
          <Image
            source={require('../../assets/images/drive_complete.png')}
            style={styles.heroImage}
            resizeMode="cover"
          />
          <LinearGradient
            colors={['transparent', Colors.background]}
            style={styles.heroGradient}
          />
        </View>

        <View style={styles.scrollContent}>
          <View style={styles.header}>
            <Text style={[styles.headerTitle, { fontFamily: Fonts.bold }]}>Drive Complete</Text>
            <TouchableOpacity onPress={handleShare} style={styles.shareButton}>
              <ShareIcon size={20} color={Colors.primary} />
            </TouchableOpacity>
          </View>

          <LinearGradient
            colors={[scoreColor + '15', Colors.background]}
            start={{ x: 0.5, y: 0 }}
            end={{ x: 0.5, y: 1 }}
            style={styles.scoreHero}
          >
            <ScoreRing score={score} size={200} showRating animated />

        <View style={styles.scoreDescription}>
          <Text style={[styles.scoreFeedbackTitle, { fontFamily: Fonts.bold }]}>
            {getRatingMessage(rating)}
          </Text>
          <Text style={[styles.scoreFeedbackSubtitle, { fontFamily: Fonts.regular }]}>
            {getRatingDescription(rating)}
          </Text>
        </View>
      </LinearGradient>

      <View style={styles.statsRow}>
        <View style={[styles.statBox, Shadows.sm]}>
          <CalendarIcon size={20} color={Colors.textSecondary} />
          <Text style={[styles.statLabel, { fontFamily: Fonts.medium }]}>Date</Text>
          <Text style={[styles.statValue, { fontFamily: Fonts.semiBold }]}>
            {session ? formatDate(session.startTime) : '—'}
          </Text>
        </View>
        <View style={[styles.statBox, Shadows.sm]}>
          <TimerIcon size={20} color={Colors.textSecondary} />
          <Text style={[styles.statLabel, { fontFamily: Fonts.medium }]}>Duration</Text>
          <Text style={[styles.statValue, { fontFamily: Fonts.semiBold }]}>{formatDuration(duration)}</Text>
        </View>
        <View style={[styles.statBox, Shadows.sm]}>
          <ClockIcon size={20} color={Colors.textSecondary} />
          <Text style={[styles.statLabel, { fontFamily: Fonts.medium }]}>Time</Text>
          <Text style={[styles.statValue, { fontFamily: Fonts.semiBold }]}>
            {session ? formatTime(session.startTime) : '—'}
          </Text>
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { fontFamily: Fonts.semiBold }]}>Event Summary</Text>
          <View
            style={[
              styles.eventCountBadge,
              { backgroundColor: events.length > 0 ? Colors.warningLight : Colors.successLight },
            ]}
          >
            <Text
              style={[
                styles.eventCountText,
                { color: events.length > 0 ? Colors.warning : Colors.success, fontFamily: Fonts.semiBold },
              ]}
            >
              {events.length} total
            </Text>
          </View>
        </View>

        {eventBreakdown.length > 0 ? (
          <View style={styles.breakdownContainer}>
            {eventBreakdown.map((item) => (
              <View key={item.type} style={[styles.breakdownCard, Shadows.sm]}>
                <View style={styles.breakdownLeft}>
                  <View style={[styles.breakdownIconBox, { backgroundColor: item.color + '15' }]}>
                    <EventIcon type={item.type as any} size={20} color={item.color} />
                  </View>
                  <View style={styles.breakdownInfo}>
                    <Text style={[styles.breakdownLabel, { fontFamily: Fonts.semiBold }]}>{item.label}</Text>
                    <Text style={[styles.breakdownSubtext, { fontFamily: Fonts.regular }]}>
                      {Math.abs(EVENT_PENALTIES[item.type])} pts each
                    </Text>
                  </View>
                </View>
                <View style={styles.breakdownRight}>
                  <Text style={[styles.breakdownCount, { color: item.color, fontFamily: Fonts.bold }]}>
                    ×{item.count}
                  </Text>
                  <Text style={[styles.breakdownPenalty, { fontFamily: Fonts.regular }]}>
                    -{item.totalPenalty} pts
                  </Text>
                </View>
              </View>
            ))}

            <View style={[styles.totalPenaltyCard, { borderColor: scoreColor + '30' }]}>
              <Text style={[styles.totalPenaltyLabel, { fontFamily: Fonts.semiBold }]}>Total Deduction</Text>
              <Text style={[styles.totalPenaltyValue, { color: Colors.danger, fontFamily: Fonts.bold }]}>
                -{100 - score} points
              </Text>
            </View>
          </View>
        ) : (
          <View style={[styles.noEventsCard, Shadows.sm]}>
            <PartyIcon size={40} color={Colors.success} />
            <Text style={[styles.noEventsTitle, { fontFamily: Fonts.bold }]}>Perfect Drive!</Text>
            <Text style={[styles.noEventsSubtitle, { fontFamily: Fonts.regular }]}>
              No dangerous events were detected during your drive. Keep it up!
            </Text>
          </View>
        )}
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { fontFamily: Fonts.semiBold }]}>Driving Insights</Text>
        <View style={[styles.feedbackCard, Shadows.sm]}>
          {feedback.map((tip, index) => (
            <View key={index} style={styles.feedbackItem}>
              <View style={styles.feedbackIconContainer}>
                {tip.icon}
              </View>
              <View style={styles.feedbackContent}>
                <Text style={[styles.feedbackTitle, { fontFamily: Fonts.semiBold }]}>{tip.title}</Text>
                <Text style={[styles.feedbackText, { fontFamily: Fonts.regular }]}>{tip.text}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      {events.length > 0 && (
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { fontFamily: Fonts.semiBold }]}>Event Timeline</Text>
          <EventTimeline events={events} maxHeight={600} />
        </View>
      )}

      <TouchableOpacity
        activeOpacity={0.85}
        onPress={handleBackToDashboard}
        style={styles.backButtonWrapper}
      >
        <LinearGradient
          colors={[Colors.primary, Colors.primaryDark]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.backButton}
        >
          <HomeIcon size={20} color={Colors.textOnPrimary} />
          <Text style={[styles.backButtonText, { fontFamily: Fonts.bold }]}>Back to Dashboard</Text>
        </LinearGradient>
      </TouchableOpacity>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// ─── Feedback Generator ─────────────────────────────────────────────────────
interface FeedbackItem {
  icon: React.ReactNode;
  title: string;
  text: string;
}

function generateFeedback(
  events: { type: DrivingEventType }[],
  score: number,
): FeedbackItem[] {
  const feedback: FeedbackItem[] = [];

  const harshBrakes = events.filter((e) => e.type === 'HARSH_BRAKE').length;
  const harshAccel = events.filter((e) => e.type === 'HARSH_ACCELERATION').length;
  const sharpTurns = events.filter((e) => e.type === 'SHARP_TURN').length;
  const phoneHandling = events.filter((e) => e.type === 'PHONE_HANDLING').length;
  const aggressiveSteering = events.filter((e) => e.type === 'AGGRESSIVE_STEERING').length;
  const excessiveMovement = events.filter((e) => e.type === 'EXCESSIVE_MOVEMENT').length;

  if (score === 100) {
    feedback.push({
      icon: <TrophyIcon size={24} color={Colors.accentGold} />,
      title: 'Outstanding Performance',
      text: 'You maintained perfect driving behavior throughout this session. No harsh events were detected. This is the gold standard of safe driving!',
    });
  }

  if (harshBrakes > 0) {
    feedback.push({
      icon: <BrakeIcon size={24} color={Colors.danger} />,
      title: 'Braking Pattern',
      text: `${harshBrakes} harsh braking event${harshBrakes > 1 ? 's were' : ' was'} detected. Try to anticipate stops earlier and apply brakes gradually. Maintain a safe following distance.`,
    });
  }

  if (harshAccel > 0) {
    feedback.push({
      icon: <WarningIcon size={24} color={Colors.warning} />,
      title: 'Acceleration Control',
      text: `${harshAccel} harsh acceleration event${harshAccel > 1 ? 's were' : ' was'} detected. Smooth acceleration not only improves safety but also saves fuel. Ease into the gas pedal gradually.`,
    });
  }

  if (sharpTurns > 0) {
    feedback.push({
      icon: <TurnIcon size={24} color={Colors.warning} />,
      title: 'Turn Management',
      text: `${sharpTurns} sharp turn${sharpTurns > 1 ? 's were' : ' was'} detected. Reduce speed before entering turns and steer smoothly. This reduces the risk of losing traction.`,
    });
  }

  if (phoneHandling > 0) {
    feedback.push({
      icon: <PhoneDownIcon size={24} color={Colors.danger} />,
      title: 'Phone Usage Warning',
      text: `${phoneHandling} phone handling event${phoneHandling > 1 ? 's were' : ' was'} detected. This is the most dangerous driving behavior. Secure your phone in a mount before driving.`,
    });
  }

  if (aggressiveSteering > 0) {
    feedback.push({
      icon: <MotionIcon size={24} color={Colors.primary} />,
      title: 'Steering Smoothness',
      text: `${aggressiveSteering} aggressive steering event${aggressiveSteering > 1 ? 's were' : ' was'} detected. Maintain a relaxed grip and make deliberate, smooth steering inputs.`,
    });
  }

  if (excessiveMovement > 0) {
    feedback.push({
      icon: <MotionIcon size={24} color={Colors.primary} />,
      title: 'Vehicle Stability',
      text: `${excessiveMovement} excessive movement event${excessiveMovement > 1 ? 's were' : ' was'} detected. Ensure your phone is securely mounted.`,
    });
  }

  if (feedback.length === 0) {
    feedback.push({
      icon: <CheckCircleIcon size={24} color={Colors.success} />,
      title: 'Great Driving!',
      text: 'Your driving was smooth and safe. Keep maintaining these good habits for consistent high scores.',
    });
  }

  return feedback;
}

function getRatingMessage(rating: string): string {
  switch (rating) {
    case 'Excellent': return 'Exceptional Driving!';
    case 'Good': return 'Good Job!';
    case 'Fair': return 'Room for Improvement';
    case 'Poor': return 'Needs Attention';
    case 'Dangerous': return 'Drive Safely!';
    default: return 'Drive Complete';
  }
}

function getRatingDescription(rating: string): string {
  switch (rating) {
    case 'Excellent':
      return 'Your driving was smooth, controlled, and safe. Insurance companies would love you!';
    case 'Good':
      return 'Solid driving with minor areas for improvement. Stay focused and keep it up.';
    case 'Fair':
      return 'Several events were detected. Focus on smoother braking and turns.';
    case 'Poor':
      return 'Multiple risky events were detected. Please review the feedback below for improvement tips.';
    case 'Dangerous':
      return 'Your driving showed several dangerous patterns. Please prioritize safety and review all feedback.';
    default:
      return '';
  }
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
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  headerTitle: {
    fontSize: Typography.size['2xl'],
    color: Colors.text,
    letterSpacing: -0.5,
  },
  shareButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.surfaceElevated,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  scoreHero: {
    alignItems: 'center',
    paddingTop: Spacing.xl,
    paddingBottom: Spacing['2xl'],
    borderRadius: BorderRadius.xl,
    marginBottom: Spacing.xl,
    gap: Spacing.lg,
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
  scoreDescription: {
    alignItems: 'center',
    gap: Spacing.xs,
    paddingHorizontal: Spacing.xl,
  },
  scoreFeedbackTitle: {
    fontSize: Typography.size.xl,
    color: Colors.text,
    textAlign: 'center',
  },
  scoreFeedbackSubtitle: {
    fontSize: Typography.size.md,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
  statsRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  statBox: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    alignItems: 'center',
    gap: Spacing.xs,
  },
  statLabel: {
    fontSize: Typography.size.xs,
    color: Colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginTop: 4,
  },
  statValue: {
    fontSize: Typography.size.sm,
    color: Colors.text,
    textAlign: 'center',
  },
  section: {
    marginBottom: Spacing.xl,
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
    marginBottom: Spacing.md,
  },
  eventCountBadge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  eventCountText: {
    fontSize: Typography.size.sm,
  },
  breakdownContainer: {
    gap: Spacing.sm,
  },
  breakdownCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.base,
  },
  breakdownLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    flex: 1,
  },
  breakdownIconBox: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  breakdownInfo: {
    gap: 2,
  },
  breakdownLabel: {
    fontSize: Typography.size.md,
    color: Colors.text,
  },
  breakdownSubtext: {
    fontSize: Typography.size.xs,
    color: Colors.textMuted,
  },
  breakdownRight: {
    alignItems: 'flex-end',
    gap: 2,
  },
  breakdownCount: {
    fontSize: Typography.size.xl,
  },
  breakdownPenalty: {
    fontSize: Typography.size.xs,
    color: Colors.textMuted,
  },
  totalPenaltyCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.base,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderStyle: 'dashed',
    marginTop: Spacing.sm,
  },
  totalPenaltyLabel: {
    fontSize: Typography.size.md,
    color: Colors.text,
  },
  totalPenaltyValue: {
    fontSize: Typography.size.lg,
  },
  noEventsCard: {
    backgroundColor: Colors.successLight,
    borderRadius: BorderRadius.xl,
    padding: Spacing.xl,
    alignItems: 'center',
    gap: Spacing.sm,
  },
  noEventsTitle: {
    fontSize: Typography.size.xl,
    color: Colors.success,
    marginTop: Spacing.sm,
  },
  noEventsSubtitle: {
    fontSize: Typography.size.md,
    color: Colors.secondaryDark,
    textAlign: 'center',
    lineHeight: 22,
  },
  feedbackCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    gap: Spacing.lg,
  },
  feedbackItem: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  feedbackIconContainer: {
    marginTop: 2,
  },
  feedbackContent: {
    flex: 1,
    gap: Spacing.xs,
  },
  feedbackTitle: {
    fontSize: Typography.size.md,
    color: Colors.text,
  },
  feedbackText: {
    fontSize: Typography.size.sm,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
  backButtonWrapper: {
    marginTop: Spacing.md,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.xl,
    gap: Spacing.sm,
  },
  backButtonText: {
    fontSize: Typography.size.lg,
    color: Colors.textOnPrimary,
    letterSpacing: 0.5,
  },
});
