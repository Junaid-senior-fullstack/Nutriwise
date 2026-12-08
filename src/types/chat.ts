export type ConversationCategory =
  | 'All'
  | 'Nutrition'
  | 'Diet Plan'
  | 'Hydration'
  | 'Fitness'
  | 'Wellness';

export interface ChatAttachment {
  id: string;
  name: string;
  sizeLabel: string;
  type: string;
  base64Data?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  isMock?: boolean;
  attachments?: ChatAttachment[];
}

export interface ChatConversation {
  id: string;
  title: string;
  category: Exclude<ConversationCategory, 'All'>;
  updatedAt: string;
  messages: ChatMessage[];
}

export interface NutritionChatContext {
  calories: number;
  calorieTarget: number;
  protein: number;
  proteinTarget: number;
  carbs: number;
  carbsTarget: number;
  fat: number;
  fatTarget: number;
}

export interface AiChatRequest {
  conversationId: string;
  prompt: string;
  history: ChatMessage[];
  attachments?: ChatAttachment[];
  nutritionContext?: NutritionChatContext;
}

export interface AiChatResponse {
  content: string;
  isMock: boolean;
  providerLabel: string;
}

export interface AiChatService {
  readonly providerName: string;
  readonly isMockProvider: boolean;
  generateReply(request: AiChatRequest): Promise<AiChatResponse>;
}
