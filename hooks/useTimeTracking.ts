"use client";

import { useState, useEffect, useCallback } from "react";
import { useTimeTrackingStore } from "@/stores/timeTrackingStore";
import type { TimeEntry } from "@/types";
import { generateId } from "@/lib/utils";

interface UseTimeTrackingOptions {
  roomId: string;
  autoStart?: boolean;
}

interface UseTimeTrackingReturn {
  isTracking: boolean;
  currentEntry: TimeEntry | null;
  elapsedTime: number;
  startTracking: (activityType?: string) => void;
  stopTracking: () => Promise<void>;
}

export function useTimeTracking({
  roomId,
  autoStart = false,
}: UseTimeTrackingOptions): UseTimeTrackingReturn {
  const {
    currentEntry,
    isTracking: storeIsTracking,
    startTracking: storeStartTracking,
    stopTracking: storeStopTracking,
    updateEntry,
  } = useTimeTrackingStore();

  const [elapsedTime, setElapsedTime] = useState(0);

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (storeIsTracking && currentEntry) {
      interval = setInterval(() => {
        const start = new Date(currentEntry.startTime).getTime();
        const now = Date.now();
        const elapsed = Math.floor((now - start) / 1000);
        setElapsedTime(elapsed);
      }, 1000);
    } else {
      setElapsedTime(0);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [storeIsTracking, currentEntry]);

  // Auto-start if enabled
  useEffect(() => {
    if (autoStart && !storeIsTracking && roomId) {
      startTracking();
    }
  }, [autoStart, roomId]);

  const startTracking = useCallback(
    (activityType = "working") => {
      if (!roomId) return;
      storeStartTracking(roomId, activityType);
    },
    [roomId, storeStartTracking]
  );

  const stopTracking = useCallback(async () => {
    storeStopTracking();
    
    // In production, save to Appwrite
    // try {
    //   await appwrite.databases.createDocument(...)
    // } catch (error) {
    //   console.error("Failed to save time entry:", error)
    // }
  }, [storeStopTracking]);

  return {
    isTracking: storeIsTracking,
    currentEntry,
    elapsedTime,
    startTracking,
    stopTracking,
  };
}
