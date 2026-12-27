import { Loader2, Phone, RotateCcw, Send, Sparkles } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { RESTAURANT_CONFIG } from '../data/restaurant';
import type { TranslationPack } from '../data/translations';
import type { ChatMessage, Locale } from '../types';

interface AssistantPanelProps {
  locale: Locale;
  t: TranslationPack;
  messages: ChatMessage[];
  onMessagesChange: (next: ChatMessage[]) => void;
  compact?: boolean;
}

/**
 * Renders lightweight markdown bold (**text**) and bullet lines safely as React elements
 * without ever injecting raw HTML.
 */
function renderSafeText(text: string): ReactNode {
  // Remove markdown links [label](url) -> label, and strip any raw http/https/www URLs
  const cleanedText = text
    .replace(/\[([^\]]+)\]\((?:https?:\/\/|www\.)[^)]+\)/gi, '$1')
    .replace(/(?:https?:\/\/|www\.)\S+/gi, '')
    .replace(/[ \t]{2,}/g, ' ')
    .replace(/\(\s*\)/g, '');

  const lines = cleanedText.split('\n');
  return lines.map((line, lineIdx) => {
    const segments = line.split(/(\*\*[^*]+\*\*)/g);
    const rendered = segments.map((seg, segIdx) => {
      if (seg.startsWith('**') && seg.endsWith('**') && seg.length > 4) {
        return (
          <strong key={segIdx} className="font-semibold text-[#111111]">
            {seg.slice(2, -2)}
          </strong>
        );
      }
      return <span key={segIdx}>{seg}</span>;
    });

    const trimmed = line.trim();
    const isBullet =
      trimmed.startsWith('- ') ||
      trimmed.startsWith('* ') ||
      trimmed.startsWith('• ');
    return (
      <span
        key={lineIdx}
        className={`block ${lineIdx > 0 ? (trimmed === '' ? 'mt-2.5' : 'mt-1') : ''} ${
          isBullet ? 'pl-3' : ''
        }`}
      >
        {rendered}
      </span>
    );
  });
}

