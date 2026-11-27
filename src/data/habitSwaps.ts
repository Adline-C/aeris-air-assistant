import { HabitSwap } from '../types';

/**
 * Habit Swaps Simulator Data & Baseline Formula Caveats
 */
export const HABIT_SWAPS_DATA: HabitSwap[] = [
  {
    id: 'commute-transit',
    category: 'Commute',
    baselineTitle: 'Solo Combustion Car (15 km Daily)',
    swapTitle: 'Metro Transit or Hybrid Carpool',
    baselineDescription: 'Individual vehicle commuting in stop-and-go congestion.',
    swapDescription: 'Taking electric metro, bus rapid transit, or 3-person rideshare.',
    pm25ReductionPercent: 82,
    co2ReductionKgPerMonth: 68,
    assumptions: 'Based on average Euro-4/5 1.6L petrol sedan consuming 8L/100km over 22 workdays vs grid-powered light rail.',
    limitations: 'Calculations do not include upstream subway infrastructure construction amortization.',
  },
  {
    id: 'scent-diffuser',
    category: 'Indoor Air',
    baselineTitle: 'Traditional Incense / Agarbatti Burning',
    swapTitle: 'Ultrasonic Diffuser or Plain Citrus Peel Simmer',
    baselineDescription: 'Burning 2 aromatic incense sticks daily in closed living spaces.',
    swapDescription: 'Ultrasonic water diffusion or natural fresh air circulation.',
    pm25ReductionPercent: 94,
    co2ReductionKgPerMonth: 3,
    assumptions: '1 incense stick emits ~45 mg of PM2.5, carbon monoxide, and benzene compounds into enclosed ~50m³ rooms.',
    limitations: 'Essential oils may still emit terpenes that react with ambient ozone if overused.',
  },
  {
    id: 'clean-damp',
    category: 'Cleaning',
    baselineTitle: 'Dry Broom Sweeping & Feather Dusting',
    swapTitle: 'Damp Mopping & Microfiber Wiping',
    baselineDescription: 'Aggressive broom sweeping that flings settled floor soot into the air.',
    swapDescription: 'Wet cloth wipe-down capturing PM2.5 and lead dust into rinse water.',
    pm25ReductionPercent: 78,
    co2ReductionKgPerMonth: 0,
    assumptions: 'Settled urban dust resuspends at 40-70 µg/m³ during dry broom agitation and lingers airborne for 45 minutes.',
    limitations: 'Requires laundering reusable microfiber rags.',
  },
  {
    id: 'idle-off',
    category: 'Vehicle',
    baselineTitle: 'Extended Vehicle Idling (Pickup / AC)',
    swapTitle: 'Immediate Engine Cutoff While Waiting',
    baselineDescription: 'Keeping car engine idling for 15 minutes at school gates or curbside.',
    swapDescription: 'Turning off engine; parking in shade with windows cracked.',
    pm25ReductionPercent: 65,
    co2ReductionKgPerMonth: 21,
    assumptions: 'Idling 15 minutes daily consumes ~0.4L fuel with incomplete combustion causing disproportionate soot plumes.',
    limitations: 'Modern starter motors handle start/stop cycles with negligible starter wear.',
  },
];
