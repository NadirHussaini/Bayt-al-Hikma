import { ArrowRight, Bookmark, Check, RotateCcw } from 'lucide-react';
import { Scholar } from '../types/scholar';

interface ScholarGridProps {
  scholars: Scholar[];
  onSelectScholar: (scholar: Scholar) => void;
  isScholarSaved: (scholarId: string) => boolean;
  onToggleSaveScholar: (scholar: Scholar) => void;
  onResetFilters: () => void;
}

export default function ScholarGrid({
  scholars,
  onSelectScholar,
  isScholarSaved,
  onToggleSaveScholar,
  onResetFilters,
}: ScholarGridProps) {
  if (scholars.length === 0) {
    return (
      <div className="py-16 text-center bg-white border border-stone-200 rounded-md px-6">
        <p className="font-serif text-2xl font-medium text-stone-900">
          No matching scholars found in the catalog
        </p>
        <p className="mt-2 text-sm text-stone-600 max-w-md mx-auto">
          Try broadening your subject matter query, selecting another historical era, or clearing active filters.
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
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {scholars.map((scholar) => {
        const saved = isScholarSaved(scholar.id);
        return (
          <article
            key={scholar.id}
            className="group bg-white border border-stone-200 rounded-md p-6 flex flex-col justify-between hover:border-stone-400 transition-colors"
          >
            <div>
              {/* Quiet 1-line unboxed metadata kicker */}
              <div className="flex items-center justify-between gap-2 text-xs text-stone-500">
                <span className="truncate font-medium text-[#1B365D]">
                  {scholar.primaryDiscipline}
                </span>
                <span className="font-mono text-[11px] tabular-nums shrink-0 text-stone-500">
                  {scholar.lifespanLabel}
                </span>
              </div>

              {/* Scholar Name + Arabic Script */}
              <div className="mt-3 pb-4 border-b border-stone-100">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-serif text-2xl font-semibold text-stone-900 leading-tight group-hover:text-[#1B365D] transition-colors">
                    <button
                      type="button"
                      onClick={() => onSelectScholar(scholar)}
                      className="text-left focus-visible:outline-none focus-visible:underline"
                    >
                      {scholar.name}
                    </button>
                  </h3>
                  <span
                    dir="rtl"
                    lang="ar"
                    className="text-sm text-stone-500 shrink-0 font-serif"
                  >
                    {scholar.arabicName}
                  </span>
                </div>
                <p className="mt-1 text-xs text-stone-500">
                  {scholar.honorific}
                  {scholar.latinizedName ? ` · Lat. ${scholar.latinizedName}` : ''}
                </p>
              </div>

              {/* Concise Summary */}
              <p className="mt-4 text-sm leading-relaxed text-stone-600 line-clamp-3">
                {scholar.summary}
              </p>

              {/* Major Works Preview (unboxed list) */}
              <div className="mt-5 pt-4 border-t border-stone-100">
                <p className="text-[11px] font-medium uppercase tracking-wider text-stone-400">
                  Selected Treatises
                </p>
                <ul className="mt-2 space-y-1.5">
                  {scholar.works.slice(0, 2).map((work) => (
                    <li
                      key={work.id}
                      className="text-xs text-stone-700 flex items-baseline justify-between gap-3"
                    >
                      <span className="font-medium truncate">{work.englishTitle}</span>
                      <span className="font-mono text-[11px] text-stone-400 tabular-nums shrink-0">
                        {work.yearComposed}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Footer Metadata + Actions */}
            <div className="mt-6 pt-4 border-t border-stone-200/80 flex items-center justify-between gap-4">
              <span className="text-xs text-stone-500 truncate">
                {scholar.cities.slice(0, 2).join(', ')}
              </span>

              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => onToggleSaveScholar(scholar)}
                  aria-label={saved ? `Remove ${scholar.name} from reading list` : `Save ${scholar.name} to reading list`}
                  className={`inline-flex items-center gap-1 text-xs font-medium transition-colors whitespace-nowrap ${
                    saved
                      ? 'text-[#1B365D]'
                      : 'text-stone-500 hover:text-stone-900'
                  }`}
                >
                  {saved ? (
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>{saved ? 'Saved' : 'Save'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onSelectScholar(scholar)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#1B365D] hover:text-[#152A4A] transition-colors whitespace-nowrap"
                >
                  <span>Monograph</span>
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
