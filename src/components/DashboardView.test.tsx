import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { DashboardView } from './DashboardView';
import { AppProvider } from '../context/AppContext';
import * as openMeteo from '../services/openMeteo';
import { LiveAirData } from '../types';

describe('DashboardView Component & Integration Tests', () => {
  const mockAirData: LiveAirData = {
    city: 'New Delhi',
    country: 'India',
    latitude: 28.61,
    longitude: 77.20,
    fetchedAt: new Date().toISOString(),
    current: {
      aqi: 165,
      pm2_5: 82,
      pm10: 140,
      no2: 45,
      o3: 35,
      temp: 24,
      humidity: 50,
      windSpeed: 7,
    },
    hourly: {
      time: ['08:00', '10:00', '12:00', '14:00', '16:00', '18:00', '20:00', '22:00'],
      aqi: [180, 190, 165, 140, 130, 160, 200, 220],
      pm2_5: [90, 95, 82, 60, 50, 75, 100, 115],
      windSpeed: [4, 5, 7, 10, 12, 8, 5, 3],
    },
  };

  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it('renders live AQI score, city name, and health severity badge', async () => {
    vi.spyOn(openMeteo, 'fetchLiveAirAndWeather').mockResolvedValue(mockAirData);

    render(
      <AppProvider>
        <DashboardView onSelectTab={vi.fn()} />
      </AppProvider>
    );

    expect(await screen.findByText('New Delhi, India')).toBeInTheDocument();
    expect(screen.getByText('165')).toBeInTheDocument();
    expect(screen.getByText('Unhealthy')).toBeInTheDocument();
    expect(screen.getByText('Fine Particulates (PM2.5)')).toBeInTheDocument();
  });

  it('dynamically filters action plan cards when clicking timing pills', async () => {
    vi.spyOn(openMeteo, 'fetchLiveAirAndWeather').mockResolvedValue(mockAirData);

    render(
      <AppProvider>
        <DashboardView onSelectTab={vi.fn()} />
      </AppProvider>
    );

    await screen.findByText('Today\'s Air Action Plan');

    const commuteButton = screen.getByRole('button', { name: /^commute$/i });
    fireEvent.click(commuteButton);

    expect(screen.getByText('Wear Certified N95 / FFP2 Respirator')).toBeInTheDocument();

    const morningButton = screen.getByRole('button', { name: /^morning$/i });
    fireEvent.click(morningButton);

    expect(screen.queryByText('Wear Certified N95 / FFP2 Respirator')).not.toBeInTheDocument();
  });

  it('renders accessible error banner and retries sync when fetch fails', async () => {
    const fetchMock = vi
      .spyOn(openMeteo, 'fetchLiveAirAndWeather')
      .mockRejectedValueOnce(new Error('Network gateway timeout'))
      .mockResolvedValueOnce(mockAirData);

    render(
      <AppProvider>
        <DashboardView onSelectTab={vi.fn()} />
      </AppProvider>
    );

    expect(await screen.findByRole('alert')).toBeInTheDocument();
    expect(screen.getByText('Telemetry Connection Offline')).toBeInTheDocument();
    expect(screen.getByText('Network gateway timeout')).toBeInTheDocument();

    const retryButton = screen.getByRole('button', { name: /Retry Atmospheric Sync/i });
    await act(async () => {
      fireEvent.click(retryButton);
    });

    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('triggers onSelectTab with prompt when starter AI chips are clicked', async () => {
    vi.spyOn(openMeteo, 'fetchLiveAirAndWeather').mockResolvedValue(mockAirData);
    const mockSelectTab = vi.fn();

    render(
      <AppProvider>
        <DashboardView onSelectTab={mockSelectTab} />
      </AppProvider>
    );

    await screen.findByText('Ask Aeris Gemini Advisor');

    const starterChip = screen.getByRole('button', { name: /"Should the kids walk to school today\?"/i });
    fireEvent.click(starterChip);

    expect(mockSelectTab).toHaveBeenCalledWith('ai-advisor', 'Should the kids walk to school today?');
  });

  it('displays the 12-hour ventilation timeline status pill and time slots', async () => {
    vi.spyOn(openMeteo, 'fetchLiveAirAndWeather').mockResolvedValue(mockAirData);

    render(
      <AppProvider>
        <DashboardView onSelectTab={vi.fn()} />
      </AppProvider>
    );

    expect(await screen.findByText(/12-Hour Ventilation Timeline/i)).toBeInTheDocument();
    expect(screen.getByText(/FORECAST HORIZON \(\+10 HRS\)/i)).toBeInTheDocument();
  });

  it('renders all WHO guideline pollutant comparison bars', async () => {
    vi.spyOn(openMeteo, 'fetchLiveAirAndWeather').mockResolvedValue(mockAirData);

    render(
      <AppProvider>
        <DashboardView onSelectTab={vi.fn()} />
      </AppProvider>
    );

    expect(await screen.findByText(/Pollutant Concentrations vs. WHO Guidelines/i)).toBeInTheDocument();
    expect(screen.getByText(/Coarse Dust \(PM10\)/i)).toBeInTheDocument();
    expect(screen.getByText(/Nitrogen Dioxide \(NO₂\)/i)).toBeInTheDocument();
    expect(screen.getByText(/Ozone \(O₃\)/i)).toBeInTheDocument();
  });

  it('collapses and expands action plan assumptions and scientific rationale', async () => {
    vi.spyOn(openMeteo, 'fetchLiveAirAndWeather').mockResolvedValue(mockAirData);

    render(
      <AppProvider>
        <DashboardView onSelectTab={vi.fn()} />
      </AppProvider>
    );

    await screen.findByText('Today\'s Air Action Plan');

    // Initially assumptions are collapsed
    expect(screen.queryByText(/Assumes continuous tight facial seal/i)).not.toBeInTheDocument();

    // Click accordion trigger
    const accordions = screen.getAllByRole('button', { name: /Why it matters & Assumptions/i });
    fireEvent.click(accordions[0]);

    expect(await screen.findByText(/Assumptions:/i)).toBeInTheDocument();
  });
});
