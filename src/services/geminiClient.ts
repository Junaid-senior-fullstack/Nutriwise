import { GoogleGenAI } from '@google/genai';

const API_KEY_STORAGE_KEY = 'nutriwise-gemini-api-key';

export const GEMINI_MODEL =
  (import.meta.env.VITE_GEMINI_MODEL as string | undefined)?.trim() ||
  'gemini-3.5-flash-lite';

const GEMINI_FALLBACK_MODELS = [
  'gemini-flash-lite-latest',
  'gemini-3.1-flash-lite',
  'gemini-3.5-flash',
];

export function getStoredGeminiApiKey(): string {
  try {
    return localStorage.getItem(API_KEY_STORAGE_KEY)?.trim() || '';
  } catch {
    return '';
  }
}

export function setStoredGeminiApiKey(apiKey: string): void {
  try {
    const trimmed = apiKey.trim();
    if (trimmed) {
      localStorage.setItem(API_KEY_STORAGE_KEY, trimmed);
    } else {
      localStorage.removeItem(API_KEY_STORAGE_KEY);
    }
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

export function getEnvGeminiApiKey(): string {
  const envKey = (import.meta.env.VITE_GEMINI_API_KEY as string | undefined)?.trim() || '';
  if (!envKey || envKey === 'MY_GEMINI_API_KEY') {
    return '';
  }
  return envKey;
}

export function getActiveGeminiApiKey(): string {
  return getStoredGeminiApiKey() || getEnvGeminiApiKey();
}

export function getGeminiClient(): GoogleGenAI | null {
  const apiKey = getActiveGeminiApiKey();
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      timeout: 25000,
    },
  });
}

export function extractTextFromResponse(response: {
  text?: string;
  candidates?: Array<{
    finishReason?: string;
    content?: { parts?: Array<{ text?: string; thought?: boolean }> };
  }>;
}): string {
  const directText = response.text?.trim();
  if (directText) {
    return directText;
  }

  const parts = response.candidates?.[0]?.content?.parts ?? [];
  return parts
    .filter((part) => !part.thought && typeof part.text === 'string')
    .map((part) => part.text ?? '')
    .join('')
    .trim();
}

export function extractGeminiErrorMessage(err: unknown): string {
  const errObj = err as { status?: number; code?: number; message?: string };
  let rawMessage = errObj?.message || String(err || 'Unknown Gemini API error');

  try {
    const parsed = JSON.parse(rawMessage) as {
      error?: { message?: string; code?: number };
    };
    if (parsed?.error?.message) {
      rawMessage = parsed.error.message;
    }
  } catch {
    // rawMessage is plain text
  }

  const status = typeof errObj?.status === 'number' ? errObj.status : 502;
  const upper = rawMessage.toUpperCase();

  if (status === 400 && (upper.includes('API_KEY_INVALID') || upper.includes('API KEY'))) {
    return 'Your Gemini API key appears invalid. Please check or update it in Settings > AI Configuration.';
  }
  if (status === 403 || upper.includes('PERMISSION_DENIED')) {
    return 'Permission denied by Gemini API. Please check your Gemini API key in Settings > AI Configuration.';
  }
  if (status === 404 || upper.includes('NOT_FOUND')) {
    return `Gemini model "${GEMINI_MODEL}" was not found or is unavailable.`;
  }
  if (status === 429 || upper.includes('RESOURCE_EXHAUSTED')) {
    return 'Gemini API quota or rate limit exceeded. Please wait a moment or try another API key in Settings.';
  }

  return (
    rawMessage ||
    'Unable to get a response from Gemini AI right now. Please try again in a moment.'
  );
}

export async function generateWithRetry(
  ai: GoogleGenAI,
  contents: Parameters<GoogleGenAI['models']['generateContent']>[0]['contents'],
  systemInstruction: string,
  extraConfig?: { responseMimeType?: string }
): Promise<{ text: string; model: string }> {
  const models = Array.from(new Set([GEMINI_MODEL, ...GEMINI_FALLBACK_MODELS]));
  let lastError: unknown;

  for (let i = 0; i < models.length; i++) {
    const model = models[i];
    try {
      const response = await ai.models.generateContent({
        model,
        contents,
        config: {
          systemInstruction,
          ...extraConfig,
        },
      });
      const text = extractTextFromResponse(response);
      if (!text) {
        const finishReason = response.candidates?.[0]?.finishReason;
        throw new Error(
          finishReason
            ? `Gemini returned no text output (finishReason: ${finishReason}).`
            : 'Gemini returned an empty response.'
        );
      }
      return { text, model };
    } catch (err) {
      lastError = err;
      const errObj = err as { status?: number };
      const status = typeof errObj?.status === 'number' ? errObj.status : 500;
      const isFatalClientError = status === 400 || status === 401 || status === 403;
      if (isFatalClientError || i === models.length - 1) {
        throw err;
      }
      await new Promise((resolve) => setTimeout(resolve, 350));
    }
  }

  throw lastError;
}

export function parseJsonResponse<T>(rawText: string): T | null {
  const cleaned = rawText
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  try {
    return JSON.parse(cleaned) as T;
  } catch {
    const firstBrace = cleaned.indexOf('{');
    const lastBrace = cleaned.lastIndexOf('}');
    if (firstBrace >= 0 && lastBrace > firstBrace) {
      try {
        return JSON.parse(cleaned.slice(firstBrace, lastBrace + 1)) as T;
      } catch {
        return null;
      }
    }
    return null;
  }
}

export function normalizeStringList(value: unknown, fallback: string[]): string[] {
  if (!Array.isArray(value)) return fallback;
  const items = value
    .filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
    .map((item) => item.trim());
  return items.length > 0 ? items.slice(0, 5) : fallback;
}
