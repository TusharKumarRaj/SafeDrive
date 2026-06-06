/**
 * SafeDrive — Active Drive Screen
 *
 * The core experience screen that:
 * - Shows start drive illustration in idle state
 * - Starts/stops driving sessions
 * - Subscribes to all sensors during active drive
 * - Displays live sensor data and event feed with custom icons
 */

import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useCallback, useState } from 'react';
import {
  Alert,
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { EventTimeline } from '@/components/EventTimeline';
import { ScoreRing } from '@/components/ScoreRing';
import { SensorMonitor } from '@/components/SensorMonitor';
import {
  ChartIcon,
  EventIcon,
  EyeIcon,
  EyeOffIcon,
  PlayIcon,
  RecordingDot,
  StopIcon,
  TimerIcon,
  WarningIcon,
} from '@/constants/icons';
import { BorderRadius, Colors, Fonts, Shadows, Spacing, Typography } from '@/constants/theme';
import { useDrive } from '@/context/DriveContext';
import { useSensors } from '@/hooks/useSensors';
import { getScoreColor } from '@/types/driving';
import { formatDuration } from '@/utils/format';

export default function DriveScreen() {
  const insets = useSafeAreaInsets();
  const {
    isActive,
    startDrive,
    endDrive,
    currentScore,
    currentEvents,
    elapsedTime,
    eventBreakdown,
    engineRef,
  } = useDrive();

  const [showSensors, setShowSensors] = useState(false);

  const handleAccelerometer = useCallback(
    (data: { x: number; y: number; z: number }) => {
      engineRef.current?.processAccelerometer(data.x, data.y, data.z);
    },
    [engineRef],
  );

  const handleGyroscope = useCallback(
    (data: { x: number; y: number; z: number }) => {
      engineRef.current?.processGyroscope(data.x, data.y, data.z);
    },
    [engineRef],
  );

  const handleDeviceMotion = useCallback(
    (data: { acceleration: { x: number; y: number; z: number } | null; rotationRate: { alpha: number; beta: number; gamma: number } | null }) => {
      engineRef.current?.processDeviceMotion(data.acceleration, data.rotationRate);
    },
    [engineRef],
  );

  const handleMagnetometer = useCallback(
    (data: { x: number; y: number; z: number }) => {
      engineRef.current?.processMagnetometer(data.x, data.y, data.z);
    },
    [engineRef],
  );

  const { sensorData, availability } = useSensors(isActive, {
    onAccelerometer: handleAccelerometer,
    onGyroscope: handleGyroscope,
    onDeviceMotion: handleDeviceMotion,
    onMagnetometer: handleMagnetometer,
  });

  const handleStartDrive = useCallback(async () => {
    try {
      if (Platform.OS !== 'web') {
        await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
      }
    } catch { }
    startDrive();
  }, [startDrive]);

  const handleEndDrive = useCallback(() => {
    Alert.alert(
      'End Drive',
      'Are you sure you want to end this driving session?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'End Drive',
          style: 'destructive',
          onPress: () => {
            try {
              if (Platform.OS !== 'web') {
                Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
              }
            } catch { }
            endDrive();
            router.push('/summary');
          },
        },
      ],
    );
  }, [endDrive]);

  if (!isActive) {
    return (
      <ScrollView
        style={styles.screen}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: Spacing['4xl'] }}
      >
        <View style={styles.heroContainer}>
          <Image
            source={require('../../../assets/images/start_drive.png')}
            style={styles.heroImage}
            resizeMode="cover"
          />
          <LinearGradient
            colors={['transparent', Colors.background]}
            style={styles.heroGradient}
          />
        </View>
        
        <View style={styles.idleContent}>
          <Text style={[styles.idleTitle, { fontFamily: Fonts.bold }]}>Ready to Drive?</Text>
          <Text style={[styles.idleSubtitle, { fontFamily: Fonts.regular }]}>
            Mount your phone securely and tap the button below to start monitoring
            your driving behavior.
          </Text>

          <View style={[styles.sensorStatusCard, Shadows.sm]}>
            <Text style={[styles.sensorStatusTitle, { fontFamily: Fonts.semiBold }]}>Sensor Status</Text>
            <View style={styles.sensorStatusGrid}>
              <SensorStatusItem label="Accelerometer" available={availability.accelerometer} />
              <SensorStatusItem label="Gyroscope" available={availability.gyroscope} />
              <SensorStatusItem label="Device Motion" available={availability.deviceMotion} />
              <SensorStatusItem label="Magnetometer" available={availability.magnetometer} />
            </View>
          </View>

          <View style={styles.startButtonWrapper}>
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={handleStartDrive}
              style={styles.startButton}
            >
              <PlayIcon size={20} color={Colors.textOnPrimary} />
              <Text style={[styles.startButtonText, { fontFamily: Fonts.bold }]}>Start Drive</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    );
  }

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[
        styles.scrollContent,
        { paddingTop: insets.top + Spacing.base },
      ]}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.activeHeader}>
        <View style={styles.liveIndicator}>
          <RecordingDot size={12} color={Colors.danger} />
          <Text style={[styles.liveText, { fontFamily: Fonts.bold }]}>RECORDING</Text>
        </View>
        <Text style={[styles.elapsedTime, { fontFamily: Fonts.bold }]}>{formatDuration(elapsedTime)}</Text>
      </View>

      <View style={styles.scoreSection}>
        <ScoreRing score={currentScore} size={180} showRating />
      </View>

      <View style={styles.quickStats}>
        <View style={[styles.quickStatCard, Shadows.sm]}>
          <TimerIcon size={20} color={Colors.textSecondary} />
          <Text style={[styles.quickStatValue, { fontFamily: Fonts.bold }]}>{formatDuration(elapsedTime)}</Text>
          <Text style={[styles.quickStatLabel, { fontFamily: Fonts.medium }]}>Duration</Text>
        </View>
        <View style={[styles.quickStatCard, Shadows.sm]}>
          <WarningIcon size={20} color={currentEvents.length > 0 ? Colors.warning : Colors.success} />
          <Text style={[
            styles.quickStatValue,
            { color: currentEvents.length > 0 ? Colors.warning : Colors.success, fontFamily: Fonts.bold },
          ]}>
            {currentEvents.length}
          </Text>
          <Text style={[styles.quickStatLabel, { fontFamily: Fonts.medium }]}>Events</Text>
        </View>
        <View style={[styles.quickStatCard, Shadows.sm]}>
          <ChartIcon size={20} color={getScoreColor(currentScore)} />
          <Text style={[
            styles.quickStatValue,
            { color: getScoreColor(currentScore), fontFamily: Fonts.bold },
          ]}>
            {currentScore}
          </Text>
          <Text style={[styles.quickStatLabel, { fontFamily: Fonts.medium }]}>Score</Text>
        </View>
      </View>

      {eventBreakdown.length > 0 && (
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { fontFamily: Fonts.semiBold }]}>Event Breakdown</Text>
          {eventBreakdown.map((item) => (
            <View key={item.type} style={[styles.breakdownRow, Shadows.sm]}>
              <View style={[styles.breakdownIconContainer, { backgroundColor: item.color + '15' }]}>
                <EventIcon type={item.type as any} size={18} color={item.color} />
              </View>
              <View style={styles.breakdownContent}>
                <Text style={[styles.breakdownLabel, { fontFamily: Fonts.medium }]}>{item.label}</Text>
                <View style={styles.breakdownBar}>
                  <View
                    style={[
                      styles.breakdownBarFill,
                      {
                        width: `${Math.min((item.count / 10) * 100, 100)}%`,
                        backgroundColor: item.color,
                      },
                    ]}
                  />
                </View>
              </View>
              <View style={styles.breakdownCount}>
                <Text style={[styles.breakdownCountText, { color: item.color, fontFamily: Fonts.bold }]}>
                  {item.count}
                </Text>
                <Text style={[styles.breakdownPenalty, { fontFamily: Fonts.regular }]}>-{item.totalPenalty}</Text>
              </View>
            </View>
          ))}
        </View>
      )}

      <TouchableOpacity
        style={styles.toggleButton}
        onPress={() => setShowSensors(!showSensors)}
        activeOpacity={0.7}
      >
        {showSensors ? <EyeOffIcon size={18} color={Colors.primary} /> : <EyeIcon size={18} color={Colors.primary} />}
        <Text style={[styles.toggleText, { fontFamily: Fonts.semiBold }]}>
          {showSensors ? 'Hide Sensor Data' : 'Show Live Sensors'}
        </Text>
      </TouchableOpacity>

      {showSensors && (
        <View style={styles.section}>
          <SensorMonitor sensorData={sensorData} availability={availability} />
        </View>
      )}

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { fontFamily: Fonts.semiBold }]}>Event Timeline</Text>
        <EventTimeline events={currentEvents} maxHeight={300} />
      </View>

      <View style={styles.endButtonWrapper}>
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={handleEndDrive}
          style={styles.endButton}
        >
          <StopIcon size={20} color={Colors.danger} />
          <Text style={[styles.endButtonText, { fontFamily: Fonts.bold }]}>End Drive</Text>
        </TouchableOpacity>
      </View>

      <View style={{ height: Spacing['4xl'] }} />
    </ScrollView>
  );
}

