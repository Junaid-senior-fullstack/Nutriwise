import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Bot, Check, Copy, Paperclip, User } from 'lucide-react';
import { ChatMessage } from '../../types/chat';

const AI_AVATAR_URL = '/src/assets/images/ai_assistant_avatar_1796225745065.jpg';

interface ChatMessageListProps {
  messages: ChatMessage[];
  isTyping: boolean;
}

export function ChatMessageList({ messages, isTyping }: ChatMessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [avatarFailed, setAvatarFailed] = useState(false);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, isTyping]);

  const handleCopy = async (message: ChatMessage) => {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopiedId(message.id);
      setTimeout(() => {
        setCopiedId((prev) => (prev === message.id ? null : prev));
      }, 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-5 space-y-5">
      {messages.map((msg) => {
        const isUser = msg.role === 'user';
        const isCopied = copiedId === msg.id;

        return (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.16 }}
            className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
          >
            {/* Avatar */}
            {isUser ? (
              <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 flex items-center justify-center shrink-0 mt-0.5">
                <User className="w-4 h-4" aria-hidden="true" />
              </div>
            ) : !avatarFailed ? (
              <img
                src={AI_AVATAR_URL}
                alt="NutriWise Assistant"
                referrerPolicy="no-referrer"
                onError={() => setAvatarFailed(true)}
                className="w-8 h-8 rounded-full object-cover border border-emerald-200 dark:border-emerald-800 shrink-0 mt-0.5"
              />
            ) : (
              <div className="w-8 h-8 rounded-full bg-[#059669] text-white flex items-center justify-center shrink-0 mt-0.5">
                <Bot className="w-4 h-4" aria-hidden="true" />
              </div>
            )}

            {/* Bubble + Actions */}
            <div
              className={`group flex flex-col max-w-[85%] sm:max-w-[76%] ${
                isUser ? 'items-end' : 'items-start'
              }`}
            >
              <div
                className={`rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                  isUser
                    ? 'bg-[#059669] text-white rounded-tr-sm shadow-xs'
                    : 'bg-slate-50 dark:bg-slate-800/85 text-slate-800 dark:text-slate-100 border border-slate-200/80 dark:border-slate-700/80 rounded-tl-sm'
                }`}
              >
                {msg.attachments && msg.attachments.length > 0 && (
                  <div className="mb-2 flex flex-wrap gap-1.5">
                    {msg.attachments.map((att) => (
                      <span
                        key={att.id}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium ${
                          isUser
                            ? 'bg-white/15 text-white'
                            : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        <Paperclip className="w-3 h-3 shrink-0" />
                        <span className="truncate max-w-[160px]">{att.name}</span>
                        <span className="opacity-75">({att.sizeLabel})</span>
                      </span>
                    ))}
                  </div>
                )}

                {msg.content}
              </div>

              <div
                className={`mt-1.5 flex items-center gap-2 text-[11px] text-slate-400 dark:text-slate-500 ${
                  isUser ? 'flex-row-reverse' : 'flex-row'
                }`}
              >
                <span className="tabular-nums">{msg.timestamp}</span>
                {!isUser && msg.isMock && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>Demo Response</span>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => handleCopy(msg)}
                  aria-label="Copy message"
                  className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-colors cursor-pointer"
                >
                  {isCopied ? (
                    <>
                      <Check className="w-3 h-3 text-[#059669] dark:text-emerald-400" />
                      <span className="text-[#059669] dark:text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        );
      })}

      {/* Typing Indicator */}
      {isTyping && (
        <div className="flex items-start gap-3">
          {!avatarFailed ? (
            <img
              src={AI_AVATAR_URL}
              alt="NutriWise Assistant typing"
              referrerPolicy="no-referrer"
              onError={() => setAvatarFailed(true)}
              className="w-8 h-8 rounded-full object-cover border border-emerald-200 dark:border-emerald-800 shrink-0 mt-0.5"
            />
          ) : (
            <div className="w-8 h-8 rounded-full bg-[#059669] text-white flex items-center justify-center shrink-0 mt-0.5">
              <Bot className="w-4 h-4" />
            </div>
          )}

          <div
            aria-label="Assistant is typing"
            className="px-4 py-3.5 rounded-2xl rounded-tl-sm bg-slate-50 dark:bg-slate-800/85 border border-slate-200/80 dark:border-slate-700/80 inline-flex items-center gap-1.5"
          >
            <motion.span
              animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
              transition={{ duration: 0.9, repeat: Infinity, delay: 0 }}
              className="w-2 h-2 rounded-full bg-[#059669] dark:bg-emerald-400"
            />
            <motion.span
              animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
              transition={{ duration: 0.9, repeat: Infinity, delay: 0.18 }}
              className="w-2 h-2 rounded-full bg-[#059669] dark:bg-emerald-400"
            />
            <motion.span
              animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
              transition={{ duration: 0.9, repeat: Infinity, delay: 0.36 }}
              className="w-2 h-2 rounded-full bg-[#059669] dark:bg-emerald-400"
            />
          </div>
        </div>
      )}

      <div ref={bottomRef} />
    </div>
  );
}
