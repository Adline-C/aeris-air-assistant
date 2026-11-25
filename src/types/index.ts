// Domain types for Aeris

export type CommuteMode = 'transit' | 'car' | 'ev' | 'bike' | 'walk' | 'carpool';

export interface HouseholdProfile {
  city: string;
  hasChildren: boolean;
  hasSeniors: boolean;
  hasRespiratorySensitivity: boolean; // Asthma, COPD, heart sensitivity
  primaryCommute: CommuteMode;
}

export interface GeocodingResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country: string;
  admin1?: string;
  timezone?: string;
}

export interface HourlyAirQuality {
  time: string[];
  pm2_5: (number | null)[];
  pm10: (number | null)[];
  nitrogen_dioxide: (number | null)[];
  ozone: (number | null)[];
  us_aqi: (number | null)[];
}

export interface HourlyWeather {
  time: string[];
  temperature_2m: (number | null)[];
  relative_humidity_2m: (number | null)[];
  wind_speed_10m: (number | null)[];
}

export interface LiveAirData {
  city: string;
  country: string;
  latitude: number;
  longitude: number;
  fetchedAt: string;
  current: {
    aqi: number;
    pm2_5: number;
    pm10: number;
    no2: number;
    o3: number;
    temp: number;
    humidity: number;
    windSpeed: number;
  };
  hourly: {
    time: string[];
    aqi: number[];
    pm2_5: number[];
    windSpeed: number[];
  };
}

export type AQISeverity = 'good' | 'moderate' | 'unhealthy_sensitive' | 'unhealthy' | 'very_unhealthy' | 'hazardous';

export interface AQITierInfo {
  tier: AQISeverity;
  label: string;
  description: string;
  colorHex: string;
  bgHex: string;
  borderHex: string;
  badgeClass: string;
}

export interface VentilationWindow {
  hasSlot: boolean;
  startTime: string; // e.g. "14:00"
  endTime: string;   // e.g. "16:00"
  avgPm25: number;
  avgWindSpeed: number;
  verdict: string;
  advice: string;
}

export type ActionTiming = 'Morning' | 'Commute' | 'At Home';

export interface ActionPlanItem {
  id: string;
  timing: ActionTiming;
  title: string;
  whatToDo: string;
  whenToDo: string;
  whyItMatters: string;
  whoBenefitsMost: string;
  effortCost: 'Zero Cost' | 'Low Cost' | 'Moderate';
  estimatedImpact: string;
  transparentAssumptions: string;
  severityRequired: AQISeverity[];
  requiresSensitivity?: boolean;
  requiresChildren?: boolean;
  requiresSeniors?: boolean;
}

export interface HabitSwap {
  id: string;
  category: 'Commute' | 'Indoor Air' | 'Cleaning' | 'Vehicle';
  baselineTitle: string;
  swapTitle: string;
  baselineDescription: string;
  swapDescription: string;
  pm25ReductionPercent: number; // e.g. 70
  co2ReductionKgPerMonth: number; // e.g. 42
  assumptions: string;
  limitations: string;
}

export interface RoutineActivity {
  id: string;
  title: string;
  timeSlot: 'Morning (06:00 - 10:00)' | 'Afternoon (11:00 - 16:00)' | 'Evening (17:00 - 21:00)';
  category: 'outdoor' | 'indoor' | 'commute' | 'exercise';
  exposureRiskFactor: number; // 0 to 1
  defaultDescription: string;
}

export interface RoutineVerdict {
  status: 'Safe' | 'Adjust Timing' | 'Move Indoors';
  riskScore: number; // 0 to 100
  recommendation: string;
  alternativeSuggestion: string;
  pm25AtSlot: number;
}
