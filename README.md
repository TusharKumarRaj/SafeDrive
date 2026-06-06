# SafeDrive

SafeDrive is a mobile safety app built with Expo and React Native. It uses device motion sensors to track driving behavior, detect unsafe events, score each drive, and save a history of past trips.

## Demo Video

- Watch the project demo: https://x.com/tusharcodesio/status/2062620535654420594?s=20

## Key Features

- Live drive monitoring with accelerometer, gyroscope, device motion, and magnetometer data
- Visual drive score and safety rating while driving
- Event timeline for unsafe driving events like harsh braking, sharp turns, and phone handling
- Drive summary screen with score ring, session stats, event penalties, and share support
- Persistent drive history with comparison metrics and clear history support
- Clean tab-based navigation for Drive, History, and Summary screens

## Installation

1. Clone the repository

   ```bash
   git clone <repo-url>
   cd SafeDrive
   ```

2. Install dependencies

   ```bash
   npm install
   ```

3. Start the Expo development server

   ```bash
   npm start
   ```

4. Open the app on your device or simulator

   - `npm run android`
   - `npm run ios`
   - `npm run web`

## Project Structure

- `app/` - Expo Router pages and navigation layout
- `src/app/` - app entry and screen definitions
- `src/components/` - reusable UI components like `EventCard`, `ScoreRing`, and `SensorMonitor`
- `src/context/` - drive state and session management (`DriveContext`)
- `src/engine/` - driving detection logic (`DrivingDetectionEngine`)
- `src/hooks/` - sensor subscription and handling hooks
- `src/types/` - driving event types and scoring rules
- `src/utils/` - formatter helpers and utility functions
- `assets/` - images, icons, and splash resources

## Technologies

- Expo SDK 55
- React Native 0.83
- Expo Router
- Expo Sensors
- TypeScript
- React Navigation bottom tabs
- Expo Linear Gradient
- Haptics and Share APIs

## Available Scripts

- `npm start` - Start the Expo dev server
- `npm run android` - Run on Android device/emulator
- `npm run ios` - Run on iOS simulator/device
- `npm run web` - Run in the browser
- `npm run lint` - Run Expo lint checks

## Notes

- The app requests motion sensor permissions to analyze your driving behavior.
- Drive sessions are tracked in memory and can be cleared from the history screen.
- The summary screen appears after ending a drive, showing score details and event penalties.

## License

This project is private and intended for demonstration and development purposes.
