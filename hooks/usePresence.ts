"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { io, Socket } from "socket.io-client";
import { useUserStore } from "@/stores/userStore";
import { useRoomStore } from "@/stores/roomStore";
import type { User, Position, RoomUser } from "@/types";

interface UsePresenceOptions {
  roomId: string;
}

interface UsePresenceReturn {
  isConnected: boolean;
  nearbyUsers: RoomUser[];
  updatePosition: (position: Position) => void;
  setSpeaking: (isSpeaking: boolean) => void;
  setVideoOn: (isVideoOn: boolean) => void;
}

export function usePresence({ roomId }: UsePresenceOptions): UsePresenceReturn {
  const [isConnected, setIsConnected] = useState(false);
  const [nearbyUsers, setNearbyUsers] = useState<RoomUser[]>([]);
  const socketRef = useRef<Socket | null>(null);
  
  const user = useUserStore((state) => state.user);
  const { updateRoomUserPosition, updateRoomUserSpeaking, updateRoomUserVideo } = useRoomStore();

  useEffect(() => {
    if (!user || !roomId) return;

    // Connect to socket server
    const socketUrl = process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:3001";
    socketRef.current = io(socketUrl, {
      query: { userId: user.userId, roomId },
      transports: ["websocket"],
    });

    const socket = socketRef.current;

    socket.on("connect", () => {
      console.log("Presence socket connected");
      setIsConnected(true);
    });

    socket.on("disconnect", () => {
      console.log("Presence socket disconnected");
      setIsConnected(false);
    });

    // Handle user joined
    socket.on("user-joined", (data: { user: RoomUser }) => {
      console.log("User joined:", data.user.userId);
      setNearbyUsers((prev) => [...prev, data.user]);
    });

    // Handle user left
    socket.on("user-left", (data: { userId: string }) => {
      console.log("User left:", data.userId);
      setNearbyUsers((prev) => prev.filter((u) => u.userId !== data.userId));
    });

    // Handle position update
    socket.on("position-update", (data: { userId: string; position: Position }) => {
      updateRoomUserPosition(data.userId, data.position.x, data.position.y);
      setNearbyUsers((prev) =>
        prev.map((u) =>
          u.userId === data.userId
            ? { ...u, positionX: data.position.x, positionY: data.position.y }
            : u
        )
      );
    });

    // Handle speaking update
    socket.on("speaking-update", (data: { userId: string; isSpeaking: boolean }) => {
      updateRoomUserSpeaking(data.userId, data.isSpeaking);
    });

    // Handle video update
    socket.on("video-update", (data: { userId: string; isVideoOn: boolean }) => {
      updateRoomUserVideo(data.userId, data.isVideoOn);
    });

    // Handle room users list
    socket.on("room-users", (data: { users: RoomUser[] }) => {
      setNearbyUsers(data.users);
    });

    return () => {
      socket.disconnect();
    };
  }, [user, roomId, updateRoomUserPosition, updateRoomUserSpeaking, updateRoomUserVideo]);

  const updatePosition = useCallback(
    (position: Position) => {
      if (socketRef.current && user) {
        socketRef.current.emit("position-update", { position });
      }
    },
    [user]
  );

  const setSpeaking = useCallback(
    (isSpeaking: boolean) => {
      if (socketRef.current && user) {
        socketRef.current.emit("speaking-update", { isSpeaking });
      }
    },
    [user]
  );

  const setVideoOn = useCallback(
    (isVideoOn: boolean) => {
      if (socketRef.current && user) {
        socketRef.current.emit("video-update", { isVideoOn });
      }
    },
    [user]
  );

  return {
    isConnected,
    nearbyUsers,
    updatePosition,
    setSpeaking,
    setVideoOn,
  };
}
