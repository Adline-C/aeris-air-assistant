/**
 * Supported primary commute modalities
 */
export type CommuteMode = 'transit' | 'car' | 'ev' | 'bike' | 'walk' | 'carpool';

/**
 * Household vulnerability and demographic settings
 */
export interface HouseholdProfile {
  /** Selected urban region name */
  city: string;
  /** Presence of children under 12 */
  hasChildren: boolean;
  /** Presence of adults aged 65 or older */
  hasSeniors: boolean;
  /** Chronic asthma, COPD, or cardiovascular condition */
  hasRespiratorySensitivity: boolean;
  /** Primary mode of urban commute */
  primaryCommute: CommuteMode;
}

/**
 * Open-Meteo geocoding search result representation
 */
export interface GeocodingResult {
  /** Unique Open-Meteo ID */
  id: number;
  /** City or locality name */
  name: string;
  /** Decimal latitude */
  latitude: number;
  /** Decimal longitude */
  longitude: number;
  /** Country name */
  country: string;
  /** Administrative sub-division level 1 */
  admin1?: string;
  /** Local timezone string */
  timezone?: string;
}

/**
 * Raw Open-Meteo air quality hourly arrays
 */
export interface HourlyAirQuality {
  time: string[];
  pm2_5: (number | null)[];
  pm10: (number | null)[];
  nitrogen_dioxide: (number | null)[];
  ozone: (number | null)[];
  us_aqi: (number | null)[];
}

/**
 * Raw Open-Meteo forecast weather hourly arrays
 */
export interface HourlyWeather {
  time: string[];
  temperature_2m: (number | null)[];
  relative_humidity_2m: (number | null)[];
  wind_speed_10m: (number | null)[];
}

/**
 * Normalized live atmospheric telemetry model
 */
export interface LiveAirData {
  /** Target city */
  city: string;
  /** Target country */
  country: string;
  /** Latitude coordinate */
  latitude: number;
  /** Longitude coordinate */
  longitude: number;
  /** ISO timestamp of data capture */
  fetchedAt: string;
  /** Current point-in-time metrics */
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
  /** Next 12-hour synchronized slices */
  hourly: {
    time: string[];
    aqi: number[];
    pm2_5: number[];
    windSpeed: number[];
  };
}

/**
 * AQI severity level identifiers
 */
export type AQISeverity =
  | 'good'
  | 'moderate'
  | 'unhealthy_sensitive'
  | 'unhealthy'
  | 'very_unhealthy'
  | 'hazardous';

/**
 * UI visual mapping and health narrative for an AQI tier
 */
export interface AQITierInfo {
  tier: AQISeverity;
  label: string;
  description: string;
  colorHex: string;
  bgHex: string;
  borderHex: string;
  badgeClass: string;
}

/**
 * Computed 2-hour ventilation window recommendation
 */
export interface VentilationWindow {
  hasSlot: boolean;
  startTime: string;
  endTime: string;
  avgPm25: number;
  avgWindSpeed: number;
  verdict: string;
  advice: string;
}

/**
 * Time categorization for action directives
 */
export type ActionTiming = 'Morning' | 'Commute' | 'At Home';

/**
 * Tailored air mitigation action directive
 */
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

/**
 * Habit swap comparison item
 */
export interface HabitSwap {
  id: string;
  category: 'Commute' | 'Indoor Air' | 'Cleaning' | 'Vehicle';
  baselineTitle: string;
  swapTitle: string;
  baselineDescription: string;
  swapDescription: string;
  pm25ReductionPercent: number;
  co2ReductionKgPerMonth: number;
  assumptions: string;
  limitations: string;
}

/**
 * Scheduled routine activity definition
 */
export interface RoutineActivity {
  id: string;
  title: string;
  timeSlot:
    | 'Morning (06:00 - 10:00)'
    | 'Afternoon (11:00 - 16:00)'
    | 'Evening (17:00 - 21:00)';
  category: 'outdoor' | 'indoor' | 'commute' | 'exercise';
  exposureRiskFactor: number;
  defaultDescription: string;
}

/**
 * Algorithmic evaluation verdict for routine exposure
 */
export interface RoutineVerdict {
  status: 'Safe' | 'Adjust Timing' | 'Move Indoors';
  riskScore: number;
  recommendation: string;
  alternativeSuggestion: string;
  pm25AtSlot: number;
}
