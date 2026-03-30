export type UserStatus = "online" | "away" | "busy" | "offline";

export type RoomType = "office" | "meeting" | "phone-booth" | "wellness" | "gaming" | "seminar";

export type ActivityStatus = "available" | "in-a-call" | "focusing" | "away" | "do-not-disturb";

export type SeminarStatus = "scheduled" | "live" | "ended";

export type WellnessType = "meditation" | "breathing" | "focus";

export interface User {
  userId: string;
  email: string;
  name: string;
  avatar?: string;
  status: UserStatus;
  currentRoom?: string;
  activityStatus: ActivityStatus;
  createdAt: string;
  lastActive: string;
}

export interface Room {
  roomId: string;
  name: string;
  type: RoomType;
  capacity: number;
  background?: string;
  isPublic: boolean;
  owner: string;
  createdAt: string;
  settings: RoomSettings;
}

export interface RoomSettings {
  audioEnabled: boolean;
  videoEnabled: boolean;
  screenShareEnabled: boolean;
  maxParticipants?: number;
}

export interface RoomUser {
  roomId: string;
  userId: string;
  user?: User;
  positionX: number;
  positionY: number;
  isSpeaking: boolean;
  isVideoOn: boolean;
  joinedAt: string;
}

export interface TimeEntry {
  entryId: string;
  userId: string;
  roomId: string;
  room?: Room;
  startTime: string;
  endTime?: string;
  duration: number;
  activityType: string;
  createdAt: string;
}

export interface Seminar {
  seminarId: string;
  title: string;
  description: string;
  host: string;
  hostUser?: User;
  room: string;
  roomObj?: Room;
  scheduledAt: string;
  duration: number;
  status: SeminarStatus;
  recording?: string;
  attendees: string[];
}

export interface WellnessSession {
  sessionId: string;
  userId: string;
  type: WellnessType;
  startTime: string;
  duration: number;
  completed: boolean;
}

export interface GamingSession {
  sessionId: string;
  gameType: string;
  players: string[];
  scores: Record<string, number>;
  startTime: string;
  endTime?: string;
}

export interface Position {
  x: number;
  y: number;
}

export interface CanvasDimensions {
  width: number;
  height: number;
}

export interface RealtimeMessage {
  type: "presence" | "position" | "audio" | "video" | "chat";
  payload: unknown;
  userId: string;
  timestamp: number;
}

export interface LiveKitToken {
  token: string;
  serverUrl: string;
  roomName: string;
  participantName: string;
}

export interface DashboardStats {
  totalRooms: number;
  totalUsers: number;
  onlineUsers: number;
  todayTimeTracked: number;
}
