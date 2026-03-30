import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { User, UserStatus, ActivityStatus } from "@/types";

interface UserState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  setUser: (user: User | null) => void;
  setAuthenticated: (value: boolean) => void;
  setLoading: (value: boolean) => void;
  updateStatus: (status: UserStatus) => void;
  updateActivityStatus: (status: ActivityStatus) => void;
  setCurrentRoom: (roomId: string | null) => void;
  logout: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoading: true,
      setUser: (user) => set({ user, isAuthenticated: !!user }),
      setAuthenticated: (isAuthenticated) => set({ isAuthenticated }),
      setLoading: (isLoading) => set({ isLoading }),
      updateStatus: (status) =>
        set((state) => ({
          user: state.user ? { ...state.user, status } : null,
        })),
      updateActivityStatus: (activityStatus) =>
        set((state) => ({
          user: state.user ? { ...state.user, activityStatus } : null,
        })),
      setCurrentRoom: (currentRoom) =>
        set((state) => ({
          user: state.user ? { ...state.user, currentRoom: currentRoom || undefined } : null,
        })),
      logout: () => set({ user: null, isAuthenticated: false }),
    }),
    {
      name: "tolti-user-storage",
      partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated }),
    }
  )
);
