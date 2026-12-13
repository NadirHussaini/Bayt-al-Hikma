import { ArrowRight, Bookmark, Check, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Scholar, ScholarWork } from '../types/scholar';

interface ScholarMonographModalProps {
  scholar: Scholar | null;
  allScholars: Scholar[];
  onClose: () => void;
  onSelectScholar: (scholar: Scholar) => void;
  isScholarSaved: (scholarId: string) => boolean;
  onToggleSaveScholar: (scholar: Scholar) => void;
  isWorkSaved: (workId: string) => boolean;
  onToggleSaveWork: (work: ScholarWork, scholar: Scholar) => void;
}

export default function ScholarMonographModal({
  scholar,
  allScholars,
  onClose,
  onSelectScholar,
  isScholarSaved,
  onToggleSaveScholar,
  isWorkSaved,
  onToggleSaveWork,
}: ScholarMonographModalProps) {
  const [plateError, setPlateError] = useState(false);

  useEffect(() => {
    setPlateError(false);
  }, [scholar?.id]);

  useEffect(() => {
    if (!scholar) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [scholar, onClose]);

  if (!scholar) return null;

  const savedScholar = isScholarSaved(scholar.id);
  const mentors = allScholars.filter((s) => scholar.influencedByIds.includes(s.id));
  const successors = allScholars.filter((s) => scholar.influencedIds.includes(s.id));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="monograph-scholar-title"
      className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/55 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div className="min-h-full px-4 py-8 sm:px-6 lg:py-12 flex items-start justify-center">
        <div
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-[1040px] bg-[#FBF9F5] border border-stone-300 rounded-md shadow-xl overflow-hidden"
        >
          {/* Sticky Top Accession Bar */}
          <div className="px-6 sm:px-8 py-4 bg-white border-b border-stone-200 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-xs text-stone-500 min-w-0">
              <span className="font-mono tracking-wider uppercase tabular-nums truncate">
                {scholar.accessionId}
              </span>
              <span aria-hidden="true">·</span>
              <span className="truncate font-medium text-[#1B365D]">
                {scholar.primaryDiscipline}
              </span>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onToggleSaveScholar(scholar)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded border transition-colors whitespace-nowrap ${
                  savedScholar
                    ? 'bg-[#1B365D] text-[#FBF9F5] border-[#1B365D]'
                    : 'bg-white text-stone-700 border-stone-300 hover:border-stone-500'
                }`}
              >
                {savedScholar ? (
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>{savedScholar ? 'Saved to List' : 'Save Scholar'}</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close monograph"
                className="p-2 text-stone-500 hover:text-stone-900 rounded hover:bg-stone-100 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Monograph Body: Asymmetric 70% Narrative / 30% Accession Margin */}
          <div className="p-6 sm:p-10">
            {/* Editorial Title Block */}
            <header className="pb-8 border-b border-stone-200">
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <h2
                  id="monograph-scholar-title"
                  className="font-serif text-4xl sm:text-5xl font-semibold text-stone-900 leading-tight"
                >
                  {scholar.name}
                </h2>
                <span
                  dir="rtl"
                  lang="ar"
                  className="font-serif text-2xl sm:text-3xl text-stone-600"
                >
                  {scholar.arabicName}
                </span>
              </div>
              <p className="mt-2 text-base text-stone-700">
                {scholar.fullName}
                {scholar.latinizedName ? ` (Latinized: ${scholar.latinizedName})` : ''}
              </p>
              <p className="mt-1 text-xs uppercase tracking-widest text-stone-500">
                {scholar.honorific} · {scholar.lifespanLabel} · {scholar.cities.join(', ')}
              </p>
            </header>

            <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              {/* Left 70%: Biography, Pull Quote, Works, Milestones */}
              <div className="lg:col-span-8 space-y-10">
                {/* Biography with Drop Cap */}
                <section aria-label="Biography">
                  <h3 className="text-xs uppercase tracking-widest font-medium text-stone-500 mb-4">
                    Biographical Essay
                  </h3>
                  <div className="space-y-5 text-[15.5px] leading-[1.8] text-stone-800 max-w-prose">
                    {scholar.biography.map((paragraph, index) => (
                      <p
                        key={index}
                        className={
                          index === 0
                            ? 'first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none first-letter:text-[#1B365D]'
                            : ''
                        }
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </section>

                {/* Museum Pull Quote (Hairline top & bottom rules, no thick left bar) */}
                <figure className="py-6 border-t border-b border-stone-300">
                  <blockquote className="font-serif italic text-xl sm:text-2xl leading-relaxed text-stone-800">
                    “{scholar.quote.text}”
                  </blockquote>
                  <figcaption className="mt-3 text-xs font-sans text-stone-500">
                    — {scholar.quote.source}
                  </figcaption>
                </figure>

                {/* Catalog of Works */}
                <section aria-label="Catalog of Works">
                  <div className="flex items-baseline justify-between mb-4">
                    <h3 className="text-xs uppercase tracking-widest font-medium text-stone-500">
                      Foundational Works &amp; Treatises ({scholar.works.length})
                    </h3>
                  </div>

                  <div className="bg-white border border-stone-200 rounded-md divide-y divide-stone-200">
                    {scholar.works.map((work) => {
                      const savedWork = isWorkSaved(work.id);
                      return (
                        <div key={work.id} className="p-5 sm:p-6">
                          <div className="flex flex-wrap items-start justify-between gap-4">
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                                <span className="font-mono text-[11px] tabular-nums">
                                  {work.accessionCode}
                                </span>
                                <span aria-hidden="true">·</span>
                                <span className="font-medium text-[#1B365D]">
                                  {work.subject}
                                </span>
                                <span aria-hidden="true">·</span>
                                <span className="font-mono tabular-nums">
                                  {work.yearComposed}
                                </span>
                              </div>

                              <h4 className="mt-2 font-serif text-2xl font-semibold text-stone-900">
                                {work.englishTitle}
                              </h4>
                              <div className="mt-1 flex flex-wrap items-baseline justify-between gap-2">
                                <p className="text-xs italic text-stone-600">
                                  {work.title}
                                </p>
                                <span
                                  dir="rtl"
                                  lang="ar"
                                  className="font-serif text-sm text-stone-500"
                                >
                                  {work.arabicTitle}
                                </span>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => onToggleSaveWork(work, scholar)}
                              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded border transition-colors whitespace-nowrap shrink-0 ${
                                savedWork
                                  ? 'bg-[#1B365D] text-[#FBF9F5] border-[#1B365D]'
                                  : 'bg-white text-stone-700 border-stone-300 hover:border-stone-500'
                              }`}
                            >
                              {savedWork ? (
                                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                              ) : (
                                <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                              )}
                              <span>{savedWork ? 'Saved' : 'Save Work'}</span>
                            </button>
                          </div>

                          <p className="mt-3 text-sm leading-relaxed text-stone-700">
                            {work.synopsis}
                          </p>
                          <p className="mt-2 text-xs leading-relaxed text-stone-500">
                            <span className="font-semibold text-stone-700">Legacy: </span>
                            {work.impact}
                          </p>
                          <p className="mt-2.5 text-xs text-stone-500">
                            Subjects: {work.topics.join(' · ')}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </section>

                {/* Biographical Milestones */}
                <section aria-label="Life Milestones">
                  <h3 className="text-xs uppercase tracking-widest font-medium text-stone-500 mb-4">
                    Biographical Chronology
                  </h3>
                  <dl className="bg-white border border-stone-200 rounded-md divide-y divide-stone-100">
                    {scholar.milestones.map((m, idx) => (
                      <div
                        key={idx}
                        className="px-5 py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4"
                      >
                        <dt className="sm:col-span-3 font-mono text-xs font-medium text-[#1B365D] tabular-nums">
                          {m.year}
                        </dt>
                        <dd className="sm:col-span-9 text-sm text-stone-700">
                          {m.event}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </section>
              </div>

              {/* Right 30%: Accession Metadata & Lineage Sidebar */}
              <aside className="lg:col-span-4 space-y-8">
                {scholar.plateImage && !plateError && (
                  <figure className="bg-white border border-stone-200 rounded-md overflow-hidden">
                    <img
                      src={scholar.plateImage}
                      alt={scholar.plateCaption || scholar.name}
                      referrerPolicy="no-referrer"
                      onError={() => setPlateError(true)}
                      className="w-full aspect-[4/3] object-cover"
                    />
                    {scholar.plateCaption && (
                      <figcaption className="p-3 text-xs font-serif italic text-stone-500 border-t border-stone-100">
                        {scholar.plateCaption}
                      </figcaption>
                    )}
                  </figure>
                )}

                <div className="bg-white border border-stone-200 rounded-md p-5">
                  <h3 className="text-xs uppercase tracking-widest font-medium text-stone-500 pb-3 border-b border-stone-200">
                    Archival Metadata
                  </h3>

                  <dl className="divide-y divide-stone-100 text-xs">
                    <div className="py-3">
                      <dt className="text-stone-400 uppercase tracking-wider text-[10px]">
                        Gregorian &amp; Hijri Dates
                      </dt>
                      <dd className="mt-1 font-mono text-stone-800 tabular-nums">
                        {scholar.lifespanLabel} ({scholar.hijriLifespan})
                      </dd>
                    </div>
                    <div className="py-3">
                      <dt className="text-stone-400 uppercase tracking-wider text-[10px]">
                        Historical Era
                      </dt>
                      <dd className="mt-1 text-stone-800 font-medium">{scholar.era}</dd>
                    </div>
                    <div className="py-3">
                      <dt className="text-stone-400 uppercase tracking-wider text-[10px]">
                        Region &amp; Centers
                      </dt>
                      <dd className="mt-1 text-stone-800">
                        {scholar.region} · {scholar.cities.join(', ')}
                      </dd>
                    </div>
                    <div className="py-3">
                      <dt className="text-stone-400 uppercase tracking-wider text-[10px]">
                        Disciplines
                      </dt>
                      <dd className="mt-1 text-stone-800">
                        {scholar.disciplines.join(' · ')}
                      </dd>
                    </div>
                    <div className="py-3">
                      <dt className="text-stone-400 uppercase tracking-wider text-[10px]">
                        Subject Specializations
                      </dt>
                      <dd className="mt-1 text-stone-700 leading-relaxed">
                        {scholar.topics.join(' · ')}
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* Intellectual Lineage */}
                {(mentors.length > 0 || successors.length > 0) && (
                  <div className="bg-white border border-stone-200 rounded-md p-5 space-y-5">
                    <h3 className="text-xs uppercase tracking-widest font-medium text-stone-500 pb-3 border-b border-stone-200">
                      Intellectual Lineage
                    </h3>

                    {mentors.length > 0 && (
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-stone-400 mb-2">
                          Built Upon Predecessors
                        </p>
                        <ul className="space-y-1.5">
                          {mentors.map((m) => (
                            <li key={m.id}>
                              <button
                                type="button"
                                onClick={() => onSelectScholar(m)}
                                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1B365D] hover:underline underline-offset-4"
                              >
                                <span>{m.name}</span>
                                <span className="text-stone-400 font-mono">
                                  ({m.birthYear})
                                </span>
                                <ArrowRight className="w-3 h-3" aria-hidden="true" />
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {successors.length > 0 && (
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-stone-400 mb-2">
                          Influenced Later Scholars
                        </p>
                        <ul className="space-y-1.5">
                          {successors.map((s) => (
                            <li key={s.id}>
                              <button
                                type="button"
                                onClick={() => onSelectScholar(s)}
                                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1B365D] hover:underline underline-offset-4"
                              >
                                <span>{s.name}</span>
                                <span className="text-stone-400 font-mono">
                                  ({s.birthYear})
                                </span>
                                <ArrowRight className="w-3 h-3" aria-hidden="true" />
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </aside>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
