import { create } from "zustand";
import type { Room, RoomUser, RoomType } from "@/types";

interface RoomState {
  rooms: Room[];
  currentRoom: Room | null;
  roomUsers: RoomUser[];
  isLoading: boolean;
  error: string | null;
  setRooms: (rooms: Room[]) => void;
  setCurrentRoom: (room: Room | null) => void;
  setRoomUsers: (users: RoomUser[]) => void;
  addRoomUser: (user: RoomUser) => void;
  removeRoomUser: (userId: string) => void;
  updateRoomUserPosition: (userId: string, x: number, y: number) => void;
  updateRoomUserSpeaking: (userId: string, isSpeaking: boolean) => void;
  updateRoomUserVideo: (userId: string, isVideoOn: boolean) => void;
  setLoading: (value: boolean) => void;
  setError: (error: string | null) => void;
}

export const useRoomStore = create<RoomState>()((set) => ({
  rooms: [],
  currentRoom: null,
  roomUsers: [],
  isLoading: false,
  error: null,
  setRooms: (rooms) => set({ rooms }),
  setCurrentRoom: (currentRoom) => set({ currentRoom }),
  setRoomUsers: (roomUsers) => set({ roomUsers }),
  addRoomUser: (user) =>
    set((state) => ({ roomUsers: [...state.roomUsers, user] })),
  removeRoomUser: (userId) =>
    set((state) => ({
      roomUsers: state.roomUsers.filter((u) => u.userId !== userId),
    })),
  updateRoomUserPosition: (userId, x, y) =>
    set((state) => ({
      roomUsers: state.roomUsers.map((u) =>
        u.userId === userId ? { ...u, positionX: x, positionY: y } : u
      ),
    })),
  updateRoomUserSpeaking: (userId, isSpeaking) =>
    set((state) => ({
      roomUsers: state.roomUsers.map((u) =>
        u.userId === userId ? { ...u, isSpeaking } : u
      ),
    })),
  updateRoomUserVideo: (userId, isVideoOn) =>
    set((state) => ({
      roomUsers: state.roomUsers.map((u) =>
        u.userId === userId ? { ...u, isVideoOn } : u
      ),
    })),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
}));

// Helper hooks for filtering rooms by type
export const useRoomsByType = (type: RoomType) => {
  return useRoomStore((state) => state.rooms.filter((r) => r.type === type));
};

export const usePublicRooms = () => {
  return useRoomStore((state) => state.rooms.filter((r) => r.isPublic));
};
