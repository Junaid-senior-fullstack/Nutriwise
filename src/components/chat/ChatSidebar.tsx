import { MessageSquarePlus, Search, X } from 'lucide-react';
import { CONVERSATION_CATEGORIES } from '../../data/chatMock';
import { ChatConversation, ConversationCategory } from '../../types/chat';
import { Button } from '../ui';

interface ChatSidebarProps {
  conversations: ChatConversation[];
  activeConversationId: string;
  searchQuery: string;
  selectedCategory: ConversationCategory;
  onSearchChange: (value: string) => void;
  onCategoryChange: (category: ConversationCategory) => void;
  onSelectConversation: (id: string) => void;
  onNewConversation: () => void;
  onCloseMobile?: () => void;
}

export function ChatSidebar({
  conversations,
  activeConversationId,
  searchQuery,
  selectedCategory,
  onSearchChange,
  onCategoryChange,
  onSelectConversation,
  onNewConversation,
  onCloseMobile,
}: ChatSidebarProps) {
  return (
    <div className="flex flex-col h-full bg-white dark:bg-slate-900">
      {/* Top Action + Search */}
      <div className="p-4 border-b border-slate-100 dark:border-slate-800 space-y-3 shrink-0">
        <div className="flex items-center justify-between gap-2">
          <p className="font-display text-sm font-semibold text-slate-900 dark:text-white">
            Chat History
          </p>
          {onCloseMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close chat history"
              className="lg:hidden w-9 h-9 rounded-lg inline-flex items-center justify-center text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <Button
          variant="primary"
          size="md"
          onClick={onNewConversation}
          leftIcon={<MessageSquarePlus className="w-4 h-4" />}
          className="w-full"
        >
          New Conversation
        </Button>

        <div className="relative">
          <Search
            className="w-4 h-4 text-slate-400 pointer-events-none absolute left-3 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search conversations..."
            aria-label="Search conversations"
            className="w-full h-9 pl-9 pr-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 border border-slate-200/80 dark:border-slate-700 focus:outline-none focus:border-[#059669] focus:ring-2 focus:ring-[#059669]/20"
          />
        </div>
      </div>

      {/* Categories Filter */}
      <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-800 shrink-0">
        <p className="text-[11px] font-semibold tracking-wider text-slate-400 dark:text-slate-500 mb-2">
          Categories
        </p>
        <div className="flex flex-wrap gap-1.5">
          {CONVERSATION_CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => onCategoryChange(category)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  isSelected
                    ? 'bg-emerald-50 text-[#065F46] border border-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-800'
                    : 'bg-slate-50 text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-transparent dark:bg-slate-800/60 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Recent Conversations List */}
      <div className="flex-1 overflow-y-auto px-3 py-3">
        <div className="px-1 mb-2 flex items-center justify-between">
          <p className="text-[11px] font-semibold tracking-wider text-slate-400 dark:text-slate-500">
            Recent Conversations
          </p>
          <span className="text-[11px] text-slate-400 dark:text-slate-500 tabular-nums">
            {conversations.length}
          </span>
        </div>

        {conversations.length > 0 ? (
          <ul className="space-y-1">
            {conversations.map((conv) => {
              const isActive = conv.id === activeConversationId;
              const lastMsg = conv.messages[conv.messages.length - 1];
              return (
                <li key={conv.id}>
                  <button
                    type="button"
                    onClick={() => onSelectConversation(conv.id)}
                    className={`w-full p-3 rounded-xl text-left transition-colors cursor-pointer border ${
                      isActive
                        ? 'bg-emerald-50/70 border-emerald-200/80 dark:bg-emerald-950/50 dark:border-emerald-800/70'
                        : 'bg-transparent border-transparent hover:bg-slate-50 dark:hover:bg-slate-800/50'
                    }`}
                  >
                    <p
                      className={`text-sm font-medium truncate ${
                        isActive
                          ? 'text-[#065F46] dark:text-emerald-300'
                          : 'text-slate-900 dark:text-slate-100'
                      }`}
                    >
                      {conv.title}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                      {lastMsg ? lastMsg.content : 'New conversation started'}
                    </p>
                    <div className="flex items-center gap-1.5 text-[11px] text-slate-400 dark:text-slate-500 mt-1.5">
                      <span>{conv.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{conv.updatedAt}</span>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="px-3 py-8 text-center">
            <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
              No matching conversations
            </p>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
              Clear filters or start a new chat.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
