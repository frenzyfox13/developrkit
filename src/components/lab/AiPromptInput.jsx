// ============================================================================
// AiPromptInput — Modern AI Chat Composer Bar (prompt-kit MIT inspired)
// Features auto-growing textarea, model switcher chips, attachment badges,
// and an animated Send / Stop streaming state toggle.
// Tunable props: placeholder, accentColor, radius, maxHeightPx.
// ============================================================================

import { useEffect, useRef, useState } from 'react';
import { ArrowUp, Square, Paperclip, Sparkles } from 'lucide-react';

const MODEL_CHIPS = ['Claude 4 Sonnet', 'GPT-5', 'Gemini 2.5 Pro'];

export default function AiPromptInput({
  placeholder = 'Ask anything or paste a DESIGN.md specification...',
  accentColor = '#6366f1',
  radius = 16,
  maxHeightPx = 150,
}) {
  const [prompt, setPrompt] = useState('');
  const [selectedModel, setSelectedModel] = useState(MODEL_CHIPS[0]);
  const [isStreaming, setIsStreaming] = useState(false);
  const [attachedFile, setAttachedFile] = useState('tokens.css');
  const textareaRef = useRef(null);

  const safeRadius = Math.max(4, Math.min(28, Number(radius) || 16));
  const safeMaxH = Math.max(80, Math.min(260, Number(maxHeightPx) || 150));

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, safeMaxH)}px`;
  }, [prompt, safeMaxH]);

  const handleSubmit = (event) => {
    event?.preventDefault();
    if (isStreaming) {
      setIsStreaming(false);
      return;
    }
    if (!prompt.trim()) return;
    setIsStreaming(true);
    setTimeout(() => {
      setIsStreaming(false);
    }, 2400);
  };

  return (
    <div className="mx-auto w-full max-w-xl py-2">
      <form
        onSubmit={handleSubmit}
        className="border border-zinc-200 bg-white p-3 shadow-lg transition-colors focus-within:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:focus-within:border-zinc-600"
        style={{ borderRadius: `${safeRadius}px` }}
      >
        <textarea
          ref={textareaRef}
          rows={2}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSubmit();
            }
          }}
          placeholder={placeholder}
          className="w-full resize-none bg-transparent px-1.5 py-1 text-xs leading-relaxed text-zinc-900 placeholder:text-zinc-400 focus:outline-none dark:text-zinc-100 dark:placeholder:text-zinc-500"
          style={{ maxHeight: `${safeMaxH}px` }}
        />

        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-100 pt-2.5 dark:border-zinc-900">
          <div className="flex flex-wrap items-center gap-1.5">
            {MODEL_CHIPS.map((model) => {
              const isSelected = selectedModel === model;
              return (
                <button
                  key={model}
                  type="button"
                  onClick={() => setSelectedModel(model)}
                  className={`inline-flex h-7 shrink-0 items-center gap-1 whitespace-nowrap rounded-md border px-2 text-[10px] font-medium transition-colors ${
                    isSelected
                      ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                      : 'border-zinc-200 bg-zinc-50 text-zinc-600 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                  }`}
                >
                  <Sparkles className="h-2.5 w-2.5 shrink-0" />
                  <span>{model}</span>
                </button>
              );
            })}

            <button
              type="button"
              onClick={() =>
                setAttachedFile((cur) => (cur ? '' : 'tokens.css'))
              }
              className="inline-flex h-7 shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-zinc-200 bg-white px-2 text-[10px] font-medium text-zinc-600 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900"
            >
              <Paperclip className="h-3 w-3 shrink-0" />
              <span>{attachedFile ? attachedFile : 'Attach'}</span>
            </button>
          </div>

          <button
            type="submit"
            aria-label={isStreaming ? 'Stop generating' : 'Send prompt'}
            className="inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-3 text-xs font-medium text-white shadow-sm transition-all hover:opacity-90 disabled:opacity-40"
            style={{
              backgroundColor: isStreaming ? '#ef4444' : accentColor,
            }}
          >
            {isStreaming ? (
              <>
                <Square className="h-3 w-3 shrink-0 fill-current" />
                <span>Stop</span>
              </>
            ) : (
              <>
                <ArrowUp className="h-3.5 w-3.5 shrink-0" />
                <span>Send</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

