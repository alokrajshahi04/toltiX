import { create } from "zustand";
import type { User } from "@/types";

interface PresenceState {
  onlineUsers: Map<string, User>;
  nearbyUsers: string[];
  setOnlineUsers: (users: User[]) => void;
  addOnlineUser: (user: User) => void;
  removeOnlineUser: (userId: string) => void;
  updateUserStatus: (userId: string, status: User["status"]) => void;
  updateUserPosition: (userId: string, roomId: string | null) => void;
  setNearbyUsers: (userIds: string[]) => void;
  getOnlineUsersArray: () => User[];
}

export const usePresenceStore = create<PresenceState>()((set, get) => ({
  onlineUsers: new Map(),
  nearbyUsers: [],
  setOnlineUsers: (users) => {
    const map = new Map<string, User>();
    users.forEach((user) => map.set(user.userId, user));
    set({ onlineUsers: map });
  },
  addOnlineUser: (user) =>
    set((state) => {
      const newMap = new Map(state.onlineUsers);
      newMap.set(user.userId, user);
      return { onlineUsers: newMap };
    }),
  removeOnlineUser: (userId) =>
    set((state) => {
      const newMap = new Map(state.onlineUsers);
      newMap.delete(userId);
      return { onlineUsers: newMap };
    }),
  updateUserStatus: (userId, status) =>
    set((state) => {
      const newMap = new Map(state.onlineUsers);
      const user = newMap.get(userId);
      if (user) {
        newMap.set(userId, { ...user, status });
      }
      return { onlineUsers: newMap };
    }),
  updateUserPosition: (userId, roomId) =>
    set((state) => {
      const newMap = new Map(state.onlineUsers);
      const user = newMap.get(userId);
      if (user) {
        newMap.set(userId, { ...user, currentRoom: roomId || undefined });
      }
      return { onlineUsers: newMap };
    }),
  setNearbyUsers: (nearbyUsers) => set({ nearbyUsers }),
  getOnlineUsersArray: () => Array.from(get().onlineUsers.values()),
}));
