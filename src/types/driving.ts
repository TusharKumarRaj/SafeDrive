/**
 * SafeDrive — Core Types
 *
 * All types used across the driving analysis engine, UI, and storage.
 */

// ─── Event Types ──────────────────────────────────────────────────────────────
export type DrivingEventType =
  | 'HARSH_BRAKE'
  | 'HARSH_ACCELERATION'
  | 'SHARP_TURN'
  | 'AGGRESSIVE_STEERING'
  | 'EXCESSIVE_MOVEMENT'
  | 'PHONE_HANDLING';

export interface DrivingEvent {
  id: string;
  type: DrivingEventType;
  timestamp: number;
  severity: 'low' | 'medium' | 'high';
  /** Sensor magnitude that triggered this event */
  magnitude: number;
  description: string;
}

// ─── Safety Rating ────────────────────────────────────────────────────────────
export type SafetyRating = 'Excellent' | 'Good' | 'Fair' | 'Poor' | 'Dangerous';

// ─── Sensor Data ──────────────────────────────────────────────────────────────
export interface SensorReading {
  x: number;
  y: number;
  z: number;
  timestamp: number;
}

export interface MotionReading {
  acceleration: { x: number; y: number; z: number } | null;
  accelerationIncludingGravity: { x: number; y: number; z: number };
  rotation: { alpha: number; beta: number; gamma: number } | null;
  rotationRate: { alpha: number; beta: number; gamma: number } | null;
  orientation: number;
  timestamp: number;
}

// ─── Session ──────────────────────────────────────────────────────────────────
export interface DriveSession {
  id: string;
  startTime: number;
  endTime: number | null;
  events: DrivingEvent[];
  score: number;
  rating: SafetyRating;
  /** Duration in milliseconds */
  duration: number;
  isActive: boolean;
}

export interface EventBreakdown {
  type: DrivingEventType;
  count: number;
  label: string;
  icon: string;
  totalPenalty: number;
  color: string;
}

// ─── Detection Thresholds ─────────────────────────────────────────────────────
/**
 * THRESHOLD DOCUMENTATION
 *
 * These thresholds are calibrated for typical smartphone usage mounted
 * in a car or placed on a flat surface. Values are in g-force (1g ≈ 9.81 m/s²)
 * for accelerometer, and rad/s for gyroscope.
 *
 * Harsh Braking:
 *   - Threshold: 1.5g on Y-axis (forward deceleration)
 *   - Rationale: Normal braking is 0.3-0.5g, emergency braking exceeds 1.0g
 *   - Penalty: -5 points
 *
 * Harsh Acceleration:
 *   - Threshold: 1.3g on Y-axis (forward acceleration)
 *   - Rationale: Normal acceleration ~0.2-0.4g, aggressive > 0.8g
 *   - Penalty: -5 points
 *
 * Sharp Turn:
 *   - Threshold: 1.2g on X-axis (lateral force)
 *   - Rationale: Normal turns ~0.2-0.4g, sharp turns > 0.8g
 *   - Penalty: -3 points
 *
 * Aggressive Steering:
 *   - Threshold: 2.5 rad/s gyroscope Z-axis rotation
 *   - Rationale: Smooth driving rarely exceeds 1.0 rad/s
 *   - Penalty: -3 points
 *
 * Excessive Movement:
 *   - Threshold: Combined acceleration magnitude > 2.0g
 *   - Rationale: Normal driving vibration ~1.0-1.2g (including gravity)
 *   - Penalty: -2 points
 *
 * Phone Handling:
 *   - Threshold: Gyroscope combined rotation > 3.0 rad/s with high variability
 *   - Rationale: Picking up the phone creates distinct rotation patterns
 *   - Penalty: -10 points
 *
 * Cooldown: 3 seconds between same-type events to avoid flooding
 */
export interface DetectionThresholds {
  harshBrakeG: number;
  harshAccelerationG: number;
  sharpTurnG: number;
  aggressiveSteeringRadS: number;
  excessiveMovementG: number;
  phoneHandlingRadS: number;
  /** Minimum ms between same event type */
  cooldownMs: number;
}

export const DEFAULT_THRESHOLDS: DetectionThresholds = {
  harshBrakeG: 1.5,
  harshAccelerationG: 1.3,
  sharpTurnG: 1.2,
  aggressiveSteeringRadS: 2.5,
  excessiveMovementG: 2.0,
  phoneHandlingRadS: 3.0,
  cooldownMs: 3000,
};

// ─── Scoring ──────────────────────────────────────────────────────────────────
export const EVENT_PENALTIES: Record<DrivingEventType, number> = {
  HARSH_BRAKE: -5,
  HARSH_ACCELERATION: -5,
  SHARP_TURN: -3,
  AGGRESSIVE_STEERING: -3,
  EXCESSIVE_MOVEMENT: -2,
  PHONE_HANDLING: -10,
};

export const EVENT_LABELS: Record<DrivingEventType, string> = {
  HARSH_BRAKE: 'Harsh Brake',
  HARSH_ACCELERATION: 'Harsh Acceleration',
  SHARP_TURN: 'Sharp Turn',
  AGGRESSIVE_STEERING: 'Aggressive Steering',
  EXCESSIVE_MOVEMENT: 'Excessive Movement',
  PHONE_HANDLING: 'Phone Handling',
};

export const EVENT_ICONS: Record<DrivingEventType, string> = {
  HARSH_BRAKE: '🛑',
  HARSH_ACCELERATION: '🚀',
  SHARP_TURN: '↪️',
  AGGRESSIVE_STEERING: '🔄',
  EXCESSIVE_MOVEMENT: '📳',
  PHONE_HANDLING: '📱',
};

export const EVENT_COLORS: Record<DrivingEventType, string> = {
  HARSH_BRAKE: '#F44336',
  HARSH_ACCELERATION: '#FF9800',
  SHARP_TURN: '#FF5722',
  AGGRESSIVE_STEERING: '#E91E63',
  EXCESSIVE_MOVEMENT: '#9C27B0',
  PHONE_HANDLING: '#D32F2F',
};

// ─── Helpers ──────────────────────────────────────────────────────────────────
export function getSafetyRating(score: number): SafetyRating {
  if (score >= 90) return 'Excellent';
  if (score >= 75) return 'Good';
  if (score >= 60) return 'Fair';
  if (score >= 40) return 'Poor';
  return 'Dangerous';
}

export function getScoreColor(score: number): string {
  if (score >= 90) return '#5DB075'; // Soft Mint (Excellent)
  if (score >= 75) return '#FED457'; // Gold (Good)
  if (score >= 60) return '#F8A29D'; // Peach (Fair)
  if (score >= 40) return '#E8376A'; // Rose (Poor)
  return '#BA1247'; // Deep Wine (Dangerous)
}

export function generateEventId(): string {
  return `evt_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;
}
