import React, { useState } from 'react';
import { useWebRTC } from '@/hooks/useWebRTC';
import { VideoTile } from '@/components/VideoTile';
import { Controls } from '@/components/Controls';
import { ParticipantSidebar } from '@/components/ParticipantSidebar';
import { ChatPanel } from '@/components/ChatPanel';
import { SettingsModal } from '@/components/SettingsModal';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Lock, Wifi, WifiOff, Camera, Mic, Settings2, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface MeetingRoomProps {
  roomId: string;
  name: string;
}

export const MeetingRoom: React.FC<MeetingRoomProps> = ({ roomId, name }) => {
  const [activeTab, setActiveTab] = useState<'participants' | 'chat' | null>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const {
    me,
    participants,
    localStream,
    remoteStreams,
    messages,
    activeSpeakerId,
    isLocked,
    spotlightId,
    mediaError,
    networkStatus,
    availableDevices,
    selectedDevices,
    isJoined,
    join,
    quality,
    toggleMic,
    toggleVideo,
    toggleScreenShare,
    switchDevice,
    refreshDevices,
    changeQuality,
    sendMessage,
    muteAll,
    muteUser,
    stopVideoUser,
    promoteHost,
    kickUser,
    toggleSpotlight,
    toggleLock,
    leaveRoom
  } = useWebRTC(roomId, name);

  const spotlightUser = spotlightId === me?.id ? me : participants.find(p => p.id === spotlightId);
  const otherParticipants = spotlightId 
    ? [me, ...participants].filter(p => p && p.id !== spotlightId)
    : [];

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleTab = (tab: 'participants' | 'chat') => {
    setActiveTab(prev => prev === tab ? null : tab);
  };

  const gridCols = participants.length + 1 <= 1 ? 'grid-cols-1' : 
                   participants.length + 1 <= 2 ? 'grid-cols-1 md:grid-cols-2' :
                   participants.length + 1 <= 4 ? 'grid-cols-2' :
                   participants.length + 1 <= 9 ? 'grid-cols-3' : 'grid-cols-4';

  return (
    <div className="h-screen bg-black flex overflow-hidden font-sans select-none">
      <AnimatePresence>
        {!isJoined && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black flex flex-col items-center justify-center p-6"
          >
            <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left Side: Video Preview */}
              <div className="space-y-6">
                <div className="aspect-video bg-neutral-900 rounded-[2.5rem] overflow-hidden border border-white/5 relative shadow-2xl group">
                   <VideoTile 
                     user={{ id: 'me', name, isMuted: me?.isMuted || false, isVideoOff: me?.isVideoOff || false, isHost: false, isScreenSharing: false }}
                     stream={localStream}
                     isMe
                   />
                   <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3">
                     <button 
                        onClick={() => toggleMic()}
                        className={cn(
                          "p-4 rounded-2xl transition-all active:scale-95 shadow-xl",
                          me?.isMuted ? "bg-red-500 hover:bg-red-600" : "bg-white/10 hover:bg-white/20 backdrop-blur-xl border border-white/5 text-white"
                        )}
                      >
                        {me?.isMuted ? <Mic className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
                      </button>
                      <button 
                        onClick={() => toggleVideo()}
                        className={cn(
                          "p-4 rounded-2xl transition-all active:scale-95 shadow-xl",
                          me?.isVideoOff ? "bg-red-500 hover:bg-red-600" : "bg-white/10 hover:bg-white/20 backdrop-blur-xl border border-white/5 text-white"
                        )}
                      >
                        {me?.isVideoOff ? <Camera className="w-6 h-6" /> : <Camera className="w-6 h-6" />}
                      </button>
                   </div>
                </div>
              </div>

              {/* Right Side: Join Controls */}
              <div className="space-y-8 text-center lg:text-left">
                <div className="space-y-2">
                  <h1 className="text-white text-4xl lg:text-5xl font-black tracking-tight">Ready to join?</h1>
                  <p className="text-neutral-500 text-lg">Check your video and audio before you jump in.</p>
                </div>

                <div className="space-y-4">
                  <button 
                    onClick={join}
                    className="w-full py-5 bg-blue-600 hover:bg-blue-700 text-white rounded-[2rem] text-xl font-bold transition-all shadow-[0_0_40px_rgba(37,99,235,0.3)] transform active:scale-[0.98]"
                  >
                    Join Meeting
                  </button>
                  <button 
            onClick={() => {
              refreshDevices();
              setIsSettingsOpen(true);
            }}
            className="w-full py-5 bg-white/5 hover:bg-white/10 border border-white/5 text-white rounded-[2rem] text-lg font-medium transition-all flex items-center justify-center gap-3"
          >
                    <Settings2 className="w-5 h-5" />
                    Settings
                  </button>
                </div>

                <div className="pt-4 flex items-center justify-center lg:justify-start gap-4">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="w-8 h-8 rounded-full border-2 border-black bg-neutral-800" />
                    ))}
                  </div>
                  <p className="text-neutral-400 text-sm font-medium">
                    {participants.length > 0 ? `${participants.length} others already in the room` : 'You are the first one here'}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex-1 flex flex-col relative">
        {/* Top Indicators/Errors */}
        <div className="absolute top-6 left-6 right-6 z-50 flex flex-col gap-3 pointer-events-none">
          <div className="flex flex-wrap items-center gap-3">
            <div className="bg-neutral-900/40 backdrop-blur-xl border border-white/5 px-3 py-1.5 rounded-xl flex items-center gap-2 shadow-2xl pointer-events-auto">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
              <span className="text-white/90 text-[10px] font-bold tracking-widest uppercase">Live • {roomId}</span>
            </div>
            
            <AnimatePresence>
              {copied && (
                <motion.div 
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="bg-emerald-500/20 backdrop-blur-xl border border-emerald-500/20 px-3 py-1.5 rounded-xl flex items-center gap-2 shadow-xl pointer-events-auto"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400 text-[10px] font-bold uppercase tracking-wider">Copied to clipboard</span>
                </motion.div>
              )}
              {isLocked && (
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="bg-orange-500/20 backdrop-blur-xl border border-orange-500/20 px-3 py-1.5 rounded-xl flex items-center gap-2 shadow-xl pointer-events-auto"
                >
                  <Lock className="w-3.5 h-3.5 text-orange-400" />
                  <span className="text-orange-400 text-[10px] font-bold uppercase tracking-wider">Locked</span>
                </motion.div>
              )}
              {spotlightId && (
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="bg-blue-500/20 backdrop-blur-xl border border-blue-500/20 px-3 py-1.5 rounded-xl flex items-center gap-2 shadow-xl pointer-events-auto"
                >
                  <Shield className="w-3.5 h-3.5 text-blue-400" />
                  <span className="text-blue-400 text-[10px] font-bold uppercase tracking-wider">Spotlight</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <AnimatePresence>
            {networkStatus !== 'connected' && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className={cn(
                  "self-start backdrop-blur-2xl border px-4 py-2.5 rounded-xl flex items-center gap-3 shadow-2xl pointer-events-auto",
                  networkStatus === 'reconnecting' ? "bg-yellow-500/10 border-yellow-500/20 text-yellow-400" : "bg-red-500/10 border-red-500/20 text-red-400"
                )}
              >
                {networkStatus === 'reconnecting' ? <Wifi className="w-4 h-4 animate-pulse" /> : <WifiOff className="w-4 h-4" />}
                <div className="flex flex-col">
                  <span className="text-[11px] font-bold uppercase tracking-tight">
                    {networkStatus === 'reconnecting' ? 'Connection Unstable' : 'Disconnected'}
                  </span>
                  <span className="text-[10px] opacity-70">
                    {networkStatus === 'reconnecting' ? 'Attempting to reconnect...' : 'Check your internet connection.'}
                  </span>
                </div>
              </motion.div>
            )}

            {mediaError && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className={cn(
                  "self-start backdrop-blur-2xl border px-4 py-3 rounded-2xl flex items-center justify-between gap-6 shadow-2xl pointer-events-auto max-w-md",
                  mediaError.type === 'error' ? "bg-red-500/10 border-red-500/20 text-red-400" : 
                  mediaError.type === 'warning' ? "bg-orange-500/10 border-orange-500/20 text-orange-400" :
                  "bg-neutral-900 border-white/10 text-white"
                )}
              >
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "w-2 h-2 rounded-full shrink-0", 
                    mediaError.type === 'error' ? "bg-red-500" : 
                    mediaError.type === 'warning' ? "bg-orange-500" : 
                    "bg-blue-500"
                  )} />
                  <p className="text-xs font-medium leading-relaxed">{mediaError.message}</p>
                </div>
                {mediaError.action && (
                  <button 
                    onClick={mediaError.action.onClick}
                    className={cn(
                      "shrink-0 px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all transform active:scale-95",
                      mediaError.type === 'error' ? "bg-red-500 text-white hover:bg-red-600" : "bg-white/10 text-white hover:bg-white/20"
                    )}
                  >
                    {mediaError.action.label}
                  </button>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Video Grid */}
        <main className="flex-1 p-8 pb-32 overflow-hidden flex items-center justify-center">
          {spotlightId && spotlightUser ? (
             <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               className="w-full h-full flex flex-col lg:flex-row gap-6 max-w-[1600px]"
             >
                {/* Spotlighted User */}
                <div className="flex-[3] relative min-h-0">
                   <VideoTile 
                     user={spotlightUser}
                     stream={spotlightId === me?.id ? localStream : remoteStreams[spotlightId!]}
                     isMe={spotlightId === me?.id}
                     isActiveSpeaker={activeSpeakerId === (spotlightId === me?.id ? 'me' : spotlightId)}
                   />
                </div>
                {/* Side Grid */}
                <div className="flex-1 overflow-y-auto lg:overflow-y-auto pr-2 flex flex-row lg:flex-col gap-4 lg:max-w-xs xl:max-w-md scrollbar-hide">
                  <AnimatePresence>
                    {otherParticipants.map((user) => user && (
                      <motion.div 
                        key={user.id} 
                        layout 
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="w-64 lg:w-full shrink-0"
                      >
                        <VideoTile 
                          user={user}
                          stream={user.id === me?.id ? localStream : remoteStreams[user.id]}
                          isMe={user.id === me?.id}
                          isActiveSpeaker={activeSpeakerId === (user.id === me?.id ? 'me' : user.id)}
                        />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
             </motion.div>
          ) : (
            <motion.div 
              layout
              className={`grid ${gridCols} gap-6 max-w-7xl mx-auto h-full content-center w-full`}
            >
              <AnimatePresence mode="popLayout">
                {me && (
                  <motion.div
                    key="me"
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                  >
                    <VideoTile
                      user={me}
                      stream={localStream}
                      isMe
                      isActiveSpeaker={activeSpeakerId === 'me'}
                    />
                  </motion.div>
                )}
                {participants.map((user) => (
                  <motion.div
                    key={user.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                  >
                    <VideoTile
                      user={user}
                      stream={remoteStreams[user.id]}
                      isActiveSpeaker={activeSpeakerId === user.id}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>

              {participants.length === 0 && (
                  <div className="col-span-full flex flex-col items-center justify-center p-12 text-center space-y-6">
                      <div className="w-20 h-20 bg-neutral-900 rounded-3xl flex items-center justify-center border border-neutral-800 animate-bounce">
                          <Shield className="w-10 h-10 text-emerald-500" />
                      </div>
                      <div className="space-y-2">
                          <h3 className="text-white text-2xl font-bold tracking-tight">You're the only one here</h3>
                          <p className="text-neutral-500 max-w-sm mx-auto leading-relaxed">
                              Invite your team members to join this meeting using the "Invite Link" below.
                          </p>
                      </div>
                  </div>
              )}
            </motion.div>
          )}
        </main>

        <Controls
          isMuted={me?.isMuted || false}
          isVideoOff={me?.isVideoOff || false}
          isScreenSharing={me?.isScreenSharing || false}
          isHost={me?.isHost || false}
          isLocked={isLocked}
          quality={quality}
          onToggleMic={() => toggleMic()}
          onToggleVideo={toggleVideo}
          onToggleScreenShare={toggleScreenShare}
          onChangeQuality={changeQuality}
          onLeave={leaveRoom}
          onCopyLink={handleCopyLink}
          onToggleLock={toggleLock}
          onMuteAll={muteAll}
          participantCount={participants.length + 1}
          toggleSidebar={() => toggleTab('participants')}
          toggleChat={() => toggleTab('chat')}
          onOpenSettings={() => {
            refreshDevices();
            setIsSettingsOpen(true);
          }}
        />
      </div>

      <SettingsModal 
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        availableDevices={availableDevices}
        selectedDevices={selectedDevices}
        onSwitchDevice={switchDevice}
        onRefreshDevices={refreshDevices}
      />

      <ParticipantSidebar
        me={me}
        participants={participants}
        isLocked={isLocked}
        isOpen={activeTab === 'participants'}
        onKick={kickUser}
        onMuteUser={muteUser}
        onStopVideo={stopVideoUser}
        onPromote={promoteHost}
        onSpotlight={toggleSpotlight}
        spotlightId={spotlightId}
      />

      <ChatPanel
        me={me}
        messages={messages}
        onSendMessage={sendMessage}
        isOpen={activeTab === 'chat'}
        onClose={() => setActiveTab(null)}
      />
    </div>
  );
};
