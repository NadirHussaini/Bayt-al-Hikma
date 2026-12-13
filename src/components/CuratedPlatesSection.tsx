import { useState } from 'react';
import { CURATED_PLATES } from '../data/scholars';
import { Discipline, Scholar } from '../types/scholar';

interface CuratedPlatesSectionProps {
  scholars: Scholar[];
  onSelectScholar: (scholar: Scholar) => void;
  onFilterDiscipline: (discipline: Discipline) => void;
}

export default function CuratedPlatesSection({
  scholars,
  onSelectScholar,
  onFilterDiscipline,
}: CuratedPlatesSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="plates" className="bg-[#FBF9F5]">
      <div className="max-w-[1200px] mx-auto px-6 py-16">
        <div className="pb-8 border-b border-stone-200 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs tracking-widest uppercase text-stone-500">
              Exhibition Gallery
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-stone-900">
              Curated Instruments &amp; Manuscript Plates
            </h2>
          </div>
          <p className="text-sm text-stone-600 max-w-md">
            Select an exhibition plate to filter by its discipline or inspect the biographies of its associated scholars.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          {CURATED_PLATES.map((plate) => {
            const linkedScholars = scholars.filter((s) =>
              plate.scholarIds.includes(s.id)
            );
            const hasFailed = failedImages[plate.id];

            return (
              <figure
                key={plate.id}
                className="bg-white border border-stone-200 rounded-md overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] bg-stone-100 border-b border-stone-200 overflow-hidden">
                  {!hasFailed ? (
                    <img
                      src={plate.image}
                      alt={plate.title}
                      referrerPolicy="no-referrer"
                      onError={() => handleImageError(plate.id)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#F3EFE7] to-[#E6DFD3]">
                      <span className="font-mono text-xs text-stone-500">
                        {plate.accession}
                      </span>
                      <span className="mt-2 font-serif text-2xl text-stone-800">
                        {plate.title}
                      </span>
                    </div>
                  )}
                </div>

                <figcaption className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="font-mono text-[11px] tracking-widest uppercase text-stone-400">
                      {plate.accession}
                    </p>
                    <h3 className="mt-1.5 font-serif text-2xl font-semibold text-stone-900">
                      {plate.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-stone-600">
                      {plate.caption}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-stone-100 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                      <span className="text-stone-400">Scholars:</span>
                      {linkedScholars.map((s, idx) => (
                        <span key={s.id} className="inline-flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => onSelectScholar(s)}
                            className="font-medium text-[#1B365D] hover:underline underline-offset-4"
                          >
                            {s.name}
                          </button>
                          {idx < linkedScholars.length - 1 && (
                            <span aria-hidden="true" className="text-stone-300">
                              ·
                            </span>
                          )}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        onFilterDiscipline(plate.disciplines[0]);
                        document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="text-xs font-medium text-stone-600 hover:text-stone-900 underline decoration-stone-300 underline-offset-4 whitespace-nowrap"
                    >
                      Explore {plate.disciplines[0]}
                    </button>
                  </div>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
