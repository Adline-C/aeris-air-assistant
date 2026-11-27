import React from 'react';
import { CommuteMode } from '../types';

interface HouseholdPreferencesFormProps {
  hasChildren: boolean;
  setHasChildren: (val: boolean) => void;
  hasSeniors: boolean;
  setHasSeniors: (val: boolean) => void;
  hasRespiratorySensitivity: boolean;
  setHasRespiratorySensitivity: (val: boolean) => void;
  primaryCommute: CommuteMode;
  setPrimaryCommute: (mode: CommuteMode) => void;
}

export const HouseholdPreferencesForm: React.FC<HouseholdPreferencesFormProps> = ({
  hasChildren,
  setHasChildren,
  hasSeniors,
  setHasSeniors,
  hasRespiratorySensitivity,
  setHasRespiratorySensitivity,
  primaryCommute,
  setPrimaryCommute,
}) => {
  return (
    <>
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
    </>
  );
};
