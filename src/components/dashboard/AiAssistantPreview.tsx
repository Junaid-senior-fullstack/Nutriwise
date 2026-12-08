import React, { useEffect, useRef, useState } from 'react';
import { AlertCircle, ArrowUpRight, Bot, Send } from 'lucide-react';
import { useNavigation } from '../../context/NavigationContext';
import { useNutrition } from '../../context/NutritionContext';
import { AI_SUGGESTED_QUESTIONS } from '../../data/dashboardMock';
import { aiChatService } from '../../services/aiChatService';
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui';

const AI_AVATAR_URL = '/src/assets/images/ai_assistant_avatar_1796225745065.jpg';

interface PreviewMessage {
  id: string;
  sender: 'assistant' | 'user';
  text: string;
}

export function AiAssistantPreview() {
  const { navigate } = useNavigation();
  const { targets, totals } = useNutrition();
  const remainingKcal = Math.max(0, targets.calories - totals.calories);
  const remainingProtein = Math.max(0, targets.protein - totals.protein);

  const [messages, setMessages] = useState<PreviewMessage[]>([
    {
      id: 'msg-welcome',
      sender: 'assistant',
      text: `Hello Elena. Your nutrition log currently shows ${remainingKcal} kcal and ${remainingProtein} g protein remaining today. Ask me about dinner ideas, hydration timing, or macro balance.`,
    },
  ]);
  const [draft, setDraft] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [avatarFailed, setAvatarFailed] = useState(false);
  const feedRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (feedRef.current) {
      feedRef.current.scrollTop = feedRef.current.scrollHeight;
    }
  }, [messages, isSending]);

  const sendPrompt = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isSending) return;

    const priorHistory = messages.slice(1).map((m) => ({
      id: m.id,
      role: m.sender,
      content: m.text,
      timestamp: '',
    }));

    const userMsg: PreviewMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setDraft('');
    setErrorMsg('');
    setIsSending(true);

    try {
      const response = await aiChatService.generateReply({
        conversationId: 'dashboard-preview',
        prompt: trimmed,
        history: priorHistory,
        nutritionContext: {
          calories: totals.calories,
          calorieTarget: targets.calories,
          protein: totals.protein,
          proteinTarget: targets.protein,
          carbs: totals.carbs,
          carbsTarget: targets.carbs,
          fat: totals.fat,
          fatTarget: targets.fat,
        },
      });

      const replyMsg: PreviewMessage = {
        id: `ai-${Date.now()}`,
        sender: 'assistant',
        text: response.content,
      };
      setMessages((prev) => [...prev, replyMsg]);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Unable to reach NutriWise AI right now. Please try again.'
      );
    } finally {
      setIsSending(false);
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    void sendPrompt(draft);
  };

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="border-b border-slate-100 dark:border-slate-800/80 pb-4">
        <div className="flex items-center gap-3.5 min-w-0">
          {!avatarFailed ? (
            <img
              src={AI_AVATAR_URL}
              alt="NutriWise AI Health Assistant"
              referrerPolicy="no-referrer"
              onError={() => setAvatarFailed(true)}
              className="w-11 h-11 rounded-full object-cover border border-emerald-200 dark:border-emerald-800 shrink-0"
            />
          ) : (
            <div className="w-11 h-11 rounded-full bg-[#059669] text-white flex items-center justify-center shrink-0">
              <Bot className="w-5 h-5" />
            </div>
          )}
          <div className="min-w-0">
            <CardTitle>AI Health Assistant</CardTitle>
            <CardDescription className="mt-0.5 truncate">
              Powered by {aiChatService.providerName} · Live Nutrition Context
            </CardDescription>
          </div>
        </div>

        <Button
          variant="secondary"
          size="sm"
          onClick={() => navigate('ai-chat')}
          rightIcon={<ArrowUpRight className="w-3.5 h-3.5" />}
        >
          Open Full Chat
        </Button>
      </CardHeader>

      <CardContent className="pt-5 flex-1 flex flex-col justify-between gap-4">
        {/* Conversation Feed */}
        <div ref={feedRef} className="space-y-3 max-h-56 overflow-y-auto pr-1">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[88%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                  msg.sender === 'user'
                    ? 'bg-[#059669] text-white rounded-br-sm'
                    : 'bg-slate-100 dark:bg-slate-800/90 text-slate-800 dark:text-slate-200 rounded-bl-sm'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          {isSending && (
            <div className="flex justify-start">
              <div className="rounded-2xl rounded-bl-sm px-4 py-2.5 bg-slate-100 dark:bg-slate-800/90 text-xs text-slate-500 dark:text-slate-400">
                Thinking...
              </div>
            </div>
          )}
        </div>

        {errorMsg && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-xl px-3 py-2 bg-rose-50 dark:bg-rose-950/35 border border-rose-200 dark:border-rose-900/50 text-xs text-rose-700 dark:text-rose-300"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Suggested Questions + Input */}
        <div className="space-y-3 pt-3 border-t border-slate-100 dark:border-slate-800/80">
          <div className="flex flex-wrap gap-2">
            {AI_SUGGESTED_QUESTIONS.map((question) => (
              <button
                key={question}
                type="button"
                disabled={isSending}
                onClick={() => void sendPrompt(question)}
                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-50 hover:bg-emerald-50 text-slate-700 hover:text-[#065F46] border border-slate-200/80 hover:border-emerald-200 dark:bg-slate-800/70 dark:hover:bg-emerald-950/60 dark:text-slate-300 dark:hover:text-emerald-300 dark:border-slate-700 transition-colors cursor-pointer text-left disabled:opacity-50"
              >
                {question}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              disabled={isSending}
              placeholder="Ask a nutrition or wellness question..."
              aria-label="Ask AI Health Assistant"
              className="flex-1 h-10 px-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 border border-slate-200 dark:border-slate-700 focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:border-[#059669] focus:ring-2 focus:ring-[#059669]/20 transition-all disabled:opacity-60"
            />
            <Button
              type="submit"
              variant="primary"
              size="md"
              disabled={!draft.trim() || isSending}
              rightIcon={<Send className="w-4 h-4" />}
            >
              Send
            </Button>
          </form>
        </div>
      </CardContent>
    </Card>
  );
}
