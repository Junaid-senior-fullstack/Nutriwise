import React, { useRef, useState } from 'react';
import { ChevronDown, ChevronUp, Paperclip, Send, X } from 'lucide-react';
import { SUGGESTED_QUESTIONS } from '../../data/chatMock';
import { ChatAttachment } from '../../types/chat';
import { Button } from '../ui';

interface ChatComposerProps {
  draft: string;
  attachments: ChatAttachment[];
  isTyping: boolean;
  onDraftChange: (value: string) => void;
  onAddAttachments: (files: ChatAttachment[]) => void;
  onRemoveAttachment: (id: string) => void;
  onSend: (text?: string) => void;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function ChatComposer({
  draft,
  attachments,
  isTyping,
  onDraftChange,
  onAddAttachments,
  onRemoveAttachment,
  onSend,
}: ChatComposerProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const [attachmentError, setAttachmentError] = useState('');

  const readFileAsBase64 = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = typeof reader.result === 'string' ? reader.result : '';
        const commaIdx = result.indexOf(',');
        resolve(commaIdx >= 0 ? result.slice(commaIdx + 1) : result);
      };
      reader.onerror = () => reject(new Error(`Unable to read "${file.name}".`));
      reader.readAsDataURL(file);
    });

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = event.target.files;
    if (!fileList || fileList.length === 0) return;

    const maxBytes = 4 * 1024 * 1024;
    const files = Array.from(fileList);
    const oversized = files.filter((f) => f.size > maxBytes);

    if (oversized.length > 0) {
      setAttachmentError(
        `Files must be 4 MB or smaller (${oversized.map((f) => f.name).join(', ')} skipped).`
      );
    } else {
      setAttachmentError('');
    }

    const validFiles = files.filter((f) => f.size <= maxBytes);
    const added: ChatAttachment[] = await Promise.all(
      validFiles.map(async (file, idx) => ({
        id: `att-${Date.now()}-${idx}`,
        name: file.name,
        sizeLabel: formatBytes(file.size),
        type: file.type || 'application/octet-stream',
        base64Data: await readFileAsBase64(file).catch(() => undefined),
      }))
    );

    if (added.length > 0) {
      onAddAttachments(added);
    }
    event.target.value = '';
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      if (!isTyping && (draft.trim() || attachments.length > 0)) {
        onSend();
      }
    }
  };

  const canSend = !isTyping && (draft.trim().length > 0 || attachments.length > 0);

  return (
    <div className="border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-3 shrink-0">
      {/* Suggested Questions Header & Chips */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-semibold tracking-wider text-slate-400 dark:text-slate-500">
            Suggested Questions
          </span>
          <button
            type="button"
            onClick={() => setShowSuggestions((prev) => !prev)}
            className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 cursor-pointer"
          >
            <span>{showSuggestions ? 'Hide' : 'Show'}</span>
            {showSuggestions ? (
              <ChevronDown className="w-3.5 h-3.5" />
            ) : (
              <ChevronUp className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        {showSuggestions && (
          <div className="flex flex-wrap gap-1.5">
            {SUGGESTED_QUESTIONS.map((question) => (
              <button
                key={question}
                type="button"
                disabled={isTyping}
                onClick={() => onSend(question)}
                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-50 hover:bg-emerald-50 text-slate-700 hover:text-[#065F46] border border-slate-200/80 hover:border-emerald-200 dark:bg-slate-800/70 dark:hover:bg-emerald-950/60 dark:text-slate-300 dark:hover:text-emerald-300 dark:border-slate-700 transition-colors cursor-pointer disabled:opacity-50"
              >
                {question}
              </button>
            ))}
          </div>
        )}
      </div>

      {attachmentError && (
        <p className="text-xs text-rose-600 dark:text-rose-400">{attachmentError}</p>
      )}

      {/* Pending Attachments */}
      {attachments.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {attachments.map((att) => (
            <span
              key={att.id}
              className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-[#065F46] dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-xs"
            >
              <Paperclip className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate max-w-[180px] font-medium">{att.name}</span>
              <span className="text-[11px] opacity-75">{att.sizeLabel}</span>
              <button
                type="button"
                onClick={() => onRemoveAttachment(att.id)}
                aria-label={`Remove ${att.name}`}
                className="hover:text-rose-600 dark:hover:text-rose-400 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </span>
          ))}
        </div>
      )}

      {/* Composer Box */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (canSend) onSend();
        }}
        className="flex items-end gap-2"
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/*,.pdf,.txt,.csv"
          onChange={handleFileChange}
          className="hidden"
          aria-hidden="true"
        />

        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={() => fileInputRef.current?.click()}
          aria-label="Attach meal photo or document"
          title="Attach meal photo, nutrition label, or document"
          className="h-11 w-11 shrink-0"
        >
          <Paperclip className="w-4 h-4" />
        </Button>

        <textarea
          rows={1}
          value={draft}
          onChange={(e) => onDraftChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask about nutrition, BMI, meal plans, or general symptoms..."
          aria-label="Chat message composer"
          className="flex-1 min-h-[44px] max-h-32 py-2.5 px-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 border border-slate-200 dark:border-slate-700 focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:border-[#059669] focus:ring-2 focus:ring-[#059669]/20 resize-none transition-all"
        />

        <Button
          type="submit"
          variant="primary"
          disabled={!canSend}
          rightIcon={<Send className="w-4 h-4" />}
          className="h-11 px-4 shrink-0"
        >
          Send
        </Button>
      </form>
    </div>
  );
}
