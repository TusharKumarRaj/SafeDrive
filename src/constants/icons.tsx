/**
 * SafeDrive — Icon System
 *
 * Centralized icon mapping using @expo/vector-icons.
 * Every icon used in the app is defined here for consistency.
 * Uses MaterialCommunityIcons + Ionicons for full coverage.
 */

import React from 'react';
import { MaterialCommunityIcons, Ionicons, Feather } from '@expo/vector-icons';
import { Colors } from '@/constants/theme';

type IconProps = {
  size?: number;
  color?: string;
};

// ─── Event Type Icons ─────────────────────────────────────────────────────────

export function HarshBrakeIcon({ size = 22, color = Colors.danger }: IconProps) {
  return <MaterialCommunityIcons name="car-brake-alert" size={size} color={color} />;
}

export function HarshAccelerationIcon({ size = 22, color = '#FF9800' }: IconProps) {
  return <MaterialCommunityIcons name="speedometer" size={size} color={color} />;
}

export function SharpTurnIcon({ size = 22, color = '#FF5722' }: IconProps) {
  return <MaterialCommunityIcons name="steering" size={size} color={color} />;
}

export function AggressiveSteeringIcon({ size = 22, color = Colors.primary }: IconProps) {
  return <MaterialCommunityIcons name="rotate-3d-variant" size={size} color={color} />;
}

export function ExcessiveMovementIcon({ size = 22, color = '#7B1FA2' }: IconProps) {
  return <MaterialCommunityIcons name="vibrate" size={size} color={color} />;
}

export function PhoneHandlingIcon({ size = 22, color = Colors.danger }: IconProps) {
  return <MaterialCommunityIcons name="cellphone-off" size={size} color={color} />;
}

// ─── Lookup helper ────────────────────────────────────────────────────────────

import { DrivingEventType } from '@/types/driving';

export function EventIcon({ type, size = 22, color }: { type: DrivingEventType } & IconProps) {
  switch (type) {
    case 'HARSH_BRAKE':
      return <HarshBrakeIcon size={size} color={color} />;
    case 'HARSH_ACCELERATION':
      return <HarshAccelerationIcon size={size} color={color} />;
    case 'SHARP_TURN':
      return <SharpTurnIcon size={size} color={color} />;
    case 'AGGRESSIVE_STEERING':
      return <AggressiveSteeringIcon size={size} color={color} />;
    case 'EXCESSIVE_MOVEMENT':
      return <ExcessiveMovementIcon size={size} color={color} />;
    case 'PHONE_HANDLING':
      return <PhoneHandlingIcon size={size} color={color} />;
  }
}

// ─── Tab Bar Icons ────────────────────────────────────────────────────────────

export function DashboardIcon({ size = 24, color = Colors.textMuted }: IconProps) {
  return <Ionicons name="grid" size={size} color={color} />;
}

export function DashboardIconOutline({ size = 24, color = Colors.textMuted }: IconProps) {
  return <Ionicons name="grid-outline" size={size} color={color} />;
}

export function DriveIcon({ size = 24, color = Colors.textMuted }: IconProps) {
  return <Ionicons name="car-sport" size={size} color={color} />;
}

export function DriveIconOutline({ size = 24, color = Colors.textMuted }: IconProps) {
  return <Ionicons name="car-sport-outline" size={size} color={color} />;
}

export function HistoryIcon({ size = 24, color = Colors.textMuted }: IconProps) {
  return <Ionicons name="time" size={size} color={color} />;
}

export function HistoryIconOutline({ size = 24, color = Colors.textMuted }: IconProps) {
  return <Ionicons name="time-outline" size={size} color={color} />;
}

// ─── General Purpose Icons ────────────────────────────────────────────────────

export function ShieldIcon({ size = 24, color = Colors.primary }: IconProps) {
  return <MaterialCommunityIcons name="shield-check" size={size} color={color} />;
}

export function PlayIcon({ size = 24, color = Colors.textOnPrimary }: IconProps) {
  return <Ionicons name="play" size={size} color={color} />;
}

export function StopIcon({ size = 24, color = Colors.textOnPrimary }: IconProps) {
  return <Ionicons name="stop" size={size} color={color} />;
}

export function TimerIcon({ size = 20, color = Colors.textSecondary }: IconProps) {
  return <Ionicons name="timer-outline" size={size} color={color} />;
}

export function WarningIcon({ size = 20, color = Colors.warning }: IconProps) {
  return <Ionicons name="warning-outline" size={size} color={color} />;
}

