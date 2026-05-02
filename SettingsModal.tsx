import React from 'react';
import { X, Camera, Mic, Settings2, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  availableDevices: { audio: MediaDeviceInfo[]; video: MediaDeviceInfo[] };
  selectedDevices: { audioId: string; videoId: string };
  onSwitchDevice: (kind: 'audio' | 'video', deviceId: string) => void;
  onRefreshDevices: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  availableDevices,
  selectedDevices,
  onSwitchDevice,
  onRefreshDevices
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-md bg-neutral-900 border border-white/10 rounded-3xl shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-400">
                  <Settings2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-white font-bold tracking-tight">Media Settings</h3>
                  <p className="text-neutral-500 text-xs">Configure your audio and video devices</p>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-white/5 rounded-xl text-neutral-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-8">
              {/* Camera Selection */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-neutral-300 font-medium text-sm">
                    <Camera className="w-4 h-4 text-emerald-400" />
                    <span>Camera</span>
                  </div>
                </div>
                <div className="space-y-2">
                  {availableDevices.video.length > 0 ? (
                    availableDevices.video.map((device) => (
                      <button
                        key={device.deviceId}
                        onClick={() => onSwitchDevice('video', device.deviceId)}
                        className={cn(
                          "w-full p-3.5 rounded-2xl border text-left transition-all group flex items-center justify-between",
                          selectedDevices.videoId === device.deviceId
                            ? "bg-emerald-500/10 border-emerald-500/50 text-emerald-400"
                            : "bg-white/5 border-transparent text-neutral-400 hover:bg-white/10 hover:text-white"
                        )}
                      >
                        <span className="text-sm font-medium truncate pr-4">{device.label || `Camera ${device.deviceId.slice(0, 5)}`}</span>
                        {selectedDevices.videoId === device.deviceId && (
                          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]" />
                        )}
                      </button>
                    ))
                  ) : (
                    <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400 text-sm">
                      No camera devices found.
                    </div>
                  )}
                </div>
              </div>

              {/* Microphone Selection */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-neutral-300 font-medium text-sm">
                    <Mic className="w-4 h-4 text-blue-400" />
                    <span>Microphone</span>
                  </div>
                </div>
                <div className="space-y-2">
                  {availableDevices.audio.length > 0 ? (
                    availableDevices.audio.map((device) => (
                      <button
                        key={device.deviceId}
                        onClick={() => onSwitchDevice('audio', device.deviceId)}
                        className={cn(
                          "w-full p-3.5 rounded-2xl border text-left transition-all group flex items-center justify-between",
                          selectedDevices.audioId === device.deviceId
                            ? "bg-blue-500/10 border-blue-500/50 text-blue-400"
                            : "bg-white/5 border-transparent text-neutral-400 hover:bg-white/10 hover:text-white"
                        )}
                      >
                        <span className="text-sm font-medium truncate pr-4">{device.label || `Microphone ${device.deviceId.slice(0, 5)}`}</span>
                        {selectedDevices.audioId === device.deviceId && (
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.6)]" />
                        )}
                      </button>
                    ))
                  ) : (
                    <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400 text-sm">
                      No microphone devices found.
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-6 bg-white/5 border-t border-white/5 flex items-center justify-between">
              <button 
                onClick={onRefreshDevices}
                className="flex items-center gap-2 text-neutral-400 hover:text-white text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Refresh Devices
              </button>
              <button 
                onClick={onClose}
                className="px-6 py-2 bg-white text-black rounded-xl text-sm font-bold tracking-tight hover:bg-neutral-200 transition-colors"
              >
                Done
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
