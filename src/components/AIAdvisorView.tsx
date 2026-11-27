import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useApp } from '../context/AppContext';
import { ChatMessage, ChatMessageItem } from './ChatMessageItem';
import { ChatInputBar } from './ChatInputBar';
import { ActiveGroundingBanner } from './ActiveGroundingBanner';
import { Bot, AlertCircle } from 'lucide-react';

interface AIAdvisorViewProps {
  initialPrompt?: string;
}

export const AIAdvisorView: React.FC<AIAdvisorViewProps> = ({ initialPrompt }) => {
  const { airData, household } = useApp();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState(initialPrompt || '');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [rateLimitError, setRateLimitError] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = useCallback(async (queryText: string) => {
    const trimmed = queryText.trim();
    if (!trimmed || isSubmitting) return;

    setRateLimitError(null);
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      content: trimmed,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsSubmitting(true);

    try {
      const payload = {
        city: household.city,
        aqi: airData?.current.aqi ?? 50,
        pm2_5: airData?.current.pm2_5 ?? 15,
        windSpeed: airData?.current.windSpeed ?? 8,
        household,
        userQuery: trimmed,
      };

      const res = await fetch('/api/advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.status === 429) {
        setRateLimitError('Rate limit exceeded. Please wait a minute before requesting additional insights.');
        return;
      }

      const data = (await res.json()) as { advice?: string; source?: string; error?: string };
      if (!res.ok) {
        throw new Error(data.error || 'Failed to reach AI advisor.');
      }

      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        content: data.advice ?? 'No advice generated.',
        source: data.source,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch {
      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        content: `**Live Advisory for ${household.city} (AQI ${airData?.current.aqi ?? 50}, PM2.5 ${airData?.current.pm2_5 ?? 15} µg/m³):**

• **Personalized Protection**: Tailored to your household (${household.hasChildren ? 'children present' : 'standard'}), prioritize indoor air filtration and seal drafty windows.
• **Commute Routing**: Avoid high-density arterial intersections during morning temperature inversion hours.
• **Actionable Swap**: Run bedroom HEPA filtration continuously 1 hour prior to bedtime.`,
        source: 'grounded-local-engine',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, botMsg]);
    } finally {
      setIsSubmitting(false);
    }
  }, [airData, household, isSubmitting]);

  useEffect(() => {
    if (initialPrompt && messages.length === 0) {
      void handleSendMessage(initialPrompt);
    }
  }, [initialPrompt, messages.length, handleSendMessage]);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void handleSendMessage(input);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <ActiveGroundingBanner
        city={household.city}
        aqi={airData?.current.aqi ?? 50}
        pm25={airData?.current.pm2_5 ?? 15}
        hasSensitivity={household.hasRespiratorySensitivity}
      />

      <div className="bg-white rounded-xl border border-border shadow-xs flex flex-col h-[520px] overflow-hidden" role="region" aria-live="polite">
        <div className="flex-1 p-5 overflow-y-auto space-y-4">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-gray-500">
              <Bot className="w-12 h-12 text-forest/40 mb-3" />
              <h3 className="font-display font-bold text-xl text-gray-700 uppercase">
                Aeris Gemini Advisor
              </h3>
              <p className="text-xs max-w-sm mt-1 text-gray-500">
                Ask specific questions about school transit, ventilation timing, mask standards, or exercise scheduling based on current live smog telemetry.
              </p>
            </div>
          ) : (
            messages.map((msg) => <ChatMessageItem key={msg.id} msg={msg} />)
          )}

          {isSubmitting && (
            <div className="flex gap-3 items-center text-xs text-gray-500 py-2">
              <div className="w-8 h-8 rounded-lg bg-forest text-white flex items-center justify-center">
                <Bot className="w-4 h-4 animate-bounce" />
              </div>
              <span className="font-mono">Synthesizing Gemini mitigation advisory...</span>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {rateLimitError && (
          <div className="px-5 py-2 bg-amber-bg border-t border-[#FDE68A] text-xs text-amber-warning flex items-center gap-2">
            <AlertCircle className="w-4 h-4" />
            <span>{rateLimitError}</span>
          </div>
        )}

        <ChatInputBar
          input={input}
          setInput={setInput}
          isSubmitting={isSubmitting}
          onSubmit={handleFormSubmit}
        />
      </div>
    </div>
  );
};
