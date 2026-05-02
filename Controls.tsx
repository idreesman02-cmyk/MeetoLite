import React from 'react';
import { Mic, MicOff, Video, VideoOff, MonitorUp, PhoneOff, Copy, Shield, ShieldOff, Users, MessageSquare, Settings2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { User, VideoQuality } from '@/types';

interface ControlsProps {
  isMuted: boolean;
  isVideoOff: boolean;
  isScreenSharing: boolean;
  isHost: boolean;
  isLocked: boolean;
  quality: VideoQuality;
  onToggleMic: () => void;
  onToggleVideo: () => void;
  onToggleScreenShare: () => void;
  onChangeQuality: (q: VideoQuality) => void;
  onLeave: () => void;
  onCopyLink: () => void;
  onToggleLock?: () => void;
  onMuteAll?: () => void;
  participantCount: number;
  toggleSidebar: () => void;
  toggleChat: () => void;
  onOpenSettings: () => void;
}

export const Controls: React.FC<ControlsProps> = ({
  isMuted,
  isVideoOff,
  isScreenSharing,
  isHost,
  isLocked,
  quality,
  onToggleMic,
  onToggleVideo,
  onToggleScreenShare,
  onChangeQuality,
  onLeave,
  onCopyLink,
  onToggleLock,
  onMuteAll,
  participantCount,
  toggleSidebar,
  toggleChat,
  onOpenSettings
}) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 h-20 bg-neutral-900 border-t border-neutral-800 flex items-center justify-between px-6 z-50">
      <div className="flex items-center gap-4 text-white/70 text-sm font-medium">
        <button 
          onClick={onCopyLink}
          className="flex items-center gap-2 hover:bg-neutral-800 px-3 py-2 rounded-lg transition-colors"
        >
          <Copy className="w-4 h-4" />
          <span className="hidden sm:inline">Invite Link</span>
        </button>

        <div className="flex items-center bg-neutral-800 rounded-xl px-2 gap-2 border border-white/5">
          <Settings2 className="w-3.5 h-3.5 text-neutral-500" />
          <select 
            value={quality}
            onChange={(e) => onChangeQuality(e.target.value as VideoQuality)}
            className="bg-transparent border-none rounded-lg text-xs py-2 focus:ring-0 outline-none cursor-pointer text-white/90 font-bold pr-2"
          >
            <option value="360p" className="bg-neutral-900">360p (SD)</option>
            <option value="720p" className="bg-neutral-900">720p (HD)</option>
            <option value="1080p" className="bg-neutral-900">1080p (FHD)</option>
          </select>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={onToggleMic}
          className={cn(
            "p-3 rounded-full transition-all duration-200",
            isMuted ? "bg-red-500 hover:bg-red-600" : "bg-neutral-800 hover:bg-neutral-700"
          )}
        >
          {isMuted ? <MicOff className="w-5 h-5 text-white" /> : <Mic className="w-5 h-5 text-white" />}
        </button>

        <button
          onClick={onToggleVideo}
          className={cn(
            "p-3 rounded-full transition-all duration-200",
            isVideoOff ? "bg-red-500 hover:bg-red-600" : "bg-neutral-800 hover:bg-neutral-700"
          )}
        >
          {isVideoOff ? <VideoOff className="w-5 h-5 text-white" /> : <Video className="w-5 h-5 text-white" />}
        </button>

        <button
          onClick={onToggleScreenShare}
          className={cn(
            "p-3 rounded-full transition-all duration-200",
            isScreenSharing ? "bg-emerald-500" : "bg-neutral-800 hover:bg-neutral-700"
          )}
        >
          <MonitorUp className="w-5 h-5 text-white" />
        </button>

        {isHost && (
          <>
            <button
              onClick={onMuteAll}
              className="p-3 rounded-full bg-neutral-800 hover:bg-neutral-700 transition-all duration-200"
              title="Mute All"
            >
              <MicOff className="w-5 h-5 text-neutral-400" />
            </button>
            <button
              onClick={onToggleLock}
              className={cn(
                "p-3 rounded-full transition-all duration-200",
                isLocked ? "bg-orange-500" : "bg-neutral-800 hover:bg-neutral-700"
              )}
              title={isLocked ? "Unlock Room" : "Lock Room"}
            >
              {isLocked ? <ShieldOff className="w-5 h-5 text-white" /> : <Shield className="w-5 h-5 text-white" />}
            </button>
          </>
        )}

        <button
          onClick={onLeave}
          className="ml-4 p-3 rounded-xl bg-red-600 hover:bg-red-700 px-6 font-semibold text-white flex items-center gap-2 transition-all"
        >
          <PhoneOff className="w-5 h-5" />
          <span className="hidden sm:inline">End Meeting</span>
        </button>
      </div>

      <div className="flex items-center gap-2">
        <button 
          onClick={onOpenSettings}
          className="p-3 rounded-full bg-neutral-800 hover:bg-neutral-700 text-white transition-all duration-200"
          title="Settings"
        >
          <Settings2 className="w-5 h-5" />
        </button>
        <button 
          onClick={toggleChat}
          className="flex items-center gap-2 bg-neutral-800 hover:bg-neutral-700 px-4 py-2 rounded-lg text-white transition-colors"
        >
          <MessageSquare className="w-4 h-4" />
          <span className="hidden sm:inline">Chat</span>
        </button>
        <button 
          onClick={toggleSidebar}
          className="flex items-center gap-2 bg-neutral-800 hover:bg-neutral-700 px-4 py-2 rounded-lg text-white transition-colors"
        >
          <Users className="w-4 h-4" />
          <span>{participantCount}</span>
        </button>
      </div>
    </div>
  );
};
