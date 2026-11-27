export type RoomTab = 'Living Room' | 'Kitchen' | 'Bedroom';

export interface RoomTip {
  title: string;
  category: 'Free Habit' | 'Low-Cost Upgrade';
  description: string;
  effectivenessNote: string;
  costEstimate: string;
}

/**
 * Room-by-room indoor mitigation guidelines
 */
export const ROOM_GUIDE_DATA: Record<RoomTab, RoomTip[]> = {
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
