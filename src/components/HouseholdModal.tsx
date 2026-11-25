import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { searchCity } from '../services/openMeteo';
import { GeocodingResult, CommuteMode } from '../types';
import { X, Search, Check, AlertCircle } from 'lucide-react';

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
        {/* Header */}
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

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* City Selection */}
          <div>
            <label className="block text-xs font-bold text-forest uppercase tracking-wider mb-2">
              City / Urban Region
            </label>
            <form onSubmit={handleSearch} className="flex gap-2">
              <div className="relative flex-1">
                <input
                  type="text"
                  value={cityInput}
                  onChange={(e) => setCityInput(e.target.value)}
                  placeholder="e.g. New Delhi, London, Los Angeles"
                  className="w-full px-3 py-2 text-sm bg-white border border-border rounded-lg focus:border-forest focus:ring-1 focus:ring-forest outline-none"
                />
              </div>
              <button
                type="submit"
                disabled={searching}
                className="px-4 py-2 bg-forest hover:bg-forest-light text-white text-sm font-semibold rounded-lg flex items-center gap-1.5 transition-colors disabled:opacity-50"
              >
                <Search className="w-4 h-4" />
                <span>{searching ? 'Finding...' : 'Find'}</span>
              </button>
            </form>

            {searchError && (
              <p className="text-xs text-terracotta-alert mt-1.5 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" /> {searchError}
              </p>
            )}

            {searchResults.length > 0 && (
              <ul className="mt-2 border border-border rounded-lg divide-y divide-border bg-white overflow-hidden shadow-sm">
                {searchResults.map((r) => (
                  <li key={r.id}>
                    <button
                      type="button"
                      onClick={() => handleSelectCity(r)}
                      className="w-full text-left px-3 py-2 text-xs hover:bg-sage-mint flex items-center justify-between transition-colors"
                    >
                      <span className="font-semibold text-gray-800">
                        {r.name}, <span className="font-normal text-gray-500">{r.admin1 ? `${r.admin1}, ` : ''}{r.country}</span>
                      </span>
                      <span className="text-[10px] text-gray-400 font-mono">
                        {r.latitude.toFixed(2)}°, {r.longitude.toFixed(2)}°
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Household Vulnerabilities */}
          <div>
            <label className="block text-xs font-bold text-forest uppercase tracking-wider mb-3">
              Household Demographics & Health
            </label>
            <div className="space-y-2.5">
              <label className="flex items-center gap-3 p-3 rounded-lg border border-border hover:bg-canvas cursor-pointer transition-colors">
                <input
                  type="checkbox"
                  checked={hasChildren}
                  onChange={(e) => setHasChildren(e.target.checked)}
                  className="w-4 h-4 text-forest rounded border-gray-300 focus:ring-forest"
                />
                <div>
                  <div className="text-sm font-semibold text-gray-800">Children under 12</div>
                  <div className="text-xs text-gray-500">Tailpipe height breathing zone, developing lung capacity</div>
                </div>
              </label>

              <label className="flex items-center gap-3 p-3 rounded-lg border border-border hover:bg-canvas cursor-pointer transition-colors">
                <input
                  type="checkbox"
                  checked={hasSeniors}
                  onChange={(e) => setHasSeniors(e.target.checked)}
                  className="w-4 h-4 text-forest rounded border-gray-300 focus:ring-forest"
                />
                <div>
                  <div className="text-sm font-semibold text-gray-800">Seniors (65+)</div>
                  <div className="text-xs text-gray-500">Elevated cardiovascular strain during peak smog days</div>
                </div>
              </label>

              <label className="flex items-center gap-3 p-3 rounded-lg border border-border hover:bg-canvas cursor-pointer transition-colors">
                <input
                  type="checkbox"
                  checked={hasRespiratorySensitivity}
                  onChange={(e) => setHasRespiratorySensitivity(e.target.checked)}
                  className="w-4 h-4 text-forest rounded border-gray-300 focus:ring-forest"
                />
                <div>
                  <div className="text-sm font-semibold text-gray-800">Respiratory / Cardiovascular Condition</div>
                  <div className="text-xs text-gray-500">Asthma, COPD, allergies, or prior cardiac symptoms</div>
                </div>
              </label>
            </div>
          </div>

          {/* Primary Commute */}
          <div>
            <label className="block text-xs font-bold text-forest uppercase tracking-wider mb-2">
              Primary Commute Mode
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'transit', label: 'Metro / Bus' },
                { id: 'car', label: 'Solo Car' },
                { id: 'carpool', label: 'Carpool' },
                { id: 'bike', label: 'Cycling' },
                { id: 'walk', label: 'Walking' },
                { id: 'ev', label: 'Electric EV' },
              ].map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setPrimaryCommute(mode.id as CommuteMode)}
                  className={`py-2 px-3 text-xs font-medium rounded-lg border text-center transition-all ${
                    primaryCommute === mode.id
                      ? 'border-forest bg-sage-mint text-forest font-bold shadow-xs'
                      : 'border-border bg-white text-gray-600 hover:bg-canvas'
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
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
