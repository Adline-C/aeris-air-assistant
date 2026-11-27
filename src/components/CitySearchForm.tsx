import React from 'react';
import { GeocodingResult } from '../types';
import { Search, AlertCircle } from 'lucide-react';

interface CitySearchFormProps {
  cityInput: string;
  setCityInput: (val: string) => void;
  searching: boolean;
  searchError: string | null;
  searchResults: GeocodingResult[];
  onSearch: (e: React.FormEvent) => void;
  onSelectCity: (res: GeocodingResult) => void;
}

export const CitySearchForm: React.FC<CitySearchFormProps> = ({
  cityInput,
  setCityInput,
  searching,
  searchError,
  searchResults,
  onSearch,
  onSelectCity,
}) => {
  return (
    <div>
      <label className="block text-xs font-bold text-forest uppercase tracking-wider mb-2">
        City / Urban Region
      </label>
      <form onSubmit={onSearch} className="flex gap-2">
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
                onClick={() => onSelectCity(r)}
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
  );
};
