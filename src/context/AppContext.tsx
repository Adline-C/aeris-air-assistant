import React, { createContext, useContext, useState, useCallback } from 'react';
import { HouseholdProfile, LiveAirData } from '../types';
import { useAirQuality } from '../hooks/useAirQuality';

interface AppContextType {
  household: HouseholdProfile;
  setHousehold: (profile: HouseholdProfile) => void;
  airData: LiveAirData | null;
  loading: boolean;
  error: string | null;
  refreshAirData: (force?: boolean) => Promise<void>;
  updateCity: (city: string, lat: number, lon: number, country?: string) => Promise<void>;
  showLanding: boolean;
  setShowLanding: (show: boolean) => void;
  isProfileModalOpen: boolean;
  setIsProfileModalOpen: (open: boolean) => void;
}

const DEFAULT_HOUSEHOLD: HouseholdProfile = {
  city: 'New Delhi',
  hasChildren: true,
  hasSeniors: false,
  hasRespiratorySensitivity: true,
  primaryCommute: 'transit',
};

const DEFAULT_COORDS = {
  lat: 28.6139,
  lon: 77.2090,
  country: 'India',
};

const AppContext = createContext<AppContextType | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [household, setHouseholdState] = useState<HouseholdProfile>(() => {
    try {
      const saved = localStorage.getItem('aeris_household_profile');
      return saved ? (JSON.parse(saved) as HouseholdProfile) : DEFAULT_HOUSEHOLD;
    } catch {
      return DEFAULT_HOUSEHOLD;
    }
  });

  const [coords, setCoords] = useState<{ lat: number; lon: number; country: string }>(() => {
    try {
      const saved = localStorage.getItem('aeris_current_coords');
      return saved
        ? (JSON.parse(saved) as { lat: number; lon: number; country: string })
        : DEFAULT_COORDS;
    } catch {
      return DEFAULT_COORDS;
    }
  });

  const [showLanding, setShowLanding] = useState<boolean>(() => {
    return localStorage.getItem('aeris_has_visited') !== 'true';
  });
  const [isProfileModalOpen, setIsProfileModalOpen] = useState<boolean>(false);

  // Use custom hook for atmospheric telemetry lifecycle
  const { airData, loading, error, refreshAirData, loadData } = useAirQuality(
    coords.lat,
    coords.lon,
    household.city,
    coords.country
  );

  const setHousehold = useCallback((profile: HouseholdProfile) => {
    setHouseholdState(profile);
    try {
      localStorage.setItem('aeris_household_profile', JSON.stringify(profile));
    } catch (e) {
      console.warn('Storage unavailable', e);
    }
  }, []);

  const updateCity = useCallback(
    async (city: string, lat: number, lon: number, country = '') => {
      const newCoords = { lat, lon, country };
      setCoords(newCoords);
      try {
        localStorage.setItem('aeris_current_coords', JSON.stringify(newCoords));
      } catch (e) {
        console.warn('Storage error', e);
      }

      setHouseholdState((prev) => {
        const updated = { ...prev, city };
        try {
          localStorage.setItem('aeris_household_profile', JSON.stringify(updated));
        } catch (err) {
          console.warn('Storage error', err);
        }
        return updated;
      });

      await loadData(lat, lon, city, country, true);
    },
    [loadData]
  );

  const handleSetShowLanding = useCallback((show: boolean) => {
    setShowLanding(show);
    if (!show) {
      try {
        localStorage.setItem('aeris_has_visited', 'true');
      } catch (e) {
        console.warn('Storage error', e);
      }
    }
  }, []);

  return (
    <AppContext.Provider
      value={{
        household,
        setHousehold,
        airData,
        loading,
        error,
        refreshAirData,
        updateCity,
        showLanding,
        setShowLanding: handleSetShowLanding,
        isProfileModalOpen,
        setIsProfileModalOpen,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