function SensorStatusItem({
  label,
  available,
}: {
  label: string;
  available: boolean | null;
}) {
  return (
    <View style={styles.sensorStatusItem}>
      <View
        style={[
          styles.sensorStatusDot,
          {
            backgroundColor:
              available === true
                ? Colors.success
                : available === false
                  ? Colors.danger
                  : Colors.textMuted,
          },
        ]}
      />
      <Text style={[styles.sensorStatusLabel, { fontFamily: Fonts.regular }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  centeredScreen: {
    justifyContent: 'center',
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
  },
  idleContent: {
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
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
  idleTitle: {
    fontSize: Typography.size['2xl'],
    color: Colors.text,
    textAlign: 'center',
  },
  idleSubtitle: {
    fontSize: Typography.size.md,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
  sensorStatusCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    width: '100%',
    gap: Spacing.md,
  },
  sensorStatusTitle: {
    fontSize: Typography.size.md,
    color: Colors.text,
  },
  sensorStatusGrid: {
    gap: Spacing.sm,
  },
  sensorStatusItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  sensorStatusDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  sensorStatusLabel: {
    fontSize: Typography.size.sm,
    color: Colors.textSecondary,
  },
  startButtonWrapper: {
    alignItems: 'center',
    width: '100%',
    marginTop: Spacing.md,
  },
  startButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing['3xl'],
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.full,
    gap: Spacing.sm,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  startButtonText: {
    fontSize: Typography.size.lg,
    color: Colors.textOnPrimary,
    letterSpacing: 0.5,
  },
  activeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  liveIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.dangerLight,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
    gap: Spacing.xs,
  },
  liveText: {
    fontSize: Typography.size.xs,
    color: Colors.danger,
    letterSpacing: 1,
  },
  elapsedTime: {
    fontSize: Typography.size.xl,
    color: Colors.text,
    fontVariant: ['tabular-nums'],
  },
  scoreSection: {
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  quickStats: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  quickStatCard: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    alignItems: 'center',
    gap: Spacing.xs,
  },
  quickStatValue: {
    fontSize: Typography.size.xl,
    color: Colors.text,
  },
  quickStatLabel: {
    fontSize: Typography.size.xs,
    color: Colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: Typography.size.lg,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  breakdownRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    gap: Spacing.md,
  },
  breakdownIconContainer: {
    width: 36,
    height: 36,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  breakdownContent: {
    flex: 1,
    gap: Spacing.xs,
  },
  breakdownLabel: {
    fontSize: Typography.size.sm,
    color: Colors.text,
  },
  breakdownBar: {
    height: 4,
    backgroundColor: Colors.divider,
    borderRadius: 2,
    overflow: 'hidden',
  },
  breakdownBarFill: {
    height: '100%',
    borderRadius: 2,
  },
  breakdownCount: {
    alignItems: 'flex-end',
  },
  breakdownCountText: {
    fontSize: Typography.size.lg,
  },
  breakdownPenalty: {
    fontSize: Typography.size.xs,
    color: Colors.textMuted,
  },
  toggleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.surfaceElevated,
    borderRadius: BorderRadius.lg,
    paddingVertical: Spacing.md,
    marginBottom: Spacing.lg,
    gap: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  toggleText: {
    fontSize: Typography.size.sm,
    color: Colors.primary,
  },
  endButtonWrapper: {
    alignItems: 'center',
    marginTop: Spacing.md,
  },
  endButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.dangerLight,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing['3xl'],
    borderRadius: BorderRadius.full,
    gap: Spacing.sm,
  },
  endButtonText: {
    fontSize: Typography.size.lg,
    color: Colors.danger,
    letterSpacing: 0.5,
  },
});