export function ChartIcon({ size = 20, color = Colors.primary }: IconProps) {
  return <Ionicons name="stats-chart" size={size} color={color} />;
}

export function StarIcon({ size = 20, color = Colors.accentGold }: IconProps) {
  return <Ionicons name="star" size={size} color={color} />;
}

export function CarIcon({ size = 20, color = Colors.primary }: IconProps) {
  return <Ionicons name="car-sport" size={size} color={color} />;
}

export function CalendarIcon({ size = 20, color = Colors.textSecondary }: IconProps) {
  return <Ionicons name="calendar-outline" size={size} color={color} />;
}

export function ClockIcon({ size = 20, color = Colors.textSecondary }: IconProps) {
  return <Ionicons name="time-outline" size={size} color={color} />;
}

export function ShareIcon({ size = 20, color = Colors.primary }: IconProps) {
  return <Ionicons name="share-outline" size={size} color={color} />;
}

export function TrashIcon({ size = 20, color = Colors.danger }: IconProps) {
  return <Ionicons name="trash-outline" size={size} color={color} />;
}

export function HomeIcon({ size = 20, color = Colors.textOnPrimary }: IconProps) {
  return <Ionicons name="home" size={size} color={color} />;
}

export function TrophyIcon({ size = 20, color = Colors.accentGold }: IconProps) {
  return <Ionicons name="trophy" size={size} color={color} />;
}

export function TrendUpIcon({ size = 20, color = Colors.success }: IconProps) {
  return <Ionicons name="trending-up" size={size} color={color} />;
}

export function TrendDownIcon({ size = 20, color = Colors.danger }: IconProps) {
  return <Ionicons name="trending-down" size={size} color={color} />;
}

export function ChevronRightIcon({ size = 20, color = Colors.textMuted }: IconProps) {
  return <Ionicons name="chevron-forward" size={size} color={color} />;
}

export function SensorIcon({ size = 20, color = Colors.primary }: IconProps) {
  return <MaterialCommunityIcons name="access-point" size={size} color={color} />;
}

export function AccelerometerIcon({ size = 18, color = Colors.primary }: IconProps) {
  return <MaterialCommunityIcons name="axis-arrow" size={size} color={color} />;
}

export function GyroscopeIcon({ size = 18, color = Colors.primary }: IconProps) {
  return <MaterialCommunityIcons name="rotate-orbit" size={size} color={color} />;
}

export function MotionIcon({ size = 18, color = Colors.primary }: IconProps) {
  return <MaterialCommunityIcons name="motion-sensor" size={size} color={color} />;
}

export function CompassIcon({ size = 18, color = Colors.primary }: IconProps) {
  return <MaterialCommunityIcons name="compass-outline" size={size} color={color} />;
}

export function RecordingDot({ size = 10, color = Colors.danger }: IconProps) {
  return <Ionicons name="radio-button-on" size={size} color={color} />;
}

export function EyeIcon({ size = 18, color = Colors.primary }: IconProps) {
  return <Ionicons name="eye-outline" size={size} color={color} />;
}

export function EyeOffIcon({ size = 18, color = Colors.primary }: IconProps) {
  return <Ionicons name="eye-off-outline" size={size} color={color} />;
}

export function PhoneDownIcon({ size = 20, color = Colors.primary }: IconProps) {
  return <MaterialCommunityIcons name="cellphone-lock" size={size} color={color} />;
}

export function BrakeIcon({ size = 20, color = Colors.primary }: IconProps) {
  return <MaterialCommunityIcons name="car-brake-low-pressure" size={size} color={color} />;
}

export function TurnIcon({ size = 20, color = Colors.primary }: IconProps) {
  return <MaterialCommunityIcons name="highway" size={size} color={color} />;
}

export function LightbulbIcon({ size = 20, color = Colors.accentGold }: IconProps) {
  return <Ionicons name="bulb-outline" size={size} color={color} />;
}

export function TimelineIcon({ size = 20, color = Colors.primary }: IconProps) {
  return <MaterialCommunityIcons name="timeline-clock-outline" size={size} color={color} />;
}

export function CheckCircleIcon({ size = 20, color = Colors.success }: IconProps) {
  return <Ionicons name="checkmark-circle" size={size} color={color} />;
}

export function PartyIcon({ size = 40, color = Colors.success }: IconProps) {
  return <MaterialCommunityIcons name="party-popper" size={size} color={color} />;
}
