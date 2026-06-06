# SafeDrive

SafeDrive is a mobile driving safety monitor built with Expo and React Native. It captures device motion sensor data to detect unsafe driving events in real time, calculate a safety score, and keep a history of completed drives.

## Demo Video



https://github.com/user-attachments/assets/bb02d31f-aa8d-418a-b8cb-8f951ff92f37





## Project Overview

SafeDrive monitors a driving session using the phone's built-in sensors while a drive is active. It tracks live motion data, detects events such as harsh braking, sharp turns, and phone handling, and updates a driving score in real time. When the drive ends, the app shows a summary with score, event breakdown, and an option to share the result.

## Tech Stack

- Expo SDK 55
- React Native 0.83
- Expo Router
- TypeScript
- React Navigation bottom tabs
- Expo Sensors (`Accelerometer`, `Gyroscope`, `DeviceMotion`, `Magnetometer`)
- `@react-native-async-storage/async-storage`
- `expo-linear-gradient`
- `expo-haptics`
- `expo-status-bar`

## Sensors Used

- `Accelerometer` — detects linear acceleration and braking forces
- `Gyroscope` — detects rotation and steering motion
- `DeviceMotion` — provides gravity-free acceleration and rotation rate data for more accurate event detection
- `Magnetometer` — used as supplementary heading data for future enhancements

## Event Detection Strategy

SafeDrive uses a threshold-based algorithm in `src/engine/DrivingDetectionEngine.ts`. The engine processes sensor readings on a 100ms interval and identifies events when values exceed configured thresholds.

Key detection patterns:
- `HARSH_BRAKE` — strong negative acceleration on the Y-axis
- `HARSH_ACCELERATION` — strong positive acceleration on the Y-axis
- `SHARP_TURN` — large lateral force on the X-axis
- `AGGRESSIVE_STEERING` — fast Z-axis rotation from the gyroscope
- `EXCESSIVE_MOVEMENT` — high combined acceleration magnitude
- `PHONE_HANDLING` — high combined gyroscope rotation suggesting the phone is being moved

A cooldown of 3 seconds is applied per event type to prevent duplicate event flooding during a single driving session.

## Threshold Values Chosen

Thresholds are defined in `src/types/driving.ts` under `DEFAULT_THRESHOLDS`.

- `harshBrakeG: 1.5` — harsh brake detected when Y-axis acceleration magnitude exceeds 1.5g
- `harshAccelerationG: 1.3` — harsh acceleration detected when Y-axis acceleration magnitude exceeds 1.3g
- `sharpTurnG: 1.2` — sharp turn detected when X-axis acceleration magnitude exceeds 1.2g
- `aggressiveSteeringRadS: 2.5` — aggressive steering detected when Z-axis gyroscope rotation exceeds 2.5 rad/s
- `excessiveMovementG: 2.0` — excessive movement detected when combined acceleration magnitude exceeds 2.0g
- `phoneHandlingRadS: 3.0` — phone handling detected when combined gyroscope rotation exceeds 3.0 rad/s
- `cooldownMs: 3000` — same event type cannot fire again until after 3 seconds

## Driving Score Calculation Logic

The score is calculated in `DrivingDetectionEngine.calculateScore(events)`:

- Start at `100`
- For each detected event, subtract the event's configured penalty
- Clamp the final score to the range `0` to `100`

Event penalties are defined in `src/types/driving.ts`:

- `HARSH_BRAKE`: -5 points
- `HARSH_ACCELERATION`: -5 points
- `SHARP_TURN`: -3 points
- `AGGRESSIVE_STEERING`: -3 points
- `EXCESSIVE_MOVEMENT`: -2 points
- `PHONE_HANDLING`: -10 points

The app also computes a safety rating from the final score:

- `>= 90`: Excellent
- `>= 75`: Good
- `>= 60`: Fair
- `>= 40`: Poor
- `< 40`: Dangerous

## How to Run Locally

1. Clone the repository:
   ```bash
   git clone <repo-url>
   cd SafeDrive
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the Expo dev server:
   ```bash
   npm start
   ```

4. Open the app on a device or emulator:
   - `npm run android`
   - `npm run ios`
   - `npm run web`

## Assumptions Made

- The phone is mounted or placed in a stable orientation in the vehicle, ideally portrait.
- Accelerometer values include gravity by default, so additional logic assumes the device is roughly level and subtracts `1.0g` from the Z-axis when computing combined magnitude.
- `DeviceMotion` data is used where available to improve detection accuracy with gravity-free acceleration.
- Magnetometer data is currently supplementary and not directly used to generate scoring events.
- Threshold values are calibrated for typical passenger car behavior and may require adjustment for different vehicles, sensor noise profiles, or mounting configurations.
- Drive history is stored locally using AsyncStorage and is limited to the most recent 50 sessions.

## Project Structure

- `src/app/` — screen definitions and summary/dashboard UI
- `src/components/` — reusable visual components like score ring and event timeline
- `src/context/` — drive session state, events, and history management
- `src/engine/` — driving event detection engine and scoring logic
- `src/hooks/` — sensor subscription and availability wrapper
- `src/types/` — driving event definitions, thresholds, and scoring constants
- `src/utils/` — formatting helpers

## License

This repository is private and intended for demonstration and development.
