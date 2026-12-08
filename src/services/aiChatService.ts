import type { Content, Part } from '@google/genai';
import {
  AiChatRequest,
  AiChatResponse,
  AiChatService,
  ChatAttachment,
  ChatMessage,
  NutritionChatContext,
} from '../types/chat';
import {
  extractGeminiErrorMessage,
  generateWithRetry,
  getGeminiClient,
} from './geminiClient';

const SUPPORTED_INLINE_MIME_PREFIXES = ['image/', 'audio/', 'video/'];
const SUPPORTED_INLINE_MIME_TYPES = new Set([
  'application/pdf',
  'text/plain',
  'text/csv',
]);

function isSupportedInlineMime(mimeType: string): boolean {
  if (!mimeType) return false;
  if (SUPPORTED_INLINE_MIME_TYPES.has(mimeType)) return true;
  return SUPPORTED_INLINE_MIME_PREFIXES.some((prefix) => mimeType.startsWith(prefix));
}

function buildSystemInstruction(nutritionContext?: NutritionChatContext): string {
  const baseInstructions = [
    'You are the NutriWise AI Health & Nutrition Assistant ("Smarter Nutrition. Better Health.").',
    'Provide clear, empathetic, practical, evidence-informed guidance on nutrition, balanced meal planning, hydration, fitness habits, BMI context, and everyday preventive wellness.',
    'Keep responses concise and easy to scan—use short paragraphs or clean bullet points when outlining meal ideas or actionable steps. Reply in the same language the user writes in (for example, English, Roman Urdu, etc.).',
    'Safety rules: You provide general wellness and educational information only. Never diagnose medical conditions, never prescribe medications, and clearly advise consulting a licensed healthcare professional or seeking urgent medical care if the user mentions severe or red-flag symptoms (such as chest pain, trouble breathing, fainting, high fever, or severe persistent pain).',
  ];

  if (nutritionContext) {
    baseInstructions.push(
      `Today's live NutriWise Food Diary totals for this user: ${nutritionContext.calories} / ${nutritionContext.calorieTarget} kcal, Protein ${nutritionContext.protein} / ${nutritionContext.proteinTarget} g, Carbs ${nutritionContext.carbs} / ${nutritionContext.carbsTarget} g, Fat ${nutritionContext.fat} / ${nutritionContext.fatTarget} g. Reference these real numbers naturally when relevant to the user's question.`
    );
  }

  return baseInstructions.join('\n\n');
}

function buildContents(
  prompt: string,
  history: ChatMessage[] = [],
  attachments: ChatAttachment[] = []
): Content[] {
  const trimmedHistory = history
    .filter(
      (item) =>
        item &&
        !item.isMock &&
        typeof item.content === 'string' &&
        item.content.trim().length > 0
    )
    .slice(-14);

  const firstUserIdx = trimmedHistory.findIndex((item) => item.role === 'user');
  const validHistory = firstUserIdx >= 0 ? trimmedHistory.slice(firstUserIdx) : [];

  const contents: Content[] = validHistory.map((item) => ({
    role: item.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: item.content }],
  }));

  const currentParts: Part[] = [];
  const unsupportedAttachmentNames: string[] = [];

  for (const att of attachments) {
    if (att.base64Data && isSupportedInlineMime(att.type)) {
      currentParts.push({
        inlineData: {
          mimeType: att.type,
          data: att.base64Data,
        },
      });
    } else if (att.name) {
      unsupportedAttachmentNames.push(att.name);
    }
  }

  const attachmentNote =
    unsupportedAttachmentNames.length > 0
      ? `\n\n[Attached file reference: ${unsupportedAttachmentNames.join(', ')}]`
      : '';

  currentParts.push({
    text: `${prompt.trim()}${attachmentNote}`.trim(),
  });

  contents.push({
    role: 'user',
    parts: currentParts,
  });

  return contents;
}

/**
 * NutriWise AI Chat Service Layer (Client-side via Google Gemini SDK)
 */
class GeminiAiChatService implements AiChatService {
  readonly providerName = 'Gemini 4 Hydrogen';
  readonly isMockProvider = false;

  async generateReply(request: AiChatRequest): Promise<AiChatResponse> {
    const prompt = request.prompt.trim();
    const attachments = request.attachments ?? [];

    if (!prompt && attachments.length === 0) {
      throw new Error('Please enter a message or attach a file before sending.');
    }

    const ai = getGeminiClient();
    if (!ai) {
      throw new Error(
        'Gemini API key is not configured. Please add your key in Settings > AI Configuration or set VITE_GEMINI_API_KEY.'
      );
    }

    try {
      const contents = buildContents(
        prompt || 'Please review the attached health/nutrition file and summarize key insights.',
        request.history,
        attachments
      );
      const systemInstruction = buildSystemInstruction(request.nutritionContext);
      const { text } = await generateWithRetry(ai, contents, systemInstruction);

      return {
        content: text,
        isMock: false,
        providerLabel: this.providerName,
      };
    } catch (err) {
      throw new Error(extractGeminiErrorMessage(err));
    }
  }
}

export const aiChatService: AiChatService = new GeminiAiChatService();
