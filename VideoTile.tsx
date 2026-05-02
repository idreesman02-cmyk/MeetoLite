import React, { useEffect, useRef } from 'react';
import { MicOff, Crown, Volume2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { User } from '@/types';
import { motion, AnimatePresence } from 'motion/react';

interface VideoTileProps {
  user: User;
  stream: MediaStream | null;
  isMe?: boolean;
  isActiveSpeaker?: boolean;
}

export const VideoTile: React.FC<VideoTileProps> = ({ user, stream, isMe, isActiveSpeaker }) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
    }
  }, [stream]);

  return (
    <div className={cn(
      "relative aspect-video bg-neutral-800 rounded-2xl overflow-hidden shadow-2xl transition-all duration-500",
      isActiveSpeaker 
        ? "ring-4 ring-emerald-500/50 scale-[1.02] z-10 shadow-[0_0_30px_rgba(16,185,129,0.3)]" 
        : "ring-1 ring-white/10"
    )}>
      {user.isVideoOff ? (
        <div className="absolute inset-0 flex items-center justify-center bg-neutral-900">
          <div className="w-24 h-24 rounded-full bg-neutral-800 flex items-center justify-center text-3xl font-bold text-white border-2 border-neutral-700">
            {user.name.charAt(0).toUpperCase()}
          </div>
        </div>
      ) : (
        <video
          ref={videoRef}
          autoPlay
          muted={isMe}
          playsInline
          className={cn(
            "w-full h-full object-cover",
            isMe && "scale-x-[-1]" // Mirror local video
          )}
        />
      )}

      {/* Info Overlay */}
      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between z-20 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 bg-black/60 backdrop-blur-md rounded-lg border border-white/10">
          {user.isHost && <Crown className="w-3.5 h-3.5 text-yellow-500" />}
          <span className="text-white text-xs font-semibold truncate max-w-[120px]">
            {user.name} {isMe && "(You)"}
          </span>
          {user.isMuted && <MicOff className="w-3.5 h-3.5 text-red-400" />}
        </div>

        <AnimatePresence>
          {isActiveSpeaker && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, x: 10 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.8, x: 10 }}
              className="px-2 py-1 bg-emerald-500 rounded-md flex items-center gap-1.5 shadow-lg"
            >
              <div className="flex items-end gap-[2px] h-3">
                {[1, 2, 3].map((i) => (
                  <motion.div
                    key={i}
                    animate={{ height: ["20%", "100%", "20%"] }}
                    transition={{ 
                      repeat: Infinity, 
                      duration: 0.5, 
                      delay: i * 0.1,
                      ease: "easeInOut"
                    }}
                    className="w-[2px] bg-white rounded-full"
                  />
                ))}
              </div>
              <span className="text-[10px] font-bold text-white uppercase tracking-wider">Speaking</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Active speaker glow overlay */}
      {isActiveSpeaker && (
        <div className="absolute inset-0 pointer-events-none border-2 border-emerald-500/30 rounded-2xl animate-pulse" />
      )}
    </div>
  );
};
