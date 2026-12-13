import { ArrowRight, Bookmark, Check, RotateCcw } from 'lucide-react';
import { Scholar, ScholarWork } from '../types/scholar';

export interface WorkWithAuthor {
  work: ScholarWork;
  scholar: Scholar;
}

interface WorksCatalogListProps {
  items: WorkWithAuthor[];
  onSelectScholar: (scholar: Scholar) => void;
  isWorkSaved: (workId: string) => boolean;
  onToggleSaveWork: (work: ScholarWork, scholar: Scholar) => void;
  onResetFilters: () => void;
}

export default function WorksCatalogList({
  items,
  onSelectScholar,
  isWorkSaved,
  onToggleSaveWork,
  onResetFilters,
}: WorksCatalogListProps) {
  if (items.length === 0) {
    return (
      <div className="py-16 text-center bg-white border border-stone-200 rounded-md px-6">
        <p className="font-serif text-2xl font-medium text-stone-900">
          No matching treatises found in the bibliography
        </p>
        <p className="mt-2 text-sm text-stone-600 max-w-md mx-auto">
          Adjust your subject filter or keyword to discover works across mathematics, medicine, optics, law, and history.
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="mt-6 inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#1B365D] text-[#FBF9F5] rounded-md hover:bg-[#152A4A] transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Reset Search &amp; Filters</span>
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white border border-stone-200 rounded-md divide-y divide-stone-200">
      {items.map(({ work, scholar }) => {
        const saved = isWorkSaved(work.id);
        return (
          <article
            key={`${scholar.id}-${work.id}`}
            className="p-6 sm:p-7 hover:bg-[#FBF9F5]/70 transition-colors"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left Accession & Chronology Column */}
              <div className="lg:col-span-3 space-y-1.5">
                <p className="font-mono text-[11px] tracking-wider text-stone-400 tabular-nums">
                  {work.accessionCode}
                </p>
                <p className="text-xs font-semibold text-[#1B365D]">
                  {work.subject}
                </p>
                <p className="font-mono text-xs text-stone-600 tabular-nums">
                  Composed {work.yearComposed}
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectScholar(scholar)}
                    className="text-xs font-medium text-stone-700 hover:text-[#1B365D] underline decoration-stone-300 hover:decoration-[#1B365D] underline-offset-4 transition-colors text-left"
                  >
                    {scholar.name} ({scholar.lifespanLabel})
                  </button>
                </div>
              </div>

              {/* Center Titles & Synopsis */}
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-serif text-2xl font-semibold text-stone-900">
                    {work.englishTitle}
                  </h3>
                  <span dir="rtl" lang="ar" className="font-serif text-base text-stone-500">
                    {work.arabicTitle}
                  </span>
                </div>
                <p className="mt-1 text-xs font-medium italic text-stone-500">
                  {work.title}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-stone-700">
                  {work.synopsis}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-stone-500">
                  <span className="font-semibold text-stone-700">Historical significance: </span>
                  {work.impact}
                </p>

                <p className="mt-3 text-xs text-stone-500">
                  Topics: {work.topics.join(' · ')}
                </p>
              </div>

              {/* Right Actions */}
              <div className="lg:col-span-2 flex lg:flex-col items-center lg:items-end justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onToggleSaveWork(work, scholar)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded border transition-colors whitespace-nowrap ${
                    saved
                      ? 'bg-[#1B365D] text-[#FBF9F5] border-[#1B365D]'
                      : 'bg-white text-stone-700 border-stone-300 hover:border-stone-500'
                  }`}
                >
                  {saved ? (
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>{saved ? 'Saved' : 'Save Work'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onSelectScholar(scholar)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#1B365D] hover:text-[#152A4A] transition-colors whitespace-nowrap"
                >
                  <span>Author Bio</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
