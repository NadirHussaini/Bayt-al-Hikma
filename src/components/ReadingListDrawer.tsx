import { Check, Copy, Trash2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ReadingListEntry, Scholar } from '../types/scholar';

interface ReadingListDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  entries: ReadingListEntry[];
  allScholars: Scholar[];
  onSelectScholar: (scholar: Scholar) => void;
  onRemoveEntry: (kind: 'scholar' | 'work', id: string) => void;
  onClearAll: () => void;
}

export default function ReadingListDrawer({
  isOpen,
  onClose,
  entries,
  allScholars,
  onSelectScholar,
  onRemoveEntry,
  onClearAll,
}: ReadingListDrawerProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopyBibliography = async () => {
    const lines = entries.map(
      (entry, idx) =>
        `${idx + 1}. ${entry.title} — ${entry.subtitle} (${entry.yearLabel})`
    );
    const text = `Bayt al-Hikma Archive — Saved Reading List\n\n${lines.join('\n')}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback unavailable in restricted frames
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Saved Reading List"
      className="fixed inset-0 z-50 flex justify-end bg-stone-950/45 backdrop-blur-[1px]"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md h-full bg-[#FBF9F5] border-l border-stone-300 shadow-2xl flex flex-col"
      >
        <div className="px-6 py-5 bg-white border-b border-stone-200 flex items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-stone-900">
              Saved Reading List
            </h2>
            <p className="text-xs text-stone-500 tabular-nums">
              {entries.length} saved {entries.length === 1 ? 'item' : 'items'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close reading list"
            className="p-2 text-stone-500 hover:text-stone-900 rounded hover:bg-stone-100 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {entries.length === 0 ? (
            <div className="py-12 text-center">
              <p className="font-serif text-xl text-stone-800">
                Your reading list is empty
              </p>
              <p className="mt-2 text-xs leading-relaxed text-stone-500 max-w-xs mx-auto">
                Save scholars or individual treatises from the catalog to build a study bibliography for reference.
              </p>
            </div>
          ) : (
            <ul className="space-y-3">
              {entries.map((entry) => {
                const parentScholar = allScholars.find(
                  (s) => s.id === entry.scholarId
                );
                return (
                  <li
                    key={`${entry.kind}-${entry.id}`}
                    className="bg-white border border-stone-200 rounded-md p-4 flex items-start justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-[11px] uppercase tracking-wider text-stone-400">
                        {entry.kind === 'scholar' ? 'Scholar Biography' : 'Treatise'} ·{' '}
                        <span className="font-mono tabular-nums">{entry.yearLabel}</span>
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          if (parentScholar) {
                            onSelectScholar(parentScholar);
                            onClose();
                          }
                        }}
                        className="mt-1 font-serif text-lg font-semibold text-stone-900 hover:text-[#1B365D] transition-colors text-left block"
                      >
                        {entry.title}
                      </button>
                      <p className="mt-0.5 text-xs text-stone-500 truncate">
                        {entry.subtitle}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onRemoveEntry(entry.kind, entry.id)}
                      aria-label={`Remove ${entry.title}`}
                      className="p-1.5 text-stone-400 hover:text-stone-800 transition-colors shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {entries.length > 0 && (
          <div className="px-6 py-4 bg-white border-t border-stone-200 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleCopyBibliography}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#1B365D] text-[#FBF9F5] rounded hover:bg-[#152A4A] transition-colors whitespace-nowrap"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>{copied ? 'Copied Bibliography' : 'Copy Bibliography'}</span>
            </button>

            <button
              type="button"
              onClick={onClearAll}
              className="text-xs font-medium text-stone-500 hover:text-stone-900 transition-colors whitespace-nowrap"
            >
              Clear All
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
