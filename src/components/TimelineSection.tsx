import { ArrowRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { DISCIPLINES, ERAS } from '../data/scholars';
import { Discipline, EraPeriod, Scholar } from '../types/scholar';

interface TimelineSectionProps {
  scholars: Scholar[];
  onSelectScholar: (scholar: Scholar) => void;
}

const TIMELINE_START = 760;
const TIMELINE_END = 1420;
const CENTURY_TICKS = [800, 900, 1000, 1100, 1200, 1300, 1400];

export default function TimelineSection({
  scholars,
  onSelectScholar,
}: TimelineSectionProps) {
  const [timelineDiscipline, setTimelineDiscipline] = useState<Discipline | 'All'>('All');
  const [activeEra, setActiveEra] = useState<EraPeriod | 'All'>('All');

  const filteredTimelineScholars = useMemo(() => {
    return [...scholars]
      .filter((s) => {
        const matchesDiscipline =
          timelineDiscipline === 'All' || s.disciplines.includes(timelineDiscipline);
        const matchesEra = activeEra === 'All' || s.era === activeEra;
        return matchesDiscipline && matchesEra;
      })
      .sort((a, b) => a.birthYear - b.birthYear);
  }, [scholars, timelineDiscipline, activeEra]);

  const spanWidth = TIMELINE_END - TIMELINE_START;

  return (
    <section id="timeline" className="bg-[#F3EFE7]/60 border-t border-b border-stone-200">
      <div className="max-w-[1200px] mx-auto px-6 py-16">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-stone-200">
          <div>
            <p className="font-mono text-xs tracking-widest uppercase text-stone-500">
              Chronological Atlas · 780 – 1406 CE
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-stone-900">
              Timeline of Scholarship &amp; Works
            </h2>
            <p className="mt-2 text-sm text-stone-600 max-w-2xl">
              Trace overlapping lifespans, centers of translation, and landmark treatises across seven centuries. Filter by subject matter to follow how a single discipline evolved over time.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label htmlFor="timeline-subject-select" className="sr-only">
              Filter timeline by discipline
            </label>
            <select
              id="timeline-subject-select"
              value={timelineDiscipline}
              onChange={(e) => setTimelineDiscipline(e.target.value as Discipline | 'All')}
              className="px-3.5 py-2 text-xs font-medium text-stone-800 bg-white border border-stone-300 rounded-md focus:outline-none focus:border-[#1B365D]"
            >
              <option value="All">All Disciplines</option>
              {DISCIPLINES.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>

            <label htmlFor="timeline-era-select" className="sr-only">
              Jump to historical century
            </label>
            <select
              id="timeline-era-select"
              value={activeEra}
              onChange={(e) => setActiveEra(e.target.value as EraPeriod | 'All')}
              className="px-3.5 py-2 text-xs font-medium text-stone-800 bg-white border border-stone-300 rounded-md focus:outline-none focus:border-[#1B365D]"
            >
              <option value="All">All Centuries</option>
              {ERAS.map((era) => (
                <option key={era} value={era}>
                  {era}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Proportional Chronological Lifespan Matrix (Desktop) */}
        <div className="mt-8 hidden md:block bg-white border border-stone-200 rounded-md p-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-medium text-stone-700">
              Lifespan Continuity Chart ({filteredTimelineScholars.length} Scholars)
            </span>
            <span className="text-xs text-stone-500">
              Click any scholar bar to inspect full biography and works
            </span>
          </div>

          {/* Century Scale Axis */}
          <div className="relative h-7 border-b border-stone-200 mb-3">
            {CENTURY_TICKS.map((year) => {
              const leftPct = ((year - TIMELINE_START) / spanWidth) * 100;
              return (
                <div
                  key={year}
                  style={{ left: `${leftPct}%` }}
                  className="absolute top-0 -translate-x-1/2 flex flex-col items-center"
                >
                  <span className="font-mono text-[11px] text-stone-500 tabular-nums">
                    {year} CE
                  </span>
                </div>
              );
            })}
          </div>

          {/* Lifespan Bars */}
          <div className="space-y-2 relative">
            {filteredTimelineScholars.map((scholar) => {
              const clampedStart = Math.max(TIMELINE_START, scholar.birthYear);
              const clampedEnd = Math.min(TIMELINE_END, scholar.deathYear);
              const leftPct = ((clampedStart - TIMELINE_START) / spanWidth) * 100;
              const widthPct = Math.max(
                4,
                ((clampedEnd - clampedStart) / spanWidth) * 100
              );

              return (
                <div key={scholar.id} className="relative h-8 flex items-center group">
                  <button
                    type="button"
                    onClick={() => onSelectScholar(scholar)}
                    style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                    className="absolute h-6 rounded bg-[#1B365D]/10 border border-[#1B365D]/30 hover:bg-[#1B365D] hover:text-[#FBF9F5] hover:border-[#1B365D] text-stone-900 transition-colors flex items-center px-2.5 overflow-hidden text-left"
                    title={`${scholar.name} (${scholar.lifespanLabel}) — ${scholar.primaryDiscipline}`}
                  >
                    <span className="text-[11px] font-medium truncate">
                      {scholar.name}
                    </span>
                  </button>
                  <span
                    style={{ left: `${Math.min(86, leftPct + widthPct + 1)}%` }}
                    className="absolute text-[11px] font-mono text-stone-400 tabular-nums pointer-events-none hidden lg:inline"
                  >
                    {scholar.birthYear}–{scholar.deathYear}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Detailed Chronological Ledger */}
        <div className="mt-10 space-y-6">
          {ERAS.filter((era) => activeEra === 'All' || era === activeEra).map((era) => {
            const eraScholars = filteredTimelineScholars.filter((s) => s.era === era);
            if (eraScholars.length === 0) return null;

            return (
              <div key={era} className="bg-white border border-stone-200 rounded-md overflow-hidden">
                <div className="px-6 py-3.5 bg-[#FBF9F5] border-b border-stone-200 flex items-center justify-between">
                  <h3 className="font-serif text-xl font-semibold text-stone-900">
                    {era}
                  </h3>
                  <span className="font-mono text-xs text-stone-500 tabular-nums">
                    {eraScholars.length} {eraScholars.length === 1 ? 'Scholar' : 'Scholars'}
                  </span>
                </div>

                <div className="divide-y divide-stone-100">
                  {eraScholars.map((scholar) => (
                    <div
                      key={scholar.id}
                      className="px-6 py-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-start hover:bg-[#FBF9F5]/60 transition-colors"
                    >
                      <div className="md:col-span-3">
                        <p className="font-mono text-xs font-medium text-[#1B365D] tabular-nums">
                          {scholar.lifespanLabel}
                        </p>
                        <p className="mt-0.5 text-xs text-stone-500">
                          {scholar.cities.join(' · ')}
                        </p>
                      </div>

                      <div className="md:col-span-6">
                        <div className="flex items-baseline gap-3 flex-wrap">
                          <button
                            type="button"
                            onClick={() => onSelectScholar(scholar)}
                            className="font-serif text-xl font-semibold text-stone-900 hover:text-[#1B365D] transition-colors text-left"
                          >
                            {scholar.name}
                          </button>
                          <span className="text-xs text-stone-500">
                            {scholar.primaryDiscipline}
                          </span>
                        </div>
                        <p className="mt-1.5 text-sm text-stone-600 leading-relaxed">
                          {scholar.summary}
                        </p>
                        <p className="mt-2 text-xs text-stone-500">
                          Key milestones:{' '}
                          {scholar.works
                            .map((w) => `${w.englishTitle} (${w.yearComposed})`)
                            .join(' · ')}
                        </p>
                      </div>

                      <div className="md:col-span-3 flex md:justify-end items-center">
                        <button
                          type="button"
                          onClick={() => onSelectScholar(scholar)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-stone-800 border border-stone-300 rounded-md hover:border-[#1B365D] hover:text-[#1B365D] transition-colors whitespace-nowrap"
                        >
                          <span>View Biography</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
