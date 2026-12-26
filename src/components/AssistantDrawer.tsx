import { X } from 'lucide-react';
import { useEffect } from 'react';
import type { TranslationPack } from '../data/translations';
import type { ChatMessage, Locale } from '../types';
import { AssistantPanel } from './AssistantPanel';

interface AssistantDrawerProps {
  open: boolean;
  onClose: () => void;
  locale: Locale;
  t: TranslationPack;
  messages: ChatMessage[];
  onMessagesChange: (next: ChatMessage[]) => void;
}

export function AssistantDrawer({
  open,
  onClose,
  locale,
  t,
  messages,
  onMessagesChange,
}: AssistantDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.assistant.title}
      className="fixed inset-0 z-[70] flex justify-end bg-black/50 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-[500px] flex-col bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-4">
          <div>
            <p className="font-sans text-[11px] font-semibold tracking-[0.16em] text-neutral-500">
              {t.assistant.eyebrow.toUpperCase()}
            </p>
            <h2 className="font-serif text-[26px] font-semibold text-[#111111]">
              {t.assistant.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.assistant.closeButton}
            className="flex h-10 w-10 cursor-pointer items-center justify-center border border-neutral-300 text-[#181818] transition-colors hover:border-[#181818] hover:bg-[#181818] hover:text-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-hidden p-4">
          <AssistantPanel
            locale={locale}
            t={t}
            messages={messages}
            onMessagesChange={onMessagesChange}
            compact
          />
        </div>
      </div>
    </div>
  );
}
