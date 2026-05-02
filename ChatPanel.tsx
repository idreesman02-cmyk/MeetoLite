import React, { useState, useEffect, useRef } from 'react';
import { Send, X, MessageSquare } from 'lucide-react';
import { Message, User } from '@/types';
import { cn } from '@/lib/utils';

interface ChatPanelProps {
  messages: Message[];
  me: User | null;
  onSendMessage: (text: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

export const ChatPanel: React.FC<ChatPanelProps> = ({ messages, me, onSendMessage, isOpen, onClose }) => {
  const [inputText, setInputText] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputText.trim()) {
      onSendMessage(inputText);
      setInputText('');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="w-80 bg-neutral-900 border-l border-neutral-800 h-full flex flex-col z-40">
      <div className="p-6 border-b border-neutral-800 flex items-center justify-between shadow-sm">
        <h2 className="text-white font-bold text-lg flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-emerald-500" />
          Chat
        </h2>
        <button onClick={onClose} className="text-neutral-500 hover:text-white transition-colors">
          <X className="w-5 h-5" />
        </button>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center p-8 opacity-40">
             <MessageSquare className="w-12 h-12 mb-4" />
             <p className="text-sm">No messages yet. Start the conversation!</p>
          </div>
        )}
        
        {messages.map((msg) => {
          const isMe = msg.senderId === me?.id;
          return (
            <div key={msg.id} className={cn("flex flex-col", isMe ? "items-end" : "items-start")}>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-bold text-neutral-500 truncate max-w-[100px]">
                  {isMe ? "You" : msg.senderName}
                </span>
                <span className="text-[9px] text-neutral-600">
                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
              <div className={cn(
                "px-4 py-2.5 rounded-2xl text-sm max-w-[90%] break-words leading-relaxed shadow-sm",
                isMe ? "bg-emerald-600 text-white rounded-tr-none" : "bg-neutral-800 text-neutral-200 rounded-tl-none"
              )}>
                {msg.text}
              </div>
            </div>
          );
        })}
      </div>

      <div className="p-4 bg-neutral-900 border-t border-neutral-800">
        <form onSubmit={handleSubmit} className="relative">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Type a message..."
            className="w-full bg-neutral-800 text-white rounded-xl pl-4 pr-12 py-3.5 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none transition-all placeholder:text-neutral-600 border border-neutral-700/50"
          />
          <button
            type="submit"
            disabled={!inputText.trim()}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-emerald-500 hover:text-emerald-400 disabled:text-neutral-600 transition-colors"
          >
            <Send className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
};
