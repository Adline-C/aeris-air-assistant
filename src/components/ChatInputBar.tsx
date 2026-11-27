import React from 'react';
import { Send } from 'lucide-react';

interface ChatInputBarProps {
  input: string;
  setInput: (val: string) => void;
  isSubmitting: boolean;
  onSubmit: (e: React.FormEvent) => void;
}

export const ChatInputBar: React.FC<ChatInputBarProps> = ({
  input,
  setInput,
  isSubmitting,
  onSubmit,
}) => {
  return (
    <div className="p-4 border-t border-border bg-canvas">
      <form onSubmit={onSubmit} className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask for custom recommendations..."
          disabled={isSubmitting}
          className="flex-1 px-4 py-2.5 text-xs sm:text-sm bg-white border border-border rounded-lg text-gray-800 focus:outline-none focus:ring-1 focus:ring-forest focus:border-forest disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={isSubmitting || !input.trim()}
          aria-label="Send query to Aeris Advisor"
          className="px-5 py-2.5 bg-forest hover:bg-forest-light text-white rounded-lg text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors disabled:opacity-50 shadow-xs"
        >
          <span>Ask</span>
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
};
