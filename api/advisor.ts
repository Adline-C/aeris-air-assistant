import { GoogleGenAI } from '@google/genai';

/**
 * In-memory sliding window rate limiter tracking IP request frequencies
 */
export const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
export const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute
export const MAX_REQUESTS_PER_WINDOW = 10;

/**
 * Expected request payload structure
 */
export interface LiveContextPayload {
  city: string;
  aqi: number;
  pm2_5: number;
  windSpeed: number;
  household: {
    hasChildren: boolean;
    hasSeniors: boolean;
    hasRespiratorySensitivity: boolean;
    primaryCommute: string;
  };
  userQuery: string;
}

export interface ApiRequest {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  socket?: { remoteAddress?: string };
  body?: string | LiveContextPayload;
}

export interface ApiResponse {
  statusCode: number;
  headers: Record<string, string>;
  body: unknown;
  setHeader(name: string, value: string): void;
  status(code: number): ApiResponse;
  json(data: unknown): ApiResponse;
  end(): void;
}

/**
 * Creates a mock or standardized API response helper
 */
export function createResponseHelper(res: {
  setHeader?: (name: string, value: string) => void;
  status?: (code: number) => unknown;
  json?: (data: unknown) => unknown;
  end?: () => void;
}): ApiResponse {
  const customRes: ApiResponse = {
    statusCode: 200,
    headers: {},
    body: null,
    setHeader(name: string, value: string) {
      customRes.headers[name] = value;
      if (res.setHeader) res.setHeader(name, value);
    },
    status(code: number) {
      customRes.statusCode = code;
      if (res.status) res.status(code);
      return customRes;
    },
    json(data: unknown) {
      customRes.body = data;
      if (res.json) res.json(data);
      return customRes;
    },
    end() {
      if (res.end) res.end();
    },
  };
  return customRes;
}

/**
 * Vercel Serverless Function Handler for Gemini AI Advisor
 */
export default async function handler(req: ApiRequest, rawRes: unknown): Promise<void> {
  const res = createResponseHelper(rawRes as Parameters<typeof createResponseHelper>[0]);

  // CORS Headers
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST,OPTIONS');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed. Use POST.' });
    return;
  }

  // Rate Limiting by IP
  const forwardedHeader = req.headers['x-forwarded-for'];
  const clientIp =
    (typeof forwardedHeader === 'string'
      ? forwardedHeader.split(',')[0].trim()
      : Array.isArray(forwardedHeader)
      ? forwardedHeader[0].trim()
      : undefined) ||
    req.socket?.remoteAddress ||
    'unknown-ip';

  const now = Date.now();
  const clientBucket = rateLimitMap.get(clientIp);

  if (clientBucket && now < clientBucket.resetAt) {
    if (clientBucket.count >= MAX_REQUESTS_PER_WINDOW) {
      res.status(429).json({
        error: 'Too many requests. Please wait a minute before consulting the AI advisor again.',
      });
      return;
    }
    clientBucket.count++;
  } else {
    rateLimitMap.set(clientIp, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    });
  }

  try {
    const body: LiveContextPayload =
      typeof req.body === 'string' ? (JSON.parse(req.body) as LiveContextPayload) : (req.body as LiveContextPayload);

    if (!body || typeof body !== 'object') {
      res.status(400).json({ error: 'Invalid payload: body must be an object' });
      return;
    }

    const { city, aqi, pm2_5, windSpeed, household, userQuery } = body;

    // Strict validation
    if (!userQuery || typeof userQuery !== 'string' || userQuery.trim().length === 0) {
      res.status(400).json({ error: 'userQuery is required' });
      return;
    }

    if (userQuery.length > 500) {
      res.status(400).json({ error: 'userQuery exceeds 500 character limit' });
      return;
    }

    if (typeof aqi !== 'number' || !Number.isFinite(aqi)) {
      res.status(400).json({ error: 'Valid numerical AQI context is required' });
      return;
    }

    const sanitizedCity = String(city || 'Unknown City').slice(0, 80);
    const validatedAqi = Math.round(aqi);
    const validatedPm25 = Number.isFinite(pm2_5) ? Math.round(pm2_5) : 15;
    const validatedWind = Number.isFinite(windSpeed) ? Math.round(windSpeed) : 5;

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      const fallbackResponse = `**Live Urban Advisory for ${sanitizedCity} (AQI ${validatedAqi}, PM2.5 ${validatedPm25} µg/m³):**

• **Immediate Exposure Protection**: With current particulate concentrations, ensure windows remain closed during peak morning traffic.
• **Household Considerations**: ${household?.hasRespiratorySensitivity ? 'Given registered respiratory sensitivity, run HEPA filtration continuously and avoid outdoor aerobic workouts.' : 'Maintain standard vigilance.'}
• **Commute Recommendation**: Prioritize closed cabin transit or wear an N95 respirator if walking along arterial roadways.
• **Indoor Action**: Damp-mop hard floors to trap settled fine soot instead of sweeping.`;

      res.status(200).json({ advice: fallbackResponse, source: 'grounded-engine' });
      return;
    }

    const ai = new GoogleGenAI({ apiKey });

    const prompt = `You are Aeris, a calm, precise, and scientifically grounded Urban Air Quality & Daily Routine Advisor.
Analyze the following live atmospheric context and household profile to give actionable, empathetic, bulleted mitigation advice.

CONTEXT:
- City: ${sanitizedCity}
- Real-Time US AQI: ${validatedAqi}
- PM2.5 Concentration: ${validatedPm25} µg/m³
- Surface Wind Speed: ${validatedWind} km/h
- Household Profile:
  * Children Present: ${household?.hasChildren ? 'Yes' : 'No'}
  * Seniors Present: ${household?.hasSeniors ? 'Yes' : 'No'}
  * Respiratory / Cardiovascular Sensitivities: ${household?.hasRespiratorySensitivity ? 'Yes (Asthma/COPD/Heart)' : 'No'}
  * Primary Commute: ${household?.primaryCommute || 'Public Transit'}

USER QUESTION: "${userQuery.trim()}"

GUIDELINES:
1. Provide a succinct 1-sentence atmospheric assessment.
2. Provide 3 to 4 clear, high-impact bullet points specifying What, When, and Why.
3. Keep tone rational, practical, and non-alarmist.
4. Bold key actions for quick reading.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    const advice = response.text || 'Unable to generate tailored advice at this time.';

    res.status(200).json({ advice, source: 'gemini-2.5-flash' });
  } catch (error: unknown) {
    const errorMsg = error instanceof Error ? error.message : 'Unknown server error';
    res.status(500).json({
      error: 'An unexpected error occurred while communicating with the atmospheric advisor.',
      details: errorMsg,
    });
  }
}
