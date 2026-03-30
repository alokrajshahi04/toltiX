import { create } from "zustand";
import type { TimeEntry } from "@/types";

interface TimeTrackingState {
  currentEntry: TimeEntry | null;
  entries: TimeEntry[];
  isTracking: boolean;
  todayTotal: number;
  weekData: { day: string; hours: number }[];
  setCurrentEntry: (entry: TimeEntry | null) => void;
  setEntries: (entries: TimeEntry[]) => void;
  addEntry: (entry: TimeEntry) => void;
  updateEntry: (entryId: string, updates: Partial<TimeEntry>) => void;
  startTracking: (roomId: string, activityType: string) => void;
  stopTracking: () => void;
  setTodayTotal: (total: number) => void;
  setWeekData: (data: { day: string; hours: number }[]) => void;
}

export const useTimeTrackingStore = create<TimeTrackingState>()((set, get) => ({
  currentEntry: null,
  entries: [],
  isTracking: false,
  todayTotal: 0,
  weekData: [],
  setCurrentEntry: (currentEntry) => set({ currentEntry }),
  setEntries: (entries) => set({ entries }),
  addEntry: (entry) =>
    set((state) => ({ entries: [entry, ...state.entries] })),
  updateEntry: (entryId, updates) =>
    set((state) => ({
      entries: state.entries.map((e) =>
        e.entryId === entryId ? { ...e, ...updates } : e
      ),
      currentEntry:
        state.currentEntry?.entryId === entryId
          ? { ...state.currentEntry, ...updates }
          : state.currentEntry,
    })),
  startTracking: (roomId, activityType) => {
    const entry: TimeEntry = {
      entryId: `entry-${Date.now()}`,
      userId: "",
      roomId,
      startTime: new Date().toISOString(),
      duration: 0,
      activityType,
      createdAt: new Date().toISOString(),
    };
    set({ currentEntry: entry, isTracking: true });
  },
  stopTracking: () => {
    const { currentEntry } = get();
    if (currentEntry) {
      const endTime = new Date().toISOString();
      const start = new Date(currentEntry.startTime).getTime();
      const end = new Date(endTime).getTime();
      const duration = Math.floor((end - start) / 1000);
      
      const completedEntry: TimeEntry = {
        ...currentEntry,
        endTime,
        duration,
      };
      
      set((state) => ({
        currentEntry: null,
        isTracking: false,
        entries: [completedEntry, ...state.entries],
        todayTotal: state.todayTotal + duration,
      }));
    }
  },
  setTodayTotal: (todayTotal) => set({ todayTotal }),
  setWeekData: (weekData) => set({ weekData }),
}));
