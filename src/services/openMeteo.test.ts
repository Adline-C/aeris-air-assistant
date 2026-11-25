import { describe, it, expect, beforeEach, vi } from 'vitest';
import { searchCity, fetchLiveAirAndWeather } from './openMeteo';

describe('openMeteo Service Unit Tests', () => {
  beforeEach(() => {
    // Mock localStorage
    const store: Record<string, string> = {};
    vi.stubGlobal('localStorage', {
      getItem: (key: string) => store[key] || null,
      setItem: (key: string, value: string) => {
        store[key] = value;
      },
      removeItem: (key: string) => {
        delete store[key];
      },
      clear: () => {
        Object.keys(store).forEach((k) => delete store[k]);
      },
    });
    vi.restoreAllMocks();
  });

  describe('searchCity', () => {
    it('returns empty array when query is empty or 1 character', async () => {
      const res = await searchCity('a');
      expect(res).toEqual([]);
    });

    it('parses valid geocoding responses into GeocodingResult objects', async () => {
      vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          results: [
            {
              id: 1273294,
              name: 'Delhi',
              latitude: 28.65195,
              longitude: 77.23149,
              country: 'India',
              admin1: 'Delhi',
              timezone: 'Asia/Kolkata',
            },
          ],
        }),
      }));

      const results = await searchCity('Delhi');
      expect(results).toHaveLength(1);
      expect(results[0].name).toBe('Delhi');
      expect(results[0].latitude).toBeCloseTo(28.65);
    });

    it('throws error when geocoding network call fails', async () => {
      vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
        ok: false,
        status: 500,
      }));

      await expect(searchCity('London')).rejects.toThrow('Geocoding failed with status 500');
    });
  });

  describe('fetchLiveAirAndWeather with Caching', () => {
    it('fetches from Open-Meteo API on fresh request and writes to localStorage', async () => {
      const mockAirResponse = {
        current: {
          us_aqi: 72,
          pm2_5: 22.4,
          pm10: 45.1,
          nitrogen_dioxide: 18.2,
          ozone: 28.5,
        },
        hourly: {
          time: ['2026-11-23T14:00', '2026-11-23T15:00'],
          us_aqi: [72, 75],
          pm2_5: [22, 24],
        },
      };

      const mockWeatherResponse = {
        current: {
          temperature_2m: 24,
          relative_humidity_2m: 48,
          wind_speed_10m: 14,
        },
        hourly: {
          wind_speed_10m: [14, 15],
        },
      };

      const fetchMock = vi.fn().mockImplementation((url: string) => {
        if (url.includes('air-quality')) {
          return Promise.resolve({ ok: true, json: async () => mockAirResponse });
        }
        return Promise.resolve({ ok: true, json: async () => mockWeatherResponse });
      });
      vi.stubGlobal('fetch', fetchMock);

      const data = await fetchLiveAirAndWeather('Tokyo', 35.68, 139.76, 'Japan');
      expect(data.city).toBe('Tokyo');
      expect(data.current.aqi).toBe(72);
      expect(data.current.pm2_5).toBe(22);
      expect(fetchMock).toHaveBeenCalledTimes(2);

      // Verify cached call doesn't call fetch again
      fetchMock.mockClear();
      const cachedData = await fetchLiveAirAndWeather('Tokyo', 35.68, 139.76, 'Japan');
      expect(cachedData.current.aqi).toBe(72);
      expect(fetchMock).toHaveBeenCalledTimes(0);
    });

    it('throws accessible error if Open-Meteo Air Quality fails', async () => {
      vi.stubGlobal('fetch', vi.fn().mockImplementation((url: string) => {
        if (url.includes('air-quality')) {
          return Promise.resolve({ ok: false, status: 503 });
        }
        return Promise.resolve({ ok: true, json: async () => ({}) });
      }));

      await expect(
        fetchLiveAirAndWeather('New York', 40.71, -74.0, 'USA')
      ).rejects.toThrow('Open-Meteo Air Quality API error (503)');
    });
  });
});
