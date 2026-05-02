export type VideoQuality = '360p' | '720p' | '1080p';

export interface User {
  id: string;
  name: string;
  isHost: boolean;
  isMuted: boolean;
  isVideoOff: boolean;
  isScreenSharing: boolean;
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  text: string;
  timestamp: number;
}

export interface RoomState {
  roomId: string;
  participants: User[];
  isLocked: boolean;
  spotlightId: string | null;
}

export interface SignalingEvent {
  from: string;
  to: string;
  signal: any;
}
