/**
 * SafeDrive — Driving Event Detection Engine
 *
 * This module handles real-time sensor data processing and event detection.
 * It implements debounced threshold-based detection with cooldown periods
 * to prevent event flooding while maintaining responsive detection.
 *
 * Performance considerations:
 * - Uses refs for mutable state to avoid re-renders
 * - Sensor update interval set to 100ms (10Hz) for battery efficiency
 * - Cooldown prevents duplicate events within 3s windows
 */

import {
  DrivingEvent,
  DrivingEventType,
  DEFAULT_THRESHOLDS,
  DetectionThresholds,
  EVENT_LABELS,
  EVENT_PENALTIES,
  generateEventId,
} from '@/types/driving';

export class DrivingDetectionEngine {
  private thresholds: DetectionThresholds;
  private lastEventTimestamps: Map<DrivingEventType, number> = new Map();
  private onEventDetected: (event: DrivingEvent) => void;

  constructor(
    onEventDetected: (event: DrivingEvent) => void,
    thresholds: DetectionThresholds = DEFAULT_THRESHOLDS,
  ) {
    this.onEventDetected = onEventDetected;
    this.thresholds = thresholds;
  }

  /**
   * Check if enough time has passed since the last event of this type.
   * This prevents rapid-fire duplicate detections.
   */
  private canEmitEvent(type: DrivingEventType): boolean {
    const lastTimestamp = this.lastEventTimestamps.get(type);
    if (!lastTimestamp) return true;
    return Date.now() - lastTimestamp >= this.thresholds.cooldownMs;
  }

  private emitEvent(type: DrivingEventType, magnitude: number): void {
    if (!this.canEmitEvent(type)) return;

    const severity =
      magnitude > 3.0 ? 'high' : magnitude > 2.0 ? 'medium' : 'low';

    const event: DrivingEvent = {
      id: generateEventId(),
      type,
      timestamp: Date.now(),
      severity,
      magnitude: Math.round(magnitude * 100) / 100,
      description: `${EVENT_LABELS[type]} detected (${magnitude.toFixed(2)}${
        type === 'AGGRESSIVE_STEERING' || type === 'PHONE_HANDLING'
          ? ' rad/s'
          : 'g'
      })`,
    };

    this.lastEventTimestamps.set(type, Date.now());
    this.onEventDetected(event);
  }

  /**
   * Process accelerometer data to detect:
   * - Harsh braking (high deceleration on Y-axis)
   * - Harsh acceleration (high acceleration on Y-axis)
   * - Sharp turns (high lateral force on X-axis)
   * - Excessive movement (high combined magnitude)
   *
   * Accelerometer values are in g-force where 1g ≈ 9.81 m/s²
   * Phone in portrait, Y-axis aligned with direction of travel
   */
  processAccelerometer(x: number, y: number, z: number): void {
    const absX = Math.abs(x);
    const absY = Math.abs(y);

    // Combined magnitude (subtract ~1g for gravity on Z when phone is flat)
    const adjustedZ = Math.abs(z) - 1.0;
    const combinedMag = Math.sqrt(x * x + y * y + adjustedZ * adjustedZ);

    // Harsh braking — strong negative Y acceleration
    if (absY > this.thresholds.harshBrakeG && y < 0) {
      this.emitEvent('HARSH_BRAKE', absY);
    }

    // Harsh acceleration — strong positive Y acceleration
    if (absY > this.thresholds.harshAccelerationG && y > 0) {
      this.emitEvent('HARSH_ACCELERATION', absY);
    }

    // Sharp turn — strong lateral (X-axis) force
    if (absX > this.thresholds.sharpTurnG) {
      this.emitEvent('SHARP_TURN', absX);
    }

    // Excessive movement — overall high magnitude
    if (combinedMag > this.thresholds.excessiveMovementG) {
      this.emitEvent('EXCESSIVE_MOVEMENT', combinedMag);
    }
  }

  /**
   * Process gyroscope data to detect:
   * - Aggressive steering (high rotation around Z-axis)
   * - Phone handling (combined high rotation rates suggesting phone pickup)
   *
   * Gyroscope values are in rad/s
   */
  processGyroscope(x: number, y: number, z: number): void {
    const absZ = Math.abs(z);
    const combinedRotation = Math.sqrt(x * x + y * y + z * z);

    // Aggressive steering — fast Z-axis rotation
    if (absZ > this.thresholds.aggressiveSteeringRadS) {
      this.emitEvent('AGGRESSIVE_STEERING', absZ);
    }

    // Phone handling — combined high rotation (user picking up / moving phone)
    if (combinedRotation > this.thresholds.phoneHandlingRadS) {
      this.emitEvent('PHONE_HANDLING', combinedRotation);
    }
  }

  /**
   * Process DeviceMotion data for enhanced detection.
   * DeviceMotion provides acceleration without gravity, which is more
   * accurate for detecting vehicle dynamics vs. phone orientation changes.
   */
  processDeviceMotion(
    acceleration: { x: number; y: number; z: number } | null,
    rotationRate: { alpha: number; beta: number; gamma: number } | null,
  ): void {
    if (acceleration) {
      // Use acceleration without gravity for more accurate vehicle detection
      this.processAccelerometer(acceleration.x, acceleration.y, acceleration.z);
    }

    if (rotationRate) {
      // Convert from deg/s to rad/s for consistency
      const radX = (rotationRate.beta * Math.PI) / 180;
      const radY = (rotationRate.gamma * Math.PI) / 180;
      const radZ = (rotationRate.alpha * Math.PI) / 180;
      this.processGyroscope(radX, radY, radZ);
    }
  }

  /**
   * Process magnetometer data for heading change detection.
   * Large heading changes can indicate sharp turns when combined
   * with accelerometer data.
   */
  processMagnetometer(_x: number, _y: number, _z: number): void {
    // Magnetometer is used as supplementary data.
    // The heading is calculated from x,y components.
    // Sharp heading changes could reinforce sharp turn detection.
    // For now, this is a placeholder for future enhancement.
  }

  /**
   * Calculate driving score from events.
   * Starts at 100 and deducts based on event penalties.
   * Score is clamped to [0, 100].
   */
  static calculateScore(events: DrivingEvent[]): number {
    let score = 100;
    for (const event of events) {
      score += EVENT_PENALTIES[event.type]; // penalties are negative
    }
    return Math.max(0, Math.min(100, score));
  }

  /** Reset cooldown timestamps — call when starting a new drive */
  reset(): void {
    this.lastEventTimestamps.clear();
  }
}
