import { useState, useEffect, useCallback, useRef } from "react";
import type { LiveKitToken } from "@/types";

interface UseLiveKitOptions {
  roomName: string;
  participantName: string;
  participantIdentity: string;
  audioEnabled?: boolean;
  videoEnabled?: boolean;
}

interface UseLiveKitReturn {
  room: unknown | null;
  isConnecting: boolean;
  error: string | null;
  isAudioEnabled: boolean;
  isVideoEnabled: boolean;
  connect: () => Promise<void>;
  disconnect: () => void;
  toggleAudio: () => void;
  toggleVideo: () => void;
  startScreenShare: () => Promise<void>;
  stopScreenShare: () => void;
}

export function useLiveKit({
  roomName,
  participantName,
  participantIdentity,
  audioEnabled = false,
  videoEnabled = false,
}: UseLiveKitOptions): UseLiveKitReturn {
  const [room, setRoom] = useState<unknown | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isAudioEnabled, setIsAudioEnabled] = useState(audioEnabled);
  const [isVideoEnabled, setIsVideoEnabled] = useState(videoEnabled);

  const connect = useCallback(async () => {
    setIsConnecting(true);
    setError(null);

    try {
      // Get token from our API
      const response = await fetch("/api/livekit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          roomName,
          participantName,
          participantIdentity,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to get LiveKit token");
      }

      const data: LiveKitToken = await response.json();

      // In production, use LiveKit to connect:
      // import { Room } from "livekit-client";
      // const newRoom = new Room();
      // await newRoom.connect(data.serverUrl, data.token);
      
      console.log("Would connect to:", data.roomName);
      setRoom({ connected: true });
    } catch (err) {
      console.error("LiveKit connection error:", err);
      setError(err instanceof Error ? err.message : "Connection failed");
    } finally {
      setIsConnecting(false);
    }
  }, [roomName, participantName, participantIdentity]);

  const disconnect = useCallback(() => {
    setRoom(null);
  }, []);

  const toggleAudio = useCallback(() => {
    setIsAudioEnabled(!isAudioEnabled);
  }, [isAudioEnabled]);

  const toggleVideo = useCallback(() => {
    setIsVideoEnabled(!isVideoEnabled);
  }, [isVideoEnabled]);

  const startScreenShare = useCallback(async () => {
    console.log("Screen share started");
  }, []);

  const stopScreenShare = useCallback(() => {
    console.log("Screen share stopped");
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      setRoom(null);
    };
  }, []);

  return {
    room,
    isConnecting,
    error,
    isAudioEnabled,
    isVideoEnabled,
    connect,
    disconnect,
    toggleAudio,
    toggleVideo,
    startScreenShare,
    stopScreenShare,
  };
}
