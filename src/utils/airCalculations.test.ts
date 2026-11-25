import { describe, it, expect } from 'vitest';
import {
  getAQITier,
  determinePrimaryDriver,
  calculateOptimalVentilationWindow,
  generateTodayActionPlan,
  evaluateRoutineRisk,
} from './airCalculations';
import { HouseholdProfile } from '../types';

describe('airCalculations Unit Tests', () => {
  describe('getAQITier', () => {
    it('correctly maps 0-50 to good tier', () => {
      const tier = getAQITier(35);
      expect(tier.tier).toBe('good');
      expect(tier.colorHex).toBe('#165B49');
    });

    it('correctly maps 51-100 to moderate tier', () => {
      const tier = getAQITier(75);
      expect(tier.tier).toBe('moderate');
      expect(tier.colorHex).toBe('#D97706');
    });

    it('correctly maps 101-150 to unhealthy_sensitive tier', () => {
      const tier = getAQITier(130);
      expect(tier.tier).toBe('unhealthy_sensitive');
    });

    it('correctly maps 151-200 to unhealthy tier', () => {
      const tier = getAQITier(180);
      expect(tier.tier).toBe('unhealthy');
      expect(tier.colorHex).toBe('#DC2626');
    });

    it('correctly maps 201-300 to very_unhealthy tier', () => {
      const tier = getAQITier(250);
      expect(tier.tier).toBe('very_unhealthy');
    });

    it('correctly maps >300 to hazardous tier', () => {
      const tier = getAQITier(380);
      expect(tier.tier).toBe('hazardous');
    });
  });

  describe('determinePrimaryDriver', () => {
    it('identifies PM2.5 as primary driver when elevated', () => {
      const result = determinePrimaryDriver(65, 40, 20, 30);
      expect(result.driver).toContain('PM2.5');
    });

    it('identifies NO2 as primary driver when NO2 is dominant', () => {
      const result = determinePrimaryDriver(10, 20, 95, 20);
      expect(result.driver).toContain('Nitrogen Dioxide');
    });
  });

  describe('calculateOptimalVentilationWindow', () => {
    it('handles empty or single item arrays gracefully', () => {
      const window = calculateOptimalVentilationWindow([], [], []);
      expect(window.hasSlot).toBe(false);
      expect(window.verdict).toBe('Insufficient Data');
    });

    it('finds lowest PM2.5 slot with strong wind dispersion', () => {
      const times = [
        '2026-11-23T08:00',
        '2026-11-23T09:00',
        '2026-11-23T10:00',
        '2026-11-23T11:00',
        '2026-11-23T12:00',
        '2026-11-23T13:00',
        '2026-11-23T14:00',
      ];
      // Morning high PM2.5, afternoon dips
      const pm25 = [90, 85, 70, 50, 20, 22, 60];
      const wind = [4, 5, 8, 12, 18, 16, 6];

      const window = calculateOptimalVentilationWindow(times, pm25, wind);
      expect(window.hasSlot).toBe(true);
      expect(window.startTime).toBe('12:00');
      expect(window.avgPm25).toBeLessThan(30);
    });

    it('declares windows closed if all slots exceed safe thresholds', () => {
      const times = ['2026-11-23T08:00', '2026-11-23T09:00', '2026-11-23T10:00'];
      const pm25 = [120, 130, 140];
      const wind = [2, 2, 3];

      const window = calculateOptimalVentilationWindow(times, pm25, wind);
      expect(window.hasSlot).toBe(false);
      expect(window.verdict).toBe('Windows Closed Recommended');
    });
  });

  describe('generateTodayActionPlan', () => {
    const baseHousehold: HouseholdProfile = {
      city: 'Delhi',
      hasChildren: false,
      hasSeniors: false,
      hasRespiratorySensitivity: false,
      primaryCommute: 'transit',
    };

    it('returns general actions for healthy adults on moderate days', () => {
      const actions = generateTodayActionPlan('moderate', baseHousehold);
      expect(actions.some((a) => a.id === 'commute-recirc')).toBe(true);
      expect(actions.some((a) => a.id === 'morning-aerobic')).toBe(false); // sensitive only
    });

    it('includes child shielding actions when children exist in household', () => {
      const actions = generateTodayActionPlan('moderate', {
        ...baseHousehold,
        hasChildren: true,
      });
      expect(actions.some((a) => a.id === 'morning-child-run')).toBe(true);
    });

    it('triggers cardio shift for respiratory sensitive households in unhealthy air', () => {
      const actions = generateTodayActionPlan('unhealthy', {
        ...baseHousehold,
        hasRespiratorySensitivity: true,
      });
      expect(actions.some((a) => a.id === 'morning-aerobic')).toBe(true);
    });
  });

  describe('evaluateRoutineRisk', () => {
    const profile: HouseholdProfile = {
      city: 'Paris',
      hasChildren: false,
      hasSeniors: false,
      hasRespiratorySensitivity: false,
      primaryCommute: 'bike',
    };

    it('evaluates indoor low PM2.5 as Safe', () => {
      const verdict = evaluateRoutineRisk('indoor', 30, 12, profile);
      expect(verdict.status).toBe('Safe');
    });

    it('flags outdoor exercise during high PM2.5 as Move Indoors', () => {
      const sensitiveProfile = { ...profile, hasRespiratorySensitivity: true };
      const verdict = evaluateRoutineRisk('exercise', 160, 85, sensitiveProfile);
      expect(verdict.status).toBe('Move Indoors');
      expect(verdict.riskScore).toBeGreaterThanOrEqual(70);
    });
  });
});
