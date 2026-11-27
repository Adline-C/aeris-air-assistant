import { describe, it, expect, beforeEach, vi } from 'vitest';

const mockGenerateContent = vi.fn();

vi.mock('@google/genai', () => {
  return {
    GoogleGenAI: class {
      models = {
        generateContent: mockGenerateContent,
      };
    },
  };
});

import handler, { rateLimitMap, ApiRequest } from './advisor';

describe('Vercel Serverless Function: api/advisor', () => {
  beforeEach(() => {
    rateLimitMap.clear();
    delete process.env.GEMINI_API_KEY;
    mockGenerateContent.mockReset();
  });

  function createMockResponse() {
    const res: {
      statusCode: number;
      headers: Record<string, string>;
      body: unknown;
      setHeader: (name: string, value: string) => void;
      status: (code: number) => typeof res;
      json: (data: unknown) => typeof res;
      end: () => void;
    } = {
      statusCode: 200,
      headers: {},
      body: null,
      setHeader(name: string, value: string) {
        this.headers[name] = value;
      },
      status(code: number) {
        this.statusCode = code;
        return this;
      },
      json(data: unknown) {
        this.body = data;
        return this;
      },
      end() {},
    };
    return res;
  }

  it('handles CORS OPTIONS preflight request with 200', async () => {
    const req: ApiRequest = {
      method: 'OPTIONS',
      headers: {},
    };
    const res = createMockResponse();

    await handler(req, res);
    expect(res.statusCode).toBe(200);
    expect(res.headers['Access-Control-Allow-Origin']).toBe('*');
  });

  it('rejects non-POST HTTP methods with 405 Method Not Allowed', async () => {
    const req: ApiRequest = {
      method: 'GET',
      headers: {},
    };
    const res = createMockResponse();

    await handler(req, res);
    expect(res.statusCode).toBe(405);
    expect((res.body as { error: string }).error).toContain('Method not allowed');
  });

  it('returns 400 when userQuery is missing or empty', async () => {
    const req: ApiRequest = {
      method: 'POST',
      headers: { 'x-forwarded-for': '127.0.0.1' },
      body: {
        city: 'New Delhi',
        aqi: 180,
        pm2_5: 85,
        windSpeed: 6,
        household: {
          hasChildren: true,
          hasSeniors: false,
          hasRespiratorySensitivity: true,
          primaryCommute: 'transit',
        },
        userQuery: '   ',
      },
    };
    const res = createMockResponse();

    await handler(req, res);
    expect(res.statusCode).toBe(400);
    expect((res.body as { error: string }).error).toBe('userQuery is required');
  });

  it('returns 400 when userQuery exceeds 500 characters', async () => {
    const longQuery = 'A'.repeat(501);
    const req: ApiRequest = {
      method: 'POST',
      headers: { 'x-forwarded-for': '127.0.0.1' },
      body: {
        city: 'New Delhi',
        aqi: 180,
        pm2_5: 85,
        windSpeed: 6,
        household: {
          hasChildren: true,
          hasSeniors: false,
          hasRespiratorySensitivity: false,
          primaryCommute: 'car',
        },
        userQuery: longQuery,
      },
    };
    const res = createMockResponse();

    await handler(req, res);
    expect(res.statusCode).toBe(400);
    expect((res.body as { error: string }).error).toContain('exceeds 500 character limit');
  });

  it('returns 400 when numerical AQI context is missing or non-finite', async () => {
    const req: ApiRequest = {
      method: 'POST',
      headers: { 'x-forwarded-for': '127.0.0.1' },
      body: {
        city: 'New Delhi',
        aqi: NaN,
        pm2_5: 85,
        windSpeed: 6,
        household: {
          hasChildren: false,
          hasSeniors: false,
          hasRespiratorySensitivity: false,
          primaryCommute: 'transit',
        },
        userQuery: 'Is it safe outside?',
      },
    };
    const res = createMockResponse();

    await handler(req, res);
    expect(res.statusCode).toBe(400);
    expect((res.body as { error: string }).error).toContain('Valid numerical AQI context is required');
  });

  it('enforces in-memory sliding window rate limiting (429 after 10 requests)', async () => {
    const ip = '192.168.1.100';
    const payload = {
      city: 'Paris',
      aqi: 45,
      pm2_5: 12,
      windSpeed: 10,
      household: {
        hasChildren: false,
        hasSeniors: false,
        hasRespiratorySensitivity: false,
        primaryCommute: 'bike',
      },
      userQuery: 'Can I bike to work?',
    };

    for (let i = 0; i < 10; i++) {
      const req: ApiRequest = {
        method: 'POST',
        headers: { 'x-forwarded-for': ip },
        body: payload,
      };
      const res = createMockResponse();
      await handler(req, res);
      expect(res.statusCode).toBe(200);
    }

    const overReq: ApiRequest = {
      method: 'POST',
      headers: { 'x-forwarded-for': ip },
      body: payload,
    };
    const overRes = createMockResponse();
    await handler(overReq, overRes);

    expect(overRes.statusCode).toBe(429);
    expect((overRes.body as { error: string }).error).toContain('Too many requests');
  });

  it('returns deterministic grounded fallback advice when GEMINI_API_KEY is not set', async () => {
    const req: ApiRequest = {
      method: 'POST',
      headers: { 'x-forwarded-for': '10.0.0.5' },
      body: {
        city: 'Delhi',
        aqi: 220,
        pm2_5: 110,
        windSpeed: 4,
        household: {
          hasChildren: true,
          hasSeniors: false,
          hasRespiratorySensitivity: true,
          primaryCommute: 'transit',
        },
        userQuery: 'What precautions should we take for the baby?',
      },
    };
    const res = createMockResponse();

    await handler(req, res);
    expect(res.statusCode).toBe(200);
    const body = res.body as { advice: string; source: string };
    expect(body.source).toBe('grounded-engine');
    expect(body.advice).toContain('Delhi (AQI 220, PM2.5 110 µg/m³)');
    expect(body.advice).toContain('registered respiratory sensitivity');
  });

  it('calls Gemini SDK when GEMINI_API_KEY is configured and returns model text', async () => {
    process.env.GEMINI_API_KEY = 'test-gemini-key';

    mockGenerateContent.mockResolvedValueOnce({
      text: '• **Morning Transit**: Wear certified N95.\n• **HEPA Filtering**: Run at maximum.',
    });

    const req: ApiRequest = {
      method: 'POST',
      headers: { 'x-forwarded-for': '10.0.0.8' },
      body: {
        city: 'Tokyo',
        aqi: 60,
        pm2_5: 18,
        windSpeed: 12,
        household: {
          hasChildren: false,
          hasSeniors: false,
          hasRespiratorySensitivity: false,
          primaryCommute: 'walk',
        },
        userQuery: 'Can I take a walk outside?',
      },
    };
    const res = createMockResponse();

    await handler(req, res);
    expect(res.statusCode).toBe(200);
    const body = res.body as { advice: string; source: string };
    expect(body.source).toBe('gemini-2.5-flash');
    expect(body.advice).toContain('Morning Transit');
  });
});
