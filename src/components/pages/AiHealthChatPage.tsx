import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AlertCircle, Bot, History, RotateCcw, ShieldAlert, X } from 'lucide-react';
import { useNutrition } from '../../context/NutritionContext';
import { INITIAL_CONVERSATIONS, WELCOME_GREETING } from '../../data/chatMock';
import { aiChatService } from '../../services/aiChatService';
import {
  ChatAttachment,
  ChatConversation,
  ChatMessage,
  ConversationCategory,
} from '../../types/chat';
import { Button, Card, ConfirmDialog } from '../ui';
import { ChatComposer } from '../chat/ChatComposer';
import { ChatMessageList } from '../chat/ChatMessageList';
import { ChatSidebar } from '../chat/ChatSidebar';

const AI_AVATAR_URL = '/src/assets/images/ai_assistant_avatar_1796225745065.jpg';

function formatNowTime(): string {
  return new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

export function AiHealthChatPage() {
  const { targets, totals } = useNutrition();
  const [conversations, setConversations] = useState<ChatConversation[]>(
    INITIAL_CONVERSATIONS
  );
  const [activeConversationId, setActiveConversationId] = useState<string>(
    INITIAL_CONVERSATIONS[0].id
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] =
    useState<ConversationCategory>('All');
  const [draft, setDraft] = useState('');
  const [attachments, setAttachments] = useState<ChatAttachment[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [chatError, setChatError] = useState('');
  const [failedRequest, setFailedRequest] = useState<{
    conversationId: string;
    prompt: string;
    history: ChatMessage[];
    attachments: ChatAttachment[];
  } | null>(null);
  const [isHistoryDrawerOpen, setIsHistoryDrawerOpen] = useState(false);
  const [isClearConfirmOpen, setIsClearConfirmOpen] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);

  const filteredConversations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return conversations.filter((conv) => {
      const matchesCategory =
        selectedCategory === 'All' || conv.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      const inTitle = conv.title.toLowerCase().includes(q);
      const inMessages = conv.messages.some((m) =>
        m.content.toLowerCase().includes(q)
      );
      return inTitle || inMessages || conv.category.toLowerCase().includes(q);
    });
  }, [conversations, searchQuery, selectedCategory]);

  const activeConversation = useMemo(
    () =>
      conversations.find((c) => c.id === activeConversationId) ?? conversations[0],
    [conversations, activeConversationId]
  );

  const handleNewConversation = () => {
    const newId = `conv-${Date.now()}`;
    const newConv: ChatConversation = {
      id: newId,
      title: 'New Health Consultation',
      category: selectedCategory === 'All' ? 'Nutrition' : selectedCategory,
      updatedAt: 'Just now',
      messages: [
        {
          id: `welcome-${Date.now()}`,
          role: 'assistant',
          content: WELCOME_GREETING,
          timestamp: formatNowTime(),
        },
      ],
    };

    setConversations((prev) => [newConv, ...prev]);
    setActiveConversationId(newId);
    setDraft('');
    setAttachments([]);
    setChatError('');
    setIsHistoryDrawerOpen(false);
  };

  const handleSelectConversation = (id: string) => {
    setActiveConversationId(id);
    setChatError('');
    setIsHistoryDrawerOpen(false);
  };

  const handleClearConversation = () => {
    if (!activeConversation) return;
    const resetMessage: ChatMessage = {
      id: `reset-${Date.now()}`,
      role: 'assistant',
      content: WELCOME_GREETING,
      timestamp: formatNowTime(),
    };

    setConversations((prev) =>
      prev.map((conv) =>
        conv.id === activeConversation.id
          ? { ...conv, updatedAt: 'Cleared just now', messages: [resetMessage] }
          : conv
      )
    );
    setChatError('');
    setIsClearConfirmOpen(false);
  };

  const handleSend = async (overrideText?: string) => {
    if (!activeConversation || isTyping) return;
    const textToSend = (overrideText ?? draft).trim();
    if (!textToSend && attachments.length === 0) return;

    const targetConvId = activeConversation.id;
    const priorHistory = activeConversation.messages;
    const currentAttachments = overrideText ? [] : attachments;
    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content:
        textToSend ||
        `Shared ${currentAttachments.length} attachment(s) for review.`,
      timestamp: formatNowTime(),
      attachments: currentAttachments.length > 0 ? currentAttachments : undefined,
    };

    const shouldRename = activeConversation.title === 'New Health Consultation' && textToSend;
    const nextTitle = shouldRename
      ? textToSend.length > 38
        ? `${textToSend.slice(0, 38)}...`
        : textToSend
      : activeConversation.title;

    setConversations((prev) =>
      prev.map((conv) =>
        conv.id === targetConvId
          ? {
              ...conv,
              title: nextTitle,
              updatedAt: 'Just now',
              messages: [...conv.messages, userMessage],
            }
          : conv
      )
    );

    if (!overrideText) {
      setDraft('');
      setAttachments([]);
    }

    setChatError('');
    setFailedRequest(null);
    setIsTyping(true);

    try {
      const response = await aiChatService.generateReply({
        conversationId: targetConvId,
        prompt: userMessage.content,
        history: priorHistory,
        attachments: currentAttachments,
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

      const assistantMessage: ChatMessage = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        content: response.content,
        timestamp: formatNowTime(),
        isMock: response.isMock,
      };

      setConversations((prev) =>
        prev.map((conv) =>
          conv.id === targetConvId
            ? {
                ...conv,
                updatedAt: 'Just now',
                messages: [...conv.messages, assistantMessage],
              }
            : conv
        )
      );
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Unable to reach NutriWise AI right now. Please try again.';
      setChatError(message);
      setFailedRequest({
        conversationId: targetConvId,
        prompt: userMessage.content,
        history: priorHistory,
        attachments: currentAttachments,
      });
    } finally {
      setIsTyping(false);
    }
  };

  const handleRetry = async () => {
    if (!failedRequest || isTyping) return;
    const req = failedRequest;
    setChatError('');
    setIsTyping(true);
    try {
      const response = await aiChatService.generateReply({
        conversationId: req.conversationId,
        prompt: req.prompt,
        history: req.history,
        attachments: req.attachments,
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

      const assistantMessage: ChatMessage = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        content: response.content,
        timestamp: formatNowTime(),
        isMock: response.isMock,
      };

      setConversations((prev) =>
        prev.map((conv) =>
          conv.id === req.conversationId
            ? {
                ...conv,
                updatedAt: 'Just now',
                messages: [...conv.messages, assistantMessage],
              }
            : conv
        )
      );
      setFailedRequest(null);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Unable to reach NutriWise AI right now. Please try again.';
      setChatError(message);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="space-y-4">
      <Card className="overflow-hidden h-[calc(100vh-11rem)] min-h-[600px] max-h-[820px] flex">
        {/* Left Desktop Chat History Panel */}
        <div className="hidden lg:block w-[300px] xl:w-[320px] shrink-0 border-r border-slate-200/85 dark:border-slate-800 h-full">
          <ChatSidebar
            conversations={filteredConversations}
            activeConversationId={activeConversation.id}
            searchQuery={searchQuery}
            selectedCategory={selectedCategory}
            onSearchChange={setSearchQuery}
            onCategoryChange={setSelectedCategory}
            onSelectConversation={handleSelectConversation}
            onNewConversation={handleNewConversation}
          />
        </div>

        {/* Mobile Chat History Slide-Over Drawer */}
        <AnimatePresence>
          {isHistoryDrawerOpen && (
            <div
              className="fixed inset-0 z-50 lg:hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Conversation History"
            >
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsHistoryDrawerOpen(false)}
                className="fixed inset-0 bg-slate-950/45 backdrop-blur-[2px]"
              />
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ type: 'spring', stiffness: 360, damping: 34 }}
                className="relative z-10 w-[300px] max-w-[85vw] h-full border-r border-slate-200 dark:border-slate-800 shadow-2xl"
              >
                <ChatSidebar
                  conversations={filteredConversations}
                  activeConversationId={activeConversation.id}
                  searchQuery={searchQuery}
                  selectedCategory={selectedCategory}
                  onSearchChange={setSearchQuery}
                  onCategoryChange={setSelectedCategory}
                  onSelectConversation={handleSelectConversation}
                  onNewConversation={handleNewConversation}
                  onCloseMobile={() => setIsHistoryDrawerOpen(false)}
                />
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Main Chat Workspace */}
        <div className="flex-1 flex flex-col min-w-0 h-full bg-white dark:bg-slate-900">
          {/* Assistant Header */}
          <div className="px-4 sm:px-6 py-3.5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setIsHistoryDrawerOpen(true)}
                aria-label="Open chat history"
                className="lg:hidden w-9 h-9 rounded-xl border border-slate-200 dark:border-slate-700 inline-flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 shrink-0 cursor-pointer"
              >
                <History className="w-4 h-4" />
              </button>

              {!avatarFailed ? (
                <img
                  src={AI_AVATAR_URL}
                  alt="NutriWise Health Assistant"
                  referrerPolicy="no-referrer"
                  onError={() => setAvatarFailed(true)}
                  className="w-10 h-10 rounded-full object-cover border border-emerald-200 dark:border-emerald-800 shrink-0"
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-[#059669] text-white flex items-center justify-center shrink-0">
                  <Bot className="w-5 h-5" />
                </div>
              )}

              <div className="min-w-0">
                <h2 className="font-display text-sm sm:text-base font-semibold text-slate-900 dark:text-white truncate">
                  NutriWise Health Assistant
                </h2>
                <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                  <span className="text-[#059669] dark:text-emerald-400 font-medium">
                    Ready
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="truncate">{aiChatService.providerName}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsClearConfirmOpen(true)}
                leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
              >
                <span className="hidden sm:inline">Clear Conversation</span>
                <span className="sm:hidden">Clear</span>
              </Button>
            </div>
          </div>

          {/* Medical Disclaimer */}
          <div className="px-4 sm:px-6 py-2.5 bg-amber-50/75 dark:bg-amber-950/25 border-b border-amber-200/70 dark:border-amber-900/40 flex items-start gap-2.5 shrink-0">
            <ShieldAlert
              className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <p className="text-xs text-amber-900 dark:text-amber-200/90 leading-relaxed">
              <strong>Medical Disclaimer:</strong> Responses are AI-generated for general
              nutrition and wellness education only and do not constitute medical diagnosis
              or replace advice from a qualified healthcare professional.
            </p>
          </div>

          {chatError && (
            <div
              role="alert"
              className="px-4 sm:px-6 py-2.5 bg-rose-50 dark:bg-rose-950/35 border-b border-rose-200 dark:border-rose-900/50 flex items-center justify-between gap-3 shrink-0"
            >
              <div className="flex items-center gap-2 text-xs text-rose-700 dark:text-rose-300 min-w-0">
                <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="truncate sm:whitespace-normal">{chatError}</span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {failedRequest && (
                  <button
                    type="button"
                    disabled={isTyping}
                    onClick={() => void handleRetry()}
                    className="px-2.5 py-1 rounded-md text-xs font-medium bg-rose-100 hover:bg-rose-200 text-rose-800 dark:bg-rose-900/60 dark:hover:bg-rose-900 dark:text-rose-200 transition-colors cursor-pointer disabled:opacity-50"
                  >
                    Retry
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setChatError('');
                    setFailedRequest(null);
                  }}
                  aria-label="Dismiss error"
                  className="text-rose-500 hover:text-rose-700 dark:text-rose-400 dark:hover:text-rose-200 shrink-0 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* Messages Feed */}
          <ChatMessageList
            messages={activeConversation.messages}
            isTyping={isTyping}
          />

          {/* Composer & Suggested Questions */}
          <ChatComposer
            draft={draft}
            attachments={attachments}
            isTyping={isTyping}
            onDraftChange={setDraft}
            onAddAttachments={(files) =>
              setAttachments((prev) => [...prev, ...files])
            }
            onRemoveAttachment={(id) =>
              setAttachments((prev) => prev.filter((a) => a.id !== id))
            }
            onSend={handleSend}
          />
        </div>
      </Card>

      <ConfirmDialog
        open={isClearConfirmOpen}
        title="Clear this conversation?"
        description="All messages in the current chat thread will be removed and replaced with a fresh assistant greeting."
        confirmLabel="Clear Chat"
        onConfirm={handleClearConversation}
        onCancel={() => setIsClearConfirmOpen(false)}
      />
    </div>
  );
}
