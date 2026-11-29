import { useState, useEffect, useCallback } from 'react';
import { LiveAirData } from '../types';
import { fetchLiveAirAndWeather } from '../services/openMeteo';

export interface UseAirQualityReturn {
  /** Normalized atmospheric telemetry and hourly forecast */
  airData: LiveAirData | null;
  /** Telemetry fetch loading state */
  loading: boolean;
  /** Error message if synchronization failed */
  error: string | null;
  /** Manually refresh telemetry, optionally bypassing cache */
  refreshAirData: (force?: boolean) => Promise<void>;
  /** Programmatically reload data for target coordinates and locality */
  loadData: (lat: number, lon: number, city: string, country?: string, force?: boolean) => Promise<void>;
}

/**
 * Custom React hook managing the Open-Meteo telemetry lifecycle, caching, and refresh operations.
 *
 * @param initialLat - Latitude coordinate
 * @param initialLon - Longitude coordinate
 * @param initialCity - City name
 * @param initialCountry - Country name
 * @returns State and dispatcher functions for air quality data
 */
export function useAirQuality(
  initialLat: number,
  initialLon: number,
  initialCity: string,
  initialCountry = ''
): UseAirQualityReturn {
  const [airData, setAirData] = useState<LiveAirData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = useCallback(
    async (lat: number, lon: number, city: string, country = '', force = false) => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchLiveAirAndWeather(city, lat, lon, country, force);
        setAirData(data);
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Failed to fetch live atmospheric data.';
        setError(message);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    void loadData(initialLat, initialLon, initialCity, initialCountry);
  }, [loadData, initialLat, initialLon, initialCity, initialCountry]);

  const refreshAirData = useCallback(
    async (force = true) => {
      await loadData(initialLat, initialLon, initialCity, initialCountry, force);
    },
    [loadData, initialLat, initialLon, initialCity, initialCountry]
  );

  return {
    airData,
    loading,
    error,
    refreshAirData,
    loadData,
  };
}
