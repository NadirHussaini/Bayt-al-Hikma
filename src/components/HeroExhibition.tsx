import { Search, X } from 'lucide-react';
import { useState } from 'react';
import { HERO_LIBRARY_IMAGE } from '../data/scholars';

interface HeroExhibitionProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onQuickSubject: (topic: string) => void;
  scholarCount: number;
  workCount: number;
  disciplineCount: number;
}

const QUICK_SEARCH_TERMS = [
  'Algebra',
  'Optics',
  'Surgery',
  'Astronomy',
  'Historiography',
  'Pulmonary Circulation',
];

export default function HeroExhibition({
  searchQuery,
  onSearchChange,
  onQuickSubject,
  scholarCount,
  workCount,
  disciplineCount,
}: HeroExhibitionProps) {
  const [imgError, setImgError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const el = document.getElementById('catalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="top" className="border-b border-stone-200 bg-[#FBF9F5]">
      <div className="max-w-[1200px] mx-auto px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Editorial & Search Column */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            <div>
              <p className="font-mono text-xs tracking-widest uppercase text-stone-500">
                Archival Index · 750–1450 CE · Classical Scholarship
              </p>
              <h1 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.08] font-semibold text-stone-900 tracking-tight text-balance">
                Classical Muslim Scholars &amp; Their Enduring Works
              </h1>
              <p className="mt-5 text-base sm:text-[17px] leading-relaxed text-stone-600 max-w-xl">
                Search six centuries of foundational treatises across mathematics, medicine,
                optics, astronomy, jurisprudence, and historiography. Explore annotated
                biographies, trace intellectual lineages, and navigate the chronological timeline.
              </p>
            </div>

            {/* Subject Matter Search Engine */}
            <div className="pt-2">
              <form onSubmit={handleSubmit} className="relative">
                <label htmlFor="hero-subject-search" className="sr-only">
                  Search scholars, subjects, treatises, or cities
                </label>
                <div className="relative flex items-center bg-white border border-stone-300 rounded-md focus-within:border-[#1B365D] focus-within:ring-1 focus-within:ring-[#1B365D] transition-colors">
                  <Search
                    className="w-4 h-4 text-stone-400 ml-4 shrink-0"
                    aria-hidden="true"
                  />
                  <input
                    id="hero-subject-search"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Search by subject (e.g. optics, algebra, surgery), scholar, or work..."
                    className="w-full px-3.5 py-3.5 text-sm text-stone-900 placeholder:text-stone-400 bg-transparent focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => onSearchChange('')}
                      aria-label="Clear search query"
                      className="p-2 mr-1 text-stone-400 hover:text-stone-700 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                  <button
                    type="submit"
                    className="mr-1.5 px-4 py-2 text-xs font-medium bg-[#1B365D] text-[#FBF9F5] rounded hover:bg-[#152A4A] transition-colors whitespace-nowrap shrink-0"
                  >
                    Search Archive
                  </button>
                </div>
              </form>

              <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-stone-500">
                <span className="font-medium text-stone-700">Popular subjects:</span>
                {QUICK_SEARCH_TERMS.map((term, idx) => (
                  <span key={term} className="inline-flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        onQuickSubject(term);
                        document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="text-stone-600 hover:text-[#1B365D] underline decoration-stone-300 hover:decoration-[#1B365D] underline-offset-4 transition-colors whitespace-nowrap"
                    >
                      {term}
                    </button>
                    {idx < QUICK_SEARCH_TERMS.length - 1 && (
                      <span aria-hidden="true" className="text-stone-300">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Curatorial Photography Column */}
          <div className="lg:col-span-5 flex flex-col">
            <figure className="flex-1 flex flex-col">
              <div className="relative flex-1 min-h-[280px] lg:min-h-[360px] bg-stone-200 border border-stone-200 rounded-md overflow-hidden">
                {!imgError ? (
                  <img
                    src={HERO_LIBRARY_IMAGE}
                    alt="Classical Islamic manuscript library hall with limestone arches, cedarwood shelves, and brass astrolabe"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover lg:h-full"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#F3EFE7] to-[#E6DFD3]">
                    <span className="font-serif text-2xl text-stone-800">
                      Al-Qarawiyyin &amp; House of Wisdom Tradition
                    </span>
                    <span className="mt-2 text-xs text-stone-500">
                      Classical Manuscript Reading Hall
                    </span>
                  </div>
                )}
              </div>
              <figcaption className="mt-2.5 text-xs font-serif italic text-stone-500">
                Fig. 1 — Archival study of classical manuscript colonnades, wooden lecterns, and brass sighting instruments.
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Full-Width 4-Column Index Strip Below Hero Split */}
        <dl className="mt-12 pt-8 border-t border-stone-200 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div>
            <dt className="text-xs uppercase tracking-widest text-stone-500">
              Catalogued Scholars
            </dt>
            <dd className="mt-1.5 font-serif text-3xl font-semibold text-stone-900 tabular-nums">
              {scholarCount} Polymaths
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-widest text-stone-500">
              Primary Treatises
            </dt>
            <dd className="mt-1.5 font-serif text-3xl font-semibold text-stone-900 tabular-nums">
              {workCount} Key Works
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-widest text-stone-500">
              Subject Taxonomies
            </dt>
            <dd className="mt-1.5 font-serif text-3xl font-semibold text-stone-900 tabular-nums">
              {disciplineCount} Disciplines
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-widest text-stone-500">
              Historical Span
            </dt>
            <dd className="mt-1.5 font-serif text-3xl font-semibold text-stone-900 tabular-nums">
              780 – 1406 CE
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
