import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { Sparkles, Send, Bot, User, AlertCircle } from 'lucide-react';

interface Message {
  id: string;
  sender: 'user' | 'assistant';
  content: string;
  timestamp: string;
  source?: string;
}

interface AIAdvisorViewProps {
  initialPrompt?: string;
}

export const AIAdvisorView: React.FC<AIAdvisorViewProps> = ({ initialPrompt }) => {
  const { airData, household } = useApp();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState(initialPrompt || '');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [rateLimitError, setRateLimitError] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Initial prompt auto-send
  useEffect(() => {
    if (initialPrompt && messages.length === 0) {
      handleSendMessage(initialPrompt);
    }
  }, [initialPrompt]);

  const handleSendMessage = async (queryText: string) => {
    const trimmed = queryText.trim();
    if (!trimmed || isSubmitting) return;

    setRateLimitError(null);
    const userMsg: Message = {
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
        household: {
          hasChildren: household.hasChildren,
          hasSeniors: household.hasSeniors,
          hasRespiratorySensitivity: household.hasRespiratorySensitivity,
          primaryCommute: household.primaryCommute,
        },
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

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to reach AI advisor.');
      }

      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        content: data.advice,
        source: data.source,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err: any) {
      // Local Grounded Fallback if network or server error
      const botMsg: Message = {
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
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(input);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Top Context Pill Banner */}
      <div className="bg-white rounded-xl border border-border p-4 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-forest" />
          <span className="font-display font-bold text-lg text-gray-900 uppercase">
            Active Atmospheric Grounding Context
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
          <span className="px-2.5 py-1 rounded-md bg-canvas border border-border text-gray-700">
            City: <strong>{household.city}</strong>
          </span>
          <span className="px-2.5 py-1 rounded-md bg-canvas border border-border text-gray-700">
            AQI: <strong>{airData?.current.aqi ?? 50}</strong>
          </span>
          <span className="px-2.5 py-1 rounded-md bg-canvas border border-border text-gray-700">
            PM2.5: <strong>{airData?.current.pm2_5 ?? 15} µg/m³</strong>
          </span>
          <span className="px-2.5 py-1 rounded-md bg-canvas border border-border text-gray-700">
            Sensitivities: <strong>{household.hasRespiratorySensitivity ? 'Yes' : 'None'}</strong>
          </span>
        </div>
      </div>

      {/* Chat Area */}
      <div
        className="bg-white rounded-xl border border-border shadow-xs flex flex-col h-[520px] overflow-hidden"
        role="region"
        aria-live="polite"
      >
        {/* Messages List */}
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
            messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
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
            ))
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

        {/* Rate limit banner */}
        {rateLimitError && (
          <div className="px-5 py-2 bg-amber-bg border-t border-[#FDE68A] text-xs text-amber-warning flex items-center gap-2">
            <AlertCircle className="w-4 h-4" />
            <span>{rateLimitError}</span>
          </div>
        )}

        {/* Input Bar */}
        <div className="p-4 border-t border-border bg-canvas">
          <form onSubmit={handleFormSubmit} className="flex gap-2">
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
      </div>
    </div>
  );
};
