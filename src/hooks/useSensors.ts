/**
 * SafeDrive — useSensors Hook
 *
 * Manages all sensor subscriptions with a single hook.
 * Optimized for battery efficiency:
 * - 100ms update interval (10Hz) — sufficient for driving event detection
 * - Sensors only active during driving sessions
 * - Proper cleanup on unmount
 */

import { useEffect, useRef, useCallback, useState } from 'react';
import {
  Accelerometer,
  Gyroscope,
  DeviceMotion,
  Magnetometer,
} from 'expo-sensors';

/** Sensor update interval in ms — 10Hz is battery-efficient and sufficient for driving */
const SENSOR_INTERVAL_MS = 100;

export interface SensorData {
  accelerometer: { x: number; y: number; z: number };
  gyroscope: { x: number; y: number; z: number };
  deviceMotion: {
    acceleration: { x: number; y: number; z: number } | null;
    accelerationIncludingGravity: { x: number; y: number; z: number };
    rotationRate: { alpha: number; beta: number; gamma: number } | null;
    rotation: { alpha: number; beta: number; gamma: number } | null;
    orientation: number;
  } | null;
  magnetometer: { x: number; y: number; z: number } | null;
}

export interface SensorAvailability {
  accelerometer: boolean | null;
  gyroscope: boolean | null;
  deviceMotion: boolean | null;
  magnetometer: boolean | null;
}

interface UseSensorsOptions {
  onAccelerometer?: (data: { x: number; y: number; z: number }) => void;
  onGyroscope?: (data: { x: number; y: number; z: number }) => void;
  onDeviceMotion?: (data: NonNullable<SensorData['deviceMotion']>) => void;
  onMagnetometer?: (data: { x: number; y: number; z: number }) => void;
}

export function useSensors(
  isActive: boolean,
  options: UseSensorsOptions = {},
) {
  const [availability, setAvailability] = useState<SensorAvailability>({
    accelerometer: null,
    gyroscope: null,
    deviceMotion: null,
    magnetometer: null,
  });

  const [sensorData, setSensorData] = useState<SensorData>({
    accelerometer: { x: 0, y: 0, z: 0 },
    gyroscope: { x: 0, y: 0, z: 0 },
    deviceMotion: null,
    magnetometer: null,
  });

  // Use refs for callbacks to avoid re-subscribing on every render
  const callbacksRef = useRef(options);
  callbacksRef.current = options;

  // Check sensor availability on mount
  useEffect(() => {
    let mounted = true;

    async function checkAvailability() {
      const [accel, gyro, motion, mag] = await Promise.all([
        Accelerometer.isAvailableAsync().catch(() => false),
        Gyroscope.isAvailableAsync().catch(() => false),
        DeviceMotion.isAvailableAsync().catch(() => false),
        Magnetometer.isAvailableAsync().catch(() => false),
      ]);

      if (mounted) {
        setAvailability({
          accelerometer: accel,
          gyroscope: gyro,
          deviceMotion: motion,
          magnetometer: mag,
        });
      }
    }

    checkAvailability();
    return () => { mounted = false; };
  }, []);

  // Subscribe/unsubscribe based on isActive flag
  useEffect(() => {
    if (!isActive) return;

    const subscriptions: { remove: () => void }[] = [];

    // Set update intervals
    Accelerometer.setUpdateInterval(SENSOR_INTERVAL_MS);
    Gyroscope.setUpdateInterval(SENSOR_INTERVAL_MS);
    DeviceMotion.setUpdateInterval(SENSOR_INTERVAL_MS);
    Magnetometer.setUpdateInterval(SENSOR_INTERVAL_MS);

    // Accelerometer
    if (availability.accelerometer) {
      const sub = Accelerometer.addListener((data) => {
        setSensorData((prev) => ({ ...prev, accelerometer: data }));
        callbacksRef.current.onAccelerometer?.(data);
      });
      subscriptions.push(sub);
    }

    // Gyroscope
    if (availability.gyroscope) {
      const sub = Gyroscope.addListener((data) => {
        setSensorData((prev) => ({ ...prev, gyroscope: data }));
        callbacksRef.current.onGyroscope?.(data);
      });
      subscriptions.push(sub);
    }

    // DeviceMotion
    if (availability.deviceMotion) {
      const sub = DeviceMotion.addListener((data) => {
        const motionData = {
          acceleration: data.acceleration,
          accelerationIncludingGravity: data.accelerationIncludingGravity,
          rotationRate: data.rotationRate,
          rotation: data.rotation,
          orientation: data.orientation,
        };
        setSensorData((prev) => ({ ...prev, deviceMotion: motionData }));
        callbacksRef.current.onDeviceMotion?.(motionData as NonNullable<SensorData['deviceMotion']>);
      });
      subscriptions.push(sub);
    }

    // Magnetometer (optional)
    if (availability.magnetometer) {
      const sub = Magnetometer.addListener((data) => {
        setSensorData((prev) => ({ ...prev, magnetometer: data }));
        callbacksRef.current.onMagnetometer?.(data);
      });
      subscriptions.push(sub);
    }

    return () => {
      subscriptions.forEach((sub) => sub.remove());
    };
  }, [isActive, availability]);

  return { sensorData, availability };
}
