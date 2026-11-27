import { RoutineActivity } from '../types';

/**
 * Pre-configured routine activities for schedule auditing
 */
export const PRESET_ACTIVITIES: RoutineActivity[] = [
  {
    id: 'school-run',
    title: 'School Drop-off / Walk',
    timeSlot: 'Morning (06:00 - 10:00)',
    category: 'commute',
    exposureRiskFactor: 0.7,
    defaultDescription: '15-minute street-level walk with children near arterial roads.',
  },
  {
    id: 'outdoor-jog',
    title: 'Outdoor Cardio Run',
    timeSlot: 'Morning (06:00 - 10:00)',
    category: 'exercise',
    exposureRiskFactor: 0.9,
    defaultDescription: '45-minute continuous aerobic exertion in city park.',
  },
  {
    id: 'window-vent',
    title: 'Whole-House Window Air Exchange',
    timeSlot: 'Afternoon (11:00 - 16:00)',
    category: 'indoor',
    exposureRiskFactor: 0.4,
    defaultDescription: 'Opening north and south casement windows for cross breeze.',
  },
  {
    id: 'grocery-errand',
    title: 'Local Market & Grocery Errand',
    timeSlot: 'Evening (17:00 - 21:00)',
    category: 'outdoor',
    exposureRiskFactor: 0.6,
    defaultDescription: '30-minute neighborhood errand during evening peak.',
  },
];

/**
 * Recommended starter prompts for AI atmospheric advisor
 */
export const STARTER_AI_PROMPTS: string[] = [
  'Should the kids walk to school today?',
  'When can I safely open windows for ventilation?',
  'Is it safe for an outdoor run this evening?',
  'How should we adjust our bedroom HEPA settings?',
];