export function AssistantPanel({
  locale,
  t,
  messages,
  onMessagesChange,
  compact = false,
}: AssistantPanelProps) {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<'UNAVAILABLE' | 'QUOTA' | null>(null);
  const scrollAreaRef = useRef<HTMLDivElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (messages.length === 0 && !errorMsg) return;
    const container = scrollAreaRef.current;
    if (!container) return;
    container.scrollTo({ top: container.scrollHeight, behavior: 'smooth' });
  }, [messages, loading, errorMsg]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const sendPrompt = async (promptText: string) => {
    const trimmed = promptText.trim();
    if (!trimmed || loading || errorMsg === 'QUOTA') return;

    setErrorMsg(null);
    setInput('');

    const userMessage: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const assistantId = `m-${Date.now() + 1}`;
    const conversationForApi = [...messages, userMessage];

    // Add user turn + empty assistant placeholder while waiting for response
    onMessagesChange([
      ...conversationForApi,
      { id: assistantId, role: 'model', text: '' },
    ]);
    setLoading(true);

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          locale,
          messages: conversationForApi.slice(-18).map((m) => ({
            role: m.role,
            text: m.text,
          })),
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        type ErrorPayload = {
          code?: string;
          quotaExceeded?: boolean;
          details?: { error?: { status?: string; message?: string } };
        };
        const errorPayload = (await response.json().catch(() => null)) as ErrorPayload | null;

        const isQuota =
          response.status === 429 ||
          errorPayload?.quotaExceeded === true ||
          errorPayload?.code === 'QUOTA_EXCEEDED' ||
          errorPayload?.details?.error?.status === 'RESOURCE_EXHAUSTED' ||
          /quota|resource_exhausted|rate.?limit|too many requests|per day|daily/i.test(
            errorPayload?.details?.error?.message ?? '',
          );

        throw new Error(isQuota ? 'QUOTA_EXCEEDED' : 'ASSISTANT_UNAVAILABLE');
      }

      const data = (await response.json()) as {
        reply?: string;
        text?: string;
        error?: string;
        code?: string;
        quotaExceeded?: boolean;
      };

      if (data.error) {
        throw new Error(
          data.quotaExceeded || data.code === 'QUOTA_EXCEEDED'
            ? 'QUOTA_EXCEEDED'
            : 'ASSISTANT_UNAVAILABLE',
        );
      }

      const finalText = (data.reply ?? data.text ?? '').trim();
      if (!finalText) {
        throw new Error('ASSISTANT_UNAVAILABLE');
      }

      onMessagesChange([
        ...conversationForApi,
        { id: assistantId, role: 'model', text: finalText },
      ]);
    } catch (err) {
      if ((err as { name?: string })?.name === 'AbortError') return;
      // Show friendly localized message (daily quota limit vs temporary unavailability)
      const isQuotaError = err instanceof Error && err.message === 'QUOTA_EXCEEDED';
      setErrorMsg(isQuotaError ? 'QUOTA' : 'UNAVAILABLE');
      onMessagesChange(conversationForApi);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    void sendPrompt(input);
  };

  const handleClear = () => {
    abortRef.current?.abort();
    setLoading(false);
    setErrorMsg(null);
    onMessagesChange([]);
  };

  return (
    <div
      className={`flex flex-col border border-[#181818] bg-white ${
        compact ? 'h-full' : 'min-h-[480px] sm:min-h-[540px]'
      }`}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-4 border-b border-neutral-200 bg-[#181818] px-5 py-3.5 text-white">
        <div className="flex items-center gap-2.5">
          <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="text-[14px] font-semibold tracking-wide">
            {t.assistant.navLabel} · Snack Bar Torrent
          </span>
        </div>
        {(messages.length > 0 || errorMsg) && (
          <button
            type="button"
            onClick={handleClear}
            className="inline-flex cursor-pointer items-center gap-1.5 border border-white/40 px-2.5 py-1 text-[12px] font-medium text-white transition-colors hover:bg-white hover:text-[#111111]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.assistant.clearButton}</span>
          </button>
        )}
      </div>

      {/* Messages Area */}
      <div
        ref={scrollAreaRef}
        className={`flex-1 space-y-4 overflow-y-auto bg-[#F8F8F6] p-4 sm:p-6 ${
          compact ? 'max-h-[58vh]' : 'max-h-[420px]'
        }`}
      >
        {/* Welcome message */}
        <div className="max-w-[92%] border border-neutral-200 bg-white px-4 py-3.5 text-[15px] leading-relaxed text-[#181818] sm:max-w-[85%]">
          <p>{t.assistant.welcome}</p>
        </div>

        {/* Quick prompts when chat is empty */}
        {messages.length === 0 && (
          <div className="grid grid-cols-1 gap-2 pt-1 sm:grid-cols-2">
            {t.assistant.prompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => void sendPrompt(prompt)}
                className="cursor-pointer border border-neutral-300 bg-white px-3.5 py-2.5 text-left text-[13px] font-medium text-[#181818] transition-colors hover:border-[#181818] hover:bg-[#181818] hover:text-white"
              >
                {prompt}
              </button>
            ))}
          </div>
        )}

        {/* Active conversation */}
        {messages.map((msg) => {
          const isUser = msg.role === 'user';
          const isWaiting = !isUser && !msg.text && loading;
          return (
            <div
              key={msg.id}
              className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[92%] overflow-hidden break-words px-4 py-3 text-[15px] leading-relaxed sm:max-w-[85%] ${
                  isUser
                    ? 'bg-[#181818] text-white'
                    : 'border border-neutral-200 bg-white text-[#181818]'
                }`}
              >
                {isWaiting ? (
                  <span className="inline-flex items-center gap-2 text-[14px] text-neutral-600">
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    {t.assistant.thinking}
                  </span>
                ) : isUser ? (
                  <span>{msg.text}</span>
                ) : (
                  <div>{renderSafeText(msg.text)}</div>
                )}
              </div>
            </div>
          );
        })}

        {errorMsg && (
          <div className="flex justify-start">
            <div
              role="status"
              className="max-w-[92%] overflow-hidden break-words border border-neutral-200 bg-white px-4 py-3.5 text-[15px] leading-relaxed text-[#181818] sm:max-w-[85%]"
            >
              <p>
                {errorMsg === 'QUOTA' ? t.assistant.errorQuotaDaily : t.assistant.errorGeneric}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <a
                  href={RESTAURANT_CONFIG.phoneHref}
                  className="inline-flex min-h-[40px] items-center gap-2 bg-[#181818] px-4 text-[14px] font-semibold tabular-nums text-white transition-colors hover:bg-neutral-800"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {t.callNow} · {RESTAURANT_CONFIG.phoneDisplay}
                  </span>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input Bar */}
      <form
        onSubmit={handleSubmit}
        className="flex items-stretch gap-2 border-t border-neutral-200 bg-white p-3 sm:p-4"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={errorMsg === 'QUOTA'}
          placeholder={
            errorMsg === 'QUOTA' ? t.assistant.quotaPlaceholder : t.assistant.placeholder
          }
          aria-label={
            errorMsg === 'QUOTA' ? t.assistant.quotaPlaceholder : t.assistant.placeholder
          }
          maxLength={2000}
          className="min-h-[48px] min-w-0 flex-1 border border-neutral-300 bg-white px-4 text-[15px] text-[#111111] placeholder:text-neutral-500 focus:border-[#181818] focus:outline-none disabled:cursor-not-allowed disabled:bg-neutral-100 disabled:text-neutral-500"
        />
        <button
          type="submit"
          disabled={loading || errorMsg === 'QUOTA' || !input.trim()}
          aria-label={t.assistant.sendButton}
          className="inline-flex min-h-[48px] shrink-0 cursor-pointer items-center justify-center gap-2 bg-[#181818] px-5 text-[14px] font-semibold text-white transition-colors hover:bg-neutral-800 disabled:cursor-not-allowed disabled:bg-neutral-300 disabled:text-neutral-600"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">{t.assistant.sendButton}</span>
        </button>
      </form>
    </div>
  );
}
