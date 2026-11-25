import React, { useState } from 'react';
import { Home, Wind, Bed, Utensils } from 'lucide-react';

type RoomTab = 'Living Room' | 'Kitchen' | 'Bedroom';

interface RoomTip {
  title: string;
  category: 'Free Habit' | 'Low-Cost Upgrade';
  description: string;
  effectivenessNote: string;
  costEstimate: string;
}

const ROOM_DATA: Record<RoomTab, RoomTip[]> = {
  'Living Room': [
    {
      title: 'Strategic Door & Window Weatherstripping',
      category: 'Low-Cost Upgrade',
      description: 'Install self-adhesive EPDM rubber foam seals along exterior balcony doors and window frames.',
      effectivenessNote: 'Reduces uncontrolled ambient fine particulate infiltration (leakage draft) by up to 45%.',
      costEstimate: '$8 - $15',
    },
    {
      title: 'Strict Shoes-Off Entry Vestibule',
      category: 'Free Habit',
      description: 'Remove outdoor footwear immediately at the doorway onto a dedicated entry mat.',
      effectivenessNote: 'Prevents tracking in road asphalt toxins, brake pad heavy metals, and resuspended road dust.',
      costEstimate: 'Zero Cost',
    },
    {
      title: 'Damp Microfiber Flat Surface Dusting',
      category: 'Free Habit',
      description: 'Wipe TV consoles, tables, and bookshelves with damp cloths rather than feather dusters or dry rags.',
      effectivenessNote: 'Traps settleable particulate matter without re-aerosolizing it into children and pet breathing zones.',
      costEstimate: 'Zero Cost',
    },
    {
      title: 'Potted Broad-Leaf Plants Placement',
      category: 'Low-Cost Upgrade',
      description: 'Position plants like Snake Plant (Sansevieria) or Peace Lily near living seating zones.',
      effectivenessNote: 'Provides modest humidity stabilization; note that plants do not replace mechanical HEPA air cleaners.',
      costEstimate: '$12 - $25',
    },
  ],
  Kitchen: [
    {
      title: 'Maximum Range Hood Exhaust Extraction',
      category: 'Free Habit',
      description: 'Always switch kitchen extraction fan to highest power prior to lighting burners and keep on for 5 mins after.',
      effectivenessNote: 'Captures ultra-fine carbon combustion particles and VOC plumes before spreading throughout household.',
      costEstimate: 'Zero Cost',
    },
    {
      title: 'Kitchen Door Isolation While Cooking',
      category: 'Free Habit',
      description: 'Physically close interior kitchen doors to prevent high-temperature oil aerosols from saturating bedrooms.',
      effectivenessNote: 'Prevents living areas from spiking to 200+ µg/m³ during deep frying or wok searing.',
      costEstimate: 'Zero Cost',
    },
    {
      title: 'Splatter Screen & High Smoke-Point Oils',
      category: 'Low-Cost Upgrade',
      description: 'Use stainless fine-mesh splatter screens and cook with avocado/rice bran oil instead of unrefined oils.',
      effectivenessNote: 'Suppresses thermal oil breakdown and reduces airborne aerosolized lipid droplets by 50%.',
      costEstimate: '$10 - $18',
    },
    {
      title: 'Range Hood Aluminum Grease Filter Degreasing',
      category: 'Free Habit',
      description: 'Soak range hood mesh filters in boiling water with baking soda and dish soap bi-weekly.',
      effectivenessNote: 'Restores airflow suction CFM by 30-40% ensuring proper extraction efficiency.',
      costEstimate: 'Zero Cost',
    },
  ],
  Bedroom: [
    {
      title: 'Nighttime True HEPA Purification Run',
      category: 'Low-Cost Upgrade',
      description: 'Operate an H13 True HEPA filter on continuous medium speed positioned 1 meter away from bed headboard.',
      effectivenessNote: 'Maintains sleeping PM2.5 levels at <10 µg/m³ for 7-8 hours of crucial cardiopulmonary recovery.',
      costEstimate: '$60 - $110',
    },
    {
      title: 'Window Crack Pre-Sleep Isolation',
      category: 'Free Habit',
      description: 'Keep bedroom windows tightly latched overnight during winter months when ground inversions peak.',
      effectivenessNote: 'Prevents cold, particulate-laden smog pools from settling into sleep quarters between 02:00 and 06:00.',
      costEstimate: 'Zero Cost',
    },
    {
      title: 'Hypoallergenic Anti-Dust Mite Bed Linens',
      category: 'Low-Cost Upgrade',
      description: 'Tightly woven zippered mattress and pillow encasements washed weekly at 60°C.',
      effectivenessNote: 'Minimizes endotoxin and bioaerosol load that amplifies airway sensitivity to outdoor smog.',
      costEstimate: '$20 - $35',
    },
    {
      title: 'Eliminate Bedroom Incense, Candles & Plug-in Fragrances',
      category: 'Free Habit',
      description: 'Avoid burning any scented paraffin candles, essential oil burners, or incense sticks in sleeping areas.',
      effectivenessNote: 'Eliminates direct indoor sources of acrolein, benzene, formaldehyde, and secondary particulate plumes.',
      costEstimate: 'Zero Cost',
    },
  ],
};

export const IndoorGuideView: React.FC = () => {
  const [activeRoom, setActiveRoom] = useState<RoomTab>('Living Room');
  const [filterType, setFilterType] = useState<'All' | 'Free Habit' | 'Low-Cost Upgrade'>('All');

  const tips = ROOM_DATA[activeRoom].filter(
    (item) => filterType === 'All' || item.category === filterType
  );

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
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

        {/* Room Tab Selectors */}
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

          {/* Filter Type */}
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

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {tips.map((tip, idx) => (
          <article
            key={idx}
            className="bg-white rounded-xl border border-border p-5 shadow-xs flex flex-col justify-between hover:border-forest/40 transition-all"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                    tip.category === 'Free Habit'
                      ? 'bg-sage-mint text-forest border-[#C2E0D4]'
                      : 'bg-amber-bg text-amber-warning border-[#FDE68A]'
                  }`}
                >
                  {tip.category}
                </span>
                <span className="text-[11px] font-mono text-gray-500 font-semibold">
                  Cost: {tip.costEstimate}
                </span>
              </div>

              <h3 className="font-display font-bold text-lg text-gray-900 leading-snug mb-2">
                {tip.title}
              </h3>

              <p className="text-xs text-gray-600 mb-4 leading-relaxed">
                {tip.description}
              </p>
            </div>

            <div className="bg-canvas p-3 rounded-lg border border-border text-xs">
              <span className="font-bold text-forest block mb-0.5">Real Effectiveness Note:</span>
              <span className="text-gray-700">{tip.effectivenessNote}</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
