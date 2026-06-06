/**
 * SafeDrive — Sensor Monitor Component
 *
 * Displays real-time sensor readings with Expo vector icons
 * and animated axis bars.
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Fonts, Typography, Spacing, BorderRadius } from '@/constants/theme';
import { AccelerometerIcon, GyroscopeIcon, MotionIcon, CompassIcon } from '@/constants/icons';
import { SensorData, SensorAvailability } from '@/hooks/useSensors';

interface SensorMonitorProps {
  sensorData: SensorData;
  availability: SensorAvailability;
}

function AxisBar({ label, value, max = 2, color }: {
  label: string;
  value: number;
  max?: number;
  color: string;
}) {
  const normalizedWidth = Math.min(Math.abs(value) / max, 1) * 100;

  return (
    <View style={styles.axisRow}>
      <Text style={[styles.axisLabel, { color, fontFamily: Fonts.bold }]}>{label}</Text>
      <View style={styles.barContainer}>
        <View
          style={[
            styles.bar,
            { width: `${normalizedWidth}%`, backgroundColor: color },
          ]}
        />
      </View>
      <Text style={[styles.axisValue, { fontFamily: Fonts.regular }]}>
        {value.toFixed(2)}
      </Text>
    </View>
  );
}

function SensorSection({
  title,
  available,
  icon,
  children,
}: {
  title: string;
  available: boolean | null;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.sensorSection}>
      <View style={styles.sensorHeader}>
        {icon}
        <Text style={[styles.sensorTitle, { fontFamily: Fonts.semiBold }]}>{title}</Text>
        <View style={[
          styles.statusDot,
          {
            backgroundColor: available
              ? Colors.success
              : available === false
              ? Colors.danger
              : Colors.textMuted,
          },
        ]} />
      </View>
      {available ? (
        children
      ) : (
        <Text style={[styles.unavailableText, { fontFamily: Fonts.regular }]}>
          {available === null ? 'Checking...' : 'Unavailable'}
        </Text>
      )}
    </View>
  );
}

export function SensorMonitor({ sensorData, availability }: SensorMonitorProps) {
  return (
    <View style={styles.container}>
      <SensorSection
        title="Accelerometer"
        available={availability.accelerometer}
        icon={<AccelerometerIcon size={16} color={Colors.primary} />}
      >
        <AxisBar label="X" value={sensorData.accelerometer.x} color="#E91E63" />
        <AxisBar label="Y" value={sensorData.accelerometer.y} color="#4CAF50" />
        <AxisBar label="Z" value={sensorData.accelerometer.z} color="#5C6BC0" />
      </SensorSection>

      <SensorSection
        title="Gyroscope"
        available={availability.gyroscope}
        icon={<GyroscopeIcon size={16} color={Colors.primary} />}
      >
        <AxisBar label="X" value={sensorData.gyroscope.x} max={5} color="#E91E63" />
        <AxisBar label="Y" value={sensorData.gyroscope.y} max={5} color="#4CAF50" />
        <AxisBar label="Z" value={sensorData.gyroscope.z} max={5} color="#5C6BC0" />
      </SensorSection>

      <SensorSection
        title="Device Motion"
        available={availability.deviceMotion}
        icon={<MotionIcon size={16} color={Colors.primary} />}
      >
        {sensorData.deviceMotion?.acceleration ? (
          <>
            <AxisBar label="X" value={sensorData.deviceMotion.acceleration.x} color="#E91E63" />
            <AxisBar label="Y" value={sensorData.deviceMotion.acceleration.y} color="#4CAF50" />
            <AxisBar label="Z" value={sensorData.deviceMotion.acceleration.z} color="#5C6BC0" />
          </>
        ) : (
          <Text style={[styles.unavailableText, { fontFamily: Fonts.regular }]}>
            Waiting for data...
          </Text>
        )}
      </SensorSection>

      <SensorSection
        title="Magnetometer"
        available={availability.magnetometer}
        icon={<CompassIcon size={16} color={Colors.primary} />}
      >
        {sensorData.magnetometer ? (
          <>
            <AxisBar label="X" value={sensorData.magnetometer.x} max={100} color="#E91E63" />
            <AxisBar label="Y" value={sensorData.magnetometer.y} max={100} color="#4CAF50" />
            <AxisBar label="Z" value={sensorData.magnetometer.z} max={100} color="#5C6BC0" />
          </>
        ) : (
          <Text style={[styles.unavailableText, { fontFamily: Fonts.regular }]}>
            Waiting for data...
          </Text>
        )}
      </SensorSection>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.md,
  },
  sensorSection: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    gap: Spacing.xs,
  },
  sensorHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.xs,
  },
  sensorTitle: {
    fontSize: Typography.size.sm,
    color: Colors.text,
    flex: 1,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  axisRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  axisLabel: {
    width: 14,
    fontSize: Typography.size.xs,
  },
  barContainer: {
    flex: 1,
    height: 6,
    backgroundColor: Colors.divider,
    borderRadius: 3,
    overflow: 'hidden',
  },
  bar: {
    height: '100%',
    borderRadius: 3,
  },
  axisValue: {
    width: 50,
    fontSize: Typography.size.xs,
    color: Colors.textMuted,
    textAlign: 'right',
    fontVariant: ['tabular-nums'],
  },
  unavailableText: {
    fontSize: Typography.size.xs,
    color: Colors.textMuted,
    fontStyle: 'italic',
  },
});
