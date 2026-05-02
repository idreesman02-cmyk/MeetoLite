import React from 'react';
import { User } from '@/types';
import { Shield, Crown, MicOff, MoreVertical, UserMinus, VideoOff, Maximize2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SidebarProps {
  me: User | null;
  participants: User[];
  isLocked: boolean;
  spotlightId: string | null;
  onKick?: (id: string) => void;
  onMuteUser?: (id: string) => void;
  onStopVideo?: (id: string) => void;
  onPromote?: (id: string) => void;
  onSpotlight?: (id: string | null) => void;
  isOpen: boolean;
}

export const ParticipantSidebar: React.FC<SidebarProps> = ({ 
  me, 
  participants, 
  isLocked, 
  spotlightId,
  onKick, 
  onMuteUser,
  onStopVideo,
  onPromote,
  onSpotlight,
  isOpen 
}) => {
  if (!isOpen) return null;

  return (
    <div className="w-80 bg-neutral-900 border-l border-neutral-800 h-full flex flex-col z-40">
      <div className="p-6 border-bottom border-neutral-800 flex items-center justify-between">
        <h2 className="text-white font-bold text-lg flex items-center gap-2">
          Participants
          <span className="bg-neutral-800 px-2 py-0.5 rounded text-sm text-neutral-400">
            {participants.length + 1}
          </span>
        </h2>
        {isLocked && <Shield className="w-4 h-4 text-orange-500" />}
      </div>

      <div className="flex-1 overflow-y-auto px-4">
        <div className="space-y-1">
          {/* Me */}
          {me && (
             <div className="flex items-center justify-between p-3 rounded-xl hover:bg-neutral-800/50 group transition-colors">
             <div className="flex items-center gap-3">
               <div className="w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center text-white font-bold">
                 {me.name.charAt(0).toUpperCase()}
               </div>
               <div>
                  <div className="text-white text-sm font-semibold flex items-center gap-1">
                    {me.name} (Me)
                    {me.isHost && <Crown className="w-3 h-3 text-yellow-500" />}
                  </div>
                  <div className="text-white/40 text-xs mt-0.5">Connected</div>
               </div>
             </div>
             <div className="flex items-center gap-1.5">
                {me.isHost && (
                  <button 
                    onClick={() => onSpotlight?.(me.id)}
                    className={cn(
                      "p-1.5 rounded-md transition-colors opacity-0 group-hover:opacity-100",
                      spotlightId === me.id ? "bg-emerald-500 text-white opacity-100" : "hover:bg-neutral-800 text-neutral-400 hover:text-white"
                    )}
                    title={spotlightId === me.id ? "Remove spotlight" : "Spotlight for all"}
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                )}
                {me.isMuted && <MicOff className="w-3.5 h-3.5 text-red-500" />}
             </div>
           </div>
          )}

          {/* Others */}
          {participants.map(user => (
            <div key={user.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-neutral-800/50 group transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-neutral-700 flex items-center justify-center text-white font-bold">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div>
                   <div className="text-white text-sm font-semibold flex items-center gap-1">
                     {user.name}
                     {user.isHost && <Crown className="w-3 h-3 text-yellow-500" />}
                   </div>
                   <div className="text-white/40 text-xs mt-0.5">Full Member</div>
                </div>
              </div>
              
              <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                {user.isMuted ? (
                  <MicOff className="w-3.5 h-3.5 text-red-500 mr-2" />
                ) : (
                  me?.isHost && !user.isHost && (
                    <button 
                      onClick={() => onMuteUser?.(user.id)}
                      className="p-1.5 hover:bg-neutral-800 rounded-md text-neutral-400 hover:text-white transition-colors"
                      title="Mute for all"
                    >
                      <MicOff className="w-4 h-4" />
                    </button>
                  )
                )}

                {me?.isHost && (
                  <button 
                    onClick={() => onSpotlight?.(user.id)}
                    className={cn(
                      "p-1.5 rounded-md transition-colors",
                      spotlightId === user.id ? "bg-emerald-500 text-white" : "hover:bg-neutral-800 text-neutral-400 hover:text-white"
                    )}
                    title={spotlightId === user.id ? "Remove spotlight" : "Spotlight for all"}
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                )}

                {me?.isHost && !user.isHost && (
                  <>
                    <button 
                      onClick={() => onStopVideo?.(user.id)}
                      className="p-1.5 hover:bg-neutral-800 rounded-md text-neutral-400 hover:text-white transition-colors"
                      title="Stop video for all"
                    >
                      <VideoOff className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => onPromote?.(user.id)}
                      className="p-1.5 hover:bg-neutral-800 rounded-md text-neutral-400 hover:text-yellow-500 transition-colors"
                      title="Promote to host"
                    >
                      <Crown className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => onKick?.(user.id)}
                      className="p-1.5 hover:bg-red-500/20 rounded-md text-neutral-500 hover:text-red-500 transition-colors"
                      title="Kick user"
                    >
                      <UserMinus className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="p-6 bg-neutral-900 border-t border-neutral-800">
        <div className="bg-neutral-800/50 p-4 rounded-2xl flex items-center gap-3">
           <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]" />
           <p className="text-white/60 text-xs leading-relaxed italic">
             Encrypted connection via WebRTC SFU-style signaling.
           </p>
        </div>
      </div>
    </div>
  );
};
