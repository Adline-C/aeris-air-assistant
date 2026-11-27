import React from 'react';
import { Bot, User } from 'lucide-react';

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  content: string;
  timestamp: string;
  source?: string;
}

interface ChatMessageItemProps {
  msg: ChatMessage;
}

export const ChatMessageItem: React.FC<ChatMessageItemProps> = ({ msg }) => {
  return (
    <div className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
      {msg.sender === 'assistant' && (
        <div className="w-8 h-8 rounded-lg bg-forest text-white flex items-center justify-center flex-shrink-0 mt-0.5">
          <Bot className="w-4 h-4" />
        </div>
      )}

      <div
        className={`max-w-[85%] sm:max-w-[75%] rounded-xl p-4 text-xs sm:text-sm leading-relaxed ${
          msg.sender === 'user'
            ? 'bg-forest text-white font-medium'
            : 'bg-canvas border border-border text-gray-800'
        }`}
      >
        <div className="whitespace-pre-wrap">{msg.content}</div>
        <div
          className={`mt-2 text-[10px] font-mono flex items-center justify-between gap-4 ${
            msg.sender === 'user' ? 'text-white/70' : 'text-gray-400'
          }`}
        >
          <span>{msg.timestamp}</span>
          {msg.source && <span className="uppercase">via {msg.source}</span>}
        </div>
      </div>

      {msg.sender === 'user' && (
        <div className="w-8 h-8 rounded-lg bg-gray-200 text-gray-700 flex items-center justify-center flex-shrink-0 mt-0.5">
          <User className="w-4 h-4" />
        </div>
      )}
    </div>
  );
};
