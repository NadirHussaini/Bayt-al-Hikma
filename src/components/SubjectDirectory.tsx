import { RotateCcw } from 'lucide-react';
import { DISCIPLINES, ERAS, FEATURED_SUBJECT_TOPICS, REGIONS } from '../data/scholars';
import { Discipline, EraPeriod, Region } from '../types/scholar';

export type SearchMode = 'scholars' | 'works';
export type SortOption = 'chronological-asc' | 'chronological-desc' | 'alphabetical' | 'works-count';

interface SubjectDirectoryProps {
  searchMode: SearchMode;
  onSearchModeChange: (mode: SearchMode) => void;
  selectedDiscipline: Discipline | 'All';
  onDisciplineChange: (discipline: Discipline | 'All') => void;
  selectedEra: EraPeriod | 'All';
  onEraChange: (era: EraPeriod | 'All') => void;
  selectedRegion: Region | 'All';
  onRegionChange: (region: Region | 'All') => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onResetFilters: () => void;
  totalScholarsCount: number;
  totalWorksCount: number;
  filteredCount: number;
}

export default function SubjectDirectory({
  searchMode,
  onSearchModeChange,
  selectedDiscipline,
  onDisciplineChange,
  selectedEra,
  onEraChange,
  selectedRegion,
  onRegionChange,
  sortBy,
  onSortChange,
  searchQuery,
  onSearchChange,
  onResetFilters,
  totalScholarsCount,
  totalWorksCount,
  filteredCount,
}: SubjectDirectoryProps) {
  const hasActiveFilters =
    selectedDiscipline !== 'All' ||
    selectedEra !== 'All' ||
    selectedRegion !== 'All' ||
    searchQuery.trim() !== '';

  return (
    <section id="subjects" className="bg-[#F3EFE7]/65 border-b border-stone-200">
      <div className="max-w-[1200px] mx-auto px-6 py-10">
        {/* Top Row: Section Heading + Search Mode Segmented Control */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-stone-200">
          <div>
            <p className="font-mono text-xs tracking-widest uppercase text-stone-500">
              Subject Matter Index
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-semibold text-stone-900">
              Browse by Discipline &amp; Treatise Topic
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Search result view mode"
            className="inline-flex items-center p-1 bg-stone-200/80 rounded-md self-start md:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={searchMode === 'scholars'}
              onClick={() => onSearchModeChange('scholars')}
              className={`px-4 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                searchMode === 'scholars'
                  ? 'bg-white text-stone-900 shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Scholars ({totalScholarsCount})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={searchMode === 'works'}
              onClick={() => onSearchModeChange('works')}
              className={`px-4 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                searchMode === 'works'
                  ? 'bg-white text-stone-900 shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Works &amp; Treatises ({totalWorksCount})
            </button>
          </div>
        </div>

        {/* Discipline Interactive Filter Buttons */}
        <div className="pt-6">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onDisciplineChange('All')}
              className={`px-3.5 py-2 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                selectedDiscipline === 'All'
                  ? 'bg-[#1B365D] text-[#FBF9F5] border-[#1B365D]'
                  : 'bg-white text-stone-700 border-stone-200 hover:border-stone-400 hover:text-stone-900'
              }`}
            >
              All Subjects
            </button>
            {DISCIPLINES.map((discipline) => (
              <button
                key={discipline}
                type="button"
                onClick={() => onDisciplineChange(discipline)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                  selectedDiscipline === discipline
                    ? 'bg-[#1B365D] text-[#FBF9F5] border-[#1B365D]'
                    : 'bg-white text-stone-700 border-stone-200 hover:border-stone-400 hover:text-stone-900'
                }`}
              >
                {discipline}
              </button>
            ))}
          </div>
        </div>

        {/* Secondary Era, Region, Sort & Topic Quick-Jumps */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Era / Region / Sort Controls */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label
                htmlFor="era-filter"
                className="block text-[11px] font-medium uppercase tracking-wider text-stone-500 mb-1.5"
              >
                Historical Era
              </label>
              <select
                id="era-filter"
                value={selectedEra}
                onChange={(e) => onEraChange(e.target.value as EraPeriod | 'All')}
                className="w-full px-3 py-2 text-xs font-medium text-stone-800 bg-white border border-stone-300 rounded-md focus:outline-none focus:border-[#1B365D]"
              >
                <option value="All">All Centuries (750–1450 CE)</option>
                {ERAS.map((era) => (
                  <option key={era} value={era}>
                    {era}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="region-filter"
                className="block text-[11px] font-medium uppercase tracking-wider text-stone-500 mb-1.5"
              >
                Scholarly Region
              </label>
              <select
                id="region-filter"
                value={selectedRegion}
                onChange={(e) => onRegionChange(e.target.value as Region | 'All')}
                className="w-full px-3 py-2 text-xs font-medium text-stone-800 bg-white border border-stone-300 rounded-md focus:outline-none focus:border-[#1B365D]"
              >
                <option value="All">All Regions</option>
                {REGIONS.map((region) => (
                  <option key={region} value={region}>
                    {region}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="sort-order"
                className="block text-[11px] font-medium uppercase tracking-wider text-stone-500 mb-1.5"
              >
                Catalog Order
              </label>
              <select
                id="sort-order"
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as SortOption)}
                className="w-full px-3 py-2 text-xs font-medium text-stone-800 bg-white border border-stone-300 rounded-md focus:outline-none focus:border-[#1B365D]"
              >
                <option value="chronological-asc">Chronological (Earliest)</option>
                <option value="chronological-desc">Chronological (Latest)</option>
                <option value="alphabetical">Alphabetical (A–Z)</option>
                {searchMode === 'scholars' && (
                  <option value="works-count">Most Catalogued Works</option>
                )}
              </select>
            </div>
          </div>

          {/* Specific Subject Matter Topics */}
          <div className="lg:col-span-5">
            <p className="text-[11px] font-medium uppercase tracking-wider text-stone-500 mb-1.5">
              Index of Key Research Topics
            </p>
            <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-xs leading-relaxed">
              {FEATURED_SUBJECT_TOPICS.map((topic) => {
                const isActive = searchQuery.toLowerCase() === topic.toLowerCase();
                return (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => onSearchChange(isActive ? '' : topic)}
                    className={`underline underline-offset-4 transition-colors ${
                      isActive
                        ? 'text-[#1B365D] font-semibold decoration-[#1B365D]'
                        : 'text-stone-600 decoration-stone-300 hover:text-stone-900 hover:decoration-stone-600'
                    }`}
                  >
                    {topic}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Active Result Summary & Reset */}
        <div className="mt-6 pt-4 border-t border-stone-200/80 flex flex-wrap items-center justify-between gap-4 text-xs text-stone-600">
          <div className="tabular-nums">
            Showing <span className="font-semibold text-stone-900">{filteredCount}</span>{' '}
            {searchMode === 'scholars'
              ? filteredCount === 1
                ? 'scholar'
                : 'scholars'
              : filteredCount === 1
                ? 'treatise'
                : 'treatises'}
            {searchQuery.trim() ? ` matching “${searchQuery.trim()}”` : ''}
            {selectedDiscipline !== 'All' ? ` in ${selectedDiscipline}` : ''}
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1B365D] hover:text-[#152A4A] transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset All Filters</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
