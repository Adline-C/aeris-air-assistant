import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { searchCity } from '../services/openMeteo';
import { GeocodingResult, CommuteMode } from '../types';
import { CitySearchForm } from './CitySearchForm';
import { HouseholdPreferencesForm } from './HouseholdPreferencesForm';
import { X, Check } from 'lucide-react';

export const HouseholdModal: React.FC = () => {
  const { household, setHousehold, updateCity, isProfileModalOpen, setIsProfileModalOpen } = useApp();

  const [cityInput, setCityInput] = useState(household.city);
  const [searchResults, setSearchResults] = useState<GeocodingResult[]>([]);
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);

  const [hasChildren, setHasChildren] = useState(household.hasChildren);
  const [hasSeniors, setHasSeniors] = useState(household.hasSeniors);
  const [hasRespiratorySensitivity, setHasRespiratorySensitivity] = useState(household.hasRespiratorySensitivity);
  const [primaryCommute, setPrimaryCommute] = useState<CommuteMode>(household.primaryCommute);

  if (!isProfileModalOpen) return null;

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cityInput.trim()) return;
    setSearching(true);
    setSearchError(null);
    try {
      const results = await searchCity(cityInput);
      setSearchResults(results);
      if (results.length === 0) {
        setSearchError('No matching locations found.');
      }
    } catch {
      setSearchError('Error connecting to geocoding services.');
    } finally {
      setSearching(false);
    }
  };

  const handleSelectCity = async (res: GeocodingResult) => {
    await updateCity(res.name, res.latitude, res.longitude, res.country);
    setCityInput(res.name);
    setSearchResults([]);
  };

  const handleSave = () => {
    setHousehold({
      ...household,
      hasChildren,
      hasSeniors,
      hasRespiratorySensitivity,
      primaryCommute,
    });
    setIsProfileModalOpen(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fade-in"
    >
      <div className="bg-white rounded-xl border border-border shadow-2xl max-w-lg w-full overflow-hidden flex flex-col max-h-[90vh]">
        <div className="p-5 border-b border-border flex items-center justify-between bg-canvas">
          <div>
            <h2 id="modal-title" className="font-display font-bold text-2xl tracking-tight text-forest-dark uppercase">
              Configure Household & Location
            </h2>
            <p className="text-xs text-gray-500 font-sans mt-0.5">
              Aeris customizes mitigation rules to your specific vulnerabilities
            </p>
          </div>
          <button
            onClick={() => setIsProfileModalOpen(false)}
            aria-label="Close configuration modal"
            className="p-1.5 rounded-lg hover:bg-gray-200 text-gray-500 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6">
          <CitySearchForm
            cityInput={cityInput}
            setCityInput={setCityInput}
            searching={searching}
            searchError={searchError}
            searchResults={searchResults}
            onSearch={(e) => void handleSearch(e)}
            onSelectCity={(res) => void handleSelectCity(res)}
          />
          <HouseholdPreferencesForm
            hasChildren={hasChildren}
            setHasChildren={setHasChildren}
            hasSeniors={hasSeniors}
            setHasSeniors={setHasSeniors}
            hasRespiratorySensitivity={hasRespiratorySensitivity}
            setHasRespiratorySensitivity={setHasRespiratorySensitivity}
            primaryCommute={primaryCommute}
            setPrimaryCommute={setPrimaryCommute}
          />
        </div>

        <div className="p-4 border-t border-border bg-canvas flex justify-end gap-3">
          <button
            type="button"
            onClick={() => setIsProfileModalOpen(false)}
            className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900 font-medium"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="px-5 py-2 bg-forest hover:bg-forest-light text-white text-sm font-semibold rounded-lg shadow-sm flex items-center gap-2 transition-all"
          >
            <Check className="w-4 h-4" />
            <span>Save Preferences</span>
          </button>
        </div>
      </div>
    </div>
  );
};
