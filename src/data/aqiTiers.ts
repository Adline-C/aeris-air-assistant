import { AQITierInfo } from '../types';

/**
 * Standard US EPA AQI Severity Breakdowns & Color Tokens
 */
export const AQI_TIER_PRESETS: AQITierInfo[] = [
  {
    tier: 'good',
    label: 'Good Air',
    description: 'Air quality is satisfactory and poses little or no risk.',
    colorHex: '#165B49',
    bgHex: '#E3F1EC',
    borderHex: '#C2E0D4',
    badgeClass: 'bg-sage-mint text-forest border-[#C2E0D4]',
  },
  {
    tier: 'moderate',
    label: 'Moderate',
    description: 'Acceptable; unusually sensitive people should consider reducing prolonged outdoor exertion.',
    colorHex: '#D97706',
    bgHex: '#FEF3C7',
    borderHex: '#FDE68A',
    badgeClass: 'bg-amber-bg text-amber-warning border-[#FDE68A]',
  },
  {
    tier: 'unhealthy_sensitive',
    label: 'Unhealthy for Sensitive Groups',
    description: 'Members of sensitive groups may experience health effects. General public is less likely affected.',
    colorHex: '#EA580C',
    bgHex: '#FFEDD5',
    borderHex: '#FED7AA',
    badgeClass: 'bg-[#FFEDD5] text-[#C2410C] border-[#FED7AA]',
  },
  {
    tier: 'unhealthy',
    label: 'Unhealthy',
    description: 'Some members of the general public may experience health effects; sensitive groups more serious effects.',
    colorHex: '#DC2626',
    bgHex: '#FEE2E2',
    borderHex: '#FECACA',
    badgeClass: 'bg-terracotta-bg text-terracotta-alert border-[#FECACA]',
  },
  {
    tier: 'very_unhealthy',
    label: 'Very Unhealthy',
    description: 'Health alert: The risk of health effects is increased for everyone in the urban area.',
    colorHex: '#7F1D1D',
    bgHex: '#FEE2E2',
    borderHex: '#F87171',
    badgeClass: 'bg-[#7F1D1D] text-white border-[#991B1B]',
  },
  {
    tier: 'hazardous',
    label: 'Hazardous (Severe Smog)',
    description: 'Health warning of emergency conditions: everyone is more likely to be severely affected.',
    colorHex: '#4C0519',
    bgHex: '#FFE4E6',
    borderHex: '#FDA4AF',
    badgeClass: 'bg-[#4C0519] text-white border-[#881337]',
  },
];
