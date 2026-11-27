import React, { useState } from 'react';
import { ROOM_GUIDE_DATA, RoomTab } from '../data/roomGuides';
import { RoomTipCard } from './RoomTipCard';
import { Home, Wind, Bed, Utensils } from 'lucide-react';

export const IndoorGuideView: React.FC = () => {
  const [activeRoom, setActiveRoom] = useState<RoomTab>('Living Room');
  const [filterType, setFilterType] = useState<'All' | 'Free Habit' | 'Low-Cost Upgrade'>('All');

  const tips = ROOM_GUIDE_DATA[activeRoom].filter(
    (item) => filterType === 'All' || item.category === filterType
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-white rounded-xl border border-border p-6 shadow-xs">
        <div className="flex items-center gap-2 mb-1">
          <Home className="w-4 h-4 text-forest" />
          <span className="text-[11px] font-bold uppercase tracking-wider text-forest font-mono">
            EVIDENCE-BASED SANCTUARY PROTOCOLS
          </span>
        </div>
        <h2 className="font-display font-bold text-3xl text-gray-900 tracking-tight">
          Indoor Clean Air Guide
        </h2>
        <p className="text-xs sm:text-sm text-gray-600 mt-1 max-w-3xl">
          Most humans inhale 80-90% of their daily air volume indoors. Explore room-by-room interventions, contrasting zero-cost behavioral habits with accessible low-cost physical upgrades.
        </p>

        <div className="flex flex-wrap items-center justify-between gap-3 mt-6 pt-4 border-t border-border">
          <div className="flex items-center gap-2">
            {(['Living Room', 'Kitchen', 'Bedroom'] as RoomTab[]).map((room) => {
              const isActive = activeRoom === room;
              return (
                <button
                  key={room}
                  onClick={() => setActiveRoom(room)}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2 ${
                    isActive
                      ? 'bg-forest text-white shadow-xs'
                      : 'bg-canvas text-gray-600 hover:text-gray-900 border border-border'
                  }`}
                >
                  {room === 'Living Room' && <Wind className="w-3.5 h-3.5" />}
                  {room === 'Kitchen' && <Utensils className="w-3.5 h-3.5" />}
                  {room === 'Bedroom' && <Bed className="w-3.5 h-3.5" />}
                  <span>{room}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1 bg-canvas p-1 rounded-lg border border-border">
            {(['All', 'Free Habit', 'Low-Cost Upgrade'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterType(cat)}
                className={`px-3 py-1 rounded-md text-[11px] font-semibold transition-all ${
                  filterType === cat
                    ? 'bg-white text-forest shadow-2xs'
                    : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {tips.map((tip, idx) => (
          <RoomTipCard key={idx} tip={tip} />
        ))}
      </div>
    </div>
  );
};
