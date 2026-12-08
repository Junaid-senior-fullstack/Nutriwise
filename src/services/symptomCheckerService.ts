import { SymptomAnalysisResult, SymptomCheckRequest } from '../types/healthTools';
import {
  extractGeminiErrorMessage,
  generateWithRetry,
  getGeminiClient,
  normalizeStringList,
  parseJsonResponse,
} from './geminiClient';

export async function analyzeSymptomsWithAi(
  request: SymptomCheckRequest
): Promise<SymptomAnalysisResult> {
  const symptoms = Array.isArray(request.symptoms)
    ? request.symptoms
        .filter((s): s is string => typeof s === 'string' && s.trim().length > 0)
        .map((s) => s.trim())
    : [];
  const additionalSymptoms = Array.isArray(request.additionalSymptoms)
    ? request.additionalSymptoms
        .filter((s): s is string => typeof s === 'string' && s.trim().length > 0)
        .map((s) => s.trim())
    : [];
  const notes = typeof request.notes === 'string' ? request.notes.trim() : '';
  const onset =
    typeof request.onset === 'string' && request.onset.trim()
      ? request.onset.trim()
      : 'Not specified';
  const severity =
    request.severity === 'moderate' || request.severity === 'severe'
      ? request.severity
      : 'mild';

  if (symptoms.length === 0 && !notes) {
    throw new Error(
      'Please select at least one symptom or add a custom symptom/note before analyzing.'
    );
  }

  const ai = getGeminiClient();
  if (!ai) {
    throw new Error(
      'Gemini API key is not configured. Please add your key in Settings > AI Configuration or set VITE_GEMINI_API_KEY.'
    );
  }

  const nutritionLine = request.nutritionContext
    ? `Today's logged nutrition in NutriWise: ${request.nutritionContext.calories}/${request.nutritionContext.calorieTarget} kcal, Protein ${request.nutritionContext.protein}/${request.nutritionContext.proteinTarget}g, Carbs ${request.nutritionContext.carbs}/${request.nutritionContext.carbsTarget}g, Fat ${request.nutritionContext.fat}/${request.nutritionContext.fatTarget}g.`
    : '';

  const systemInstruction = [
    'You are the NutriWise AI Symptom & Wellness Guidance Assistant.',
    'Your role is educational wellness triage ONLY. Never diagnose diseases, never claim certainty, and never prescribe medications.',
    'Carefully review ALL reported symptoms (including any user-written custom symptoms and notes) for red-flag symptoms such as chest pain/pressure, shortness of breath, fainting/confusion, severe pain, high fever, uncontrolled bleeding, or neurological deficits.',
    'If the user wrote custom symptoms or notes in Roman Urdu or Urdu, respond in clear, natural Roman Urdu (while keeping medical safety terms easy to understand). Otherwise respond in clear, empathetic English.',
    'Return ONLY valid JSON matching this exact shape:',
    '{',
    '  "urgencyLevel": "routine" | "monitor" | "urgent",',
    '  "headline": "Short 4-8 word summary title",',
    '  "summary": "2-3 concise sentences summarizing the symptom picture and context.",',
    '  "possibleFactors": ["3-4 non-diagnostic everyday/wellness possibilities to discuss with a clinician"],',
    '  "selfCareTips": ["3-4 safe, practical lifestyle, hydration, rest, or nutrition steps tailored to the symptoms"],',
    '  "whenToSeekCare": ["2-3 specific warning signs or timelines that warrant seeing a doctor or urgent care"],',
    '  "questionsForDoctor": ["2-3 helpful questions the user can ask a healthcare professional"]',
    '}',
  ].join('\n');

  const userPrompt = [
    `Primary / custom symptoms: ${symptoms.length > 0 ? symptoms.join(', ') : 'None selected (see notes)'}`,
    `Onset / duration: ${onset}`,
    `Severity: ${severity}`,
    `Additional symptoms / factors: ${additionalSymptoms.length > 0 ? additionalSymptoms.join(', ') : 'None reported'}`,
    notes ? `User's custom notes / context: ${notes}` : '',
    nutritionLine,
    request.hasClientRedFlag
      ? 'Note: User selected severe intensity or a potential red-flag option.'
      : '',
  ]
    .filter(Boolean)
    .join('\n');

  try {
    const { text, model } = await generateWithRetry(
      ai,
      [{ role: 'user', parts: [{ text: userPrompt }] }],
      systemInstruction,
      { responseMimeType: 'application/json' }
    );

    const parsed = parseJsonResponse<Record<string, unknown>>(text);
    const rawUrgency = parsed?.urgencyLevel;
    const urgencyLevel =
      rawUrgency === 'urgent' || rawUrgency === 'monitor' || rawUrgency === 'routine'
        ? rawUrgency
        : request.hasClientRedFlag || severity === 'severe'
          ? 'urgent'
          : 'routine';

    return {
      urgencyLevel:
        request.hasClientRedFlag || severity === 'severe' ? 'urgent' : urgencyLevel,
      headline:
        typeof parsed?.headline === 'string' && parsed.headline.trim()
          ? parsed.headline.trim()
          : urgencyLevel === 'urgent'
            ? 'Prompt Medical Review Advised'
            : 'Personalized Wellness Guidance',
      summary:
        typeof parsed?.summary === 'string' && parsed.summary.trim()
          ? parsed.summary.trim()
          : text.trim(),
      possibleFactors: normalizeStringList(parsed?.possibleFactors, [
        'Hydration, sleep quality, stress, or recent dietary changes can influence everyday symptoms.',
      ]),
      selfCareTips: normalizeStringList(parsed?.selfCareTips, [
        'Rest, stay hydrated, and track when symptoms improve or worsen over the next 24–48 hours.',
      ]),
      whenToSeekCare: normalizeStringList(parsed?.whenToSeekCare, [
        'Seek prompt medical care if symptoms worsen, persist beyond several days, or include chest pain, trouble breathing, or fainting.',
      ]),
      questionsForDoctor: normalizeStringList(parsed?.questionsForDoctor, [
        'Could my recent diet, sleep, or hydration habits be contributing to these symptoms?',
      ]),
      model,
    };
  } catch (err) {
    throw new Error(extractGeminiErrorMessage(err));
  }
}
