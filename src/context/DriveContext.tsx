/**
 * SafeDrive — Driving Session Context
 *
 * Global state management for driving sessions using React Context.
 * Handles session lifecycle (start, active, end), event accumulation,
 * score calculation, and drive history persistence.
 */

import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useRef,
  useEffect,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  DriveSession,
  DrivingEvent,
  getSafetyRating,
  EventBreakdown,
  DrivingEventType,
  EVENT_LABELS,
  EVENT_ICONS,
  EVENT_PENALTIES,
  EVENT_COLORS,
} from '@/types/driving';
import { DrivingDetectionEngine } from '@/engine/DrivingDetectionEngine';

const HISTORY_STORAGE_KEY = '@safedrive_history';
const MAX_HISTORY_ITEMS = 50;

interface DriveContextValue {
  // Session state
  currentSession: DriveSession | null;
  isActive: boolean;

  // Actions
  startDrive: () => void;
  endDrive: () => void;
  addEvent: (event: DrivingEvent) => void;

  // Computed
  currentScore: number;
  currentEvents: DrivingEvent[];
  elapsedTime: number;
  eventBreakdown: EventBreakdown[];

  // History
  driveHistory: DriveSession[];
  clearHistory: () => void;

  // Detection engine ref (for sensor hooks to call)
  engineRef: React.MutableRefObject<DrivingDetectionEngine | null>;
}

const DriveContext = createContext<DriveContextValue | null>(null);

export function DriveProvider({ children }: { children: React.ReactNode }) {
  const [currentSession, setCurrentSession] = useState<DriveSession | null>(null);
  const [events, setEvents] = useState<DrivingEvent[]>([]);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [driveHistory, setDriveHistory] = useState<DriveSession[]>([]);

  const engineRef = useRef<DrivingDetectionEngine | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startTimeRef = useRef<number>(0);

  // Load history on mount
  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const stored = await AsyncStorage.getItem(HISTORY_STORAGE_KEY);
      if (stored) {
        setDriveHistory(JSON.parse(stored));
      }
    } catch (error) {
      console.warn('Failed to load drive history:', error);
    }
  };

  const saveHistory = async (history: DriveSession[]) => {
    try {
      await AsyncStorage.setItem(
        HISTORY_STORAGE_KEY,
        JSON.stringify(history.slice(0, MAX_HISTORY_ITEMS)),
      );
    } catch (error) {
      console.warn('Failed to save drive history:', error);
    }
  };

  const addEvent = useCallback((event: DrivingEvent) => {
    setEvents((prev) => [...prev, event]);
  }, []);

  const startDrive = useCallback(() => {
    const now = Date.now();
    startTimeRef.current = now;

    const session: DriveSession = {
      id: `drive_${now}`,
      startTime: now,
      endTime: null,
      events: [],
      score: 100,
      rating: 'Excellent',
      duration: 0,
      isActive: true,
    };

    setCurrentSession(session);
    setEvents([]);
    setElapsedTime(0);

    // Create detection engine
    engineRef.current = new DrivingDetectionEngine(addEvent);

    // Start elapsed timer (updates every second for UI display)
    timerRef.current = setInterval(() => {
      setElapsedTime(Date.now() - startTimeRef.current);
    }, 1000);
  }, [addEvent]);

  const endDrive = useCallback(() => {
    if (!currentSession) return;

    // Stop timer
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    const endTime = Date.now();
    const finalScore = DrivingDetectionEngine.calculateScore(events);
    const rating = getSafetyRating(finalScore);

    const completedSession: DriveSession = {
      ...currentSession,
      endTime,
      events: [...events],
      score: finalScore,
      rating,
      duration: endTime - currentSession.startTime,
      isActive: false,
    };

    setCurrentSession(completedSession);

    // Add to history
    const newHistory = [completedSession, ...driveHistory];
    setDriveHistory(newHistory);
    saveHistory(newHistory);

    // Reset engine
    if (engineRef.current) {
      engineRef.current.reset();
    }
  }, [currentSession, events, driveHistory]);

  // Calculate current score in real-time
  const currentScore = DrivingDetectionEngine.calculateScore(events);

  // Build event breakdown
  const eventBreakdown: EventBreakdown[] = (
    [
      'HARSH_BRAKE',
      'HARSH_ACCELERATION',
      'SHARP_TURN',
      'AGGRESSIVE_STEERING',
      'EXCESSIVE_MOVEMENT',
      'PHONE_HANDLING',
    ] as DrivingEventType[]
  )
    .map((type) => {
      const count = events.filter((e) => e.type === type).length;
      return {
        type,
        count,
        label: EVENT_LABELS[type],
        icon: EVENT_ICONS[type],
        totalPenalty: count * Math.abs(EVENT_PENALTIES[type]),
        color: EVENT_COLORS[type],
      };
    })
    .filter((b) => b.count > 0);

  const clearHistory = useCallback(async () => {
    setDriveHistory([]);
    try {
      await AsyncStorage.removeItem(HISTORY_STORAGE_KEY);
    } catch (error) {
      console.warn('Failed to clear history:', error);
    }
  }, []);

  const isActive = currentSession?.isActive ?? false;

  return (
    <DriveContext.Provider
      value={{
        currentSession,
        isActive,
        startDrive,
        endDrive,
        addEvent,
        currentScore,
        currentEvents: events,
        elapsedTime,
        eventBreakdown,
        driveHistory,
        clearHistory,
        engineRef,
      }}
    >
      {children}
    </DriveContext.Provider>
  );
}

export function useDrive(): DriveContextValue {
  const context = useContext(DriveContext);
  if (!context) {
    throw new Error('useDrive must be used within a DriveProvider');
  }
  return context;
}
