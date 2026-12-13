import { useEffect, useMemo, useState } from 'react';
import CuratedPlatesSection from './components/CuratedPlatesSection';
import Footer from './components/Footer';
import Header from './components/Header';
import HeroExhibition from './components/HeroExhibition';
import ReadingListDrawer from './components/ReadingListDrawer';
import ScholarGrid from './components/ScholarGrid';
import ScholarMonographModal from './components/ScholarMonographModal';
import SubjectDirectory, { SearchMode, SortOption } from './components/SubjectDirectory';
import TimelineSection from './components/TimelineSection';
import WorksCatalogList, { WorkWithAuthor } from './components/WorksCatalogList';
import { DISCIPLINES, SCHOLARS } from './data/scholars';
import {
  Discipline,
  EraPeriod,
  ReadingListEntry,
  Region,
  Scholar,
  ScholarWork,
} from './types/scholar';

const READING_LIST_STORAGE_KEY = 'bayt_al_hikma_reading_list_v1';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchMode, setSearchMode] = useState<SearchMode>('scholars');
  const [selectedDiscipline, setSelectedDiscipline] = useState<Discipline | 'All'>('All');
  const [selectedEra, setSelectedEra] = useState<EraPeriod | 'All'>('All');
  const [selectedRegion, setSelectedRegion] = useState<Region | 'All'>('All');
  const [sortBy, setSortBy] = useState<SortOption>('chronological-asc');

  const [activeScholar, setActiveScholar] = useState<Scholar | null>(null);
  const [isReadingListOpen, setIsReadingListOpen] = useState(false);

  const [readingList, setReadingList] = useState<ReadingListEntry[]>(() => {
    try {
      const stored = localStorage.getItem(READING_LIST_STORAGE_KEY);
      return stored ? (JSON.parse(stored) as ReadingListEntry[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(READING_LIST_STORAGE_KEY, JSON.stringify(readingList));
    } catch {
      // Ignore storage quota errors
    }
  }, [readingList]);

  const totalWorksCount = useMemo(
    () => SCHOLARS.reduce((sum, scholar) => sum + scholar.works.length, 0),
    []
  );

  const filteredScholars = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const matches = SCHOLARS.filter((scholar) => {
      if (selectedDiscipline !== 'All' && !scholar.disciplines.includes(selectedDiscipline)) {
        return false;
      }
      if (selectedEra !== 'All' && scholar.era !== selectedEra) {
        return false;
      }
      if (selectedRegion !== 'All' && scholar.region !== selectedRegion) {
        return false;
      }

      if (!q) return true;

      const haystack = [
        scholar.name,
        scholar.fullName,
        scholar.arabicName,
        scholar.latinizedName ?? '',
        scholar.honorific,
        scholar.summary,
        scholar.region,
        scholar.cities.join(' '),
        scholar.disciplines.join(' '),
        scholar.topics.join(' '),
        ...scholar.works.flatMap((w) => [
          w.title,
          w.arabicTitle,
          w.englishTitle,
          w.subject,
          w.topics.join(' '),
          w.synopsis,
          w.impact,
        ]),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });

    return [...matches].sort((a, b) => {
      if (sortBy === 'chronological-asc') return a.birthYear - b.birthYear;
      if (sortBy === 'chronological-desc') return b.birthYear - a.birthYear;
      if (sortBy === 'works-count') return b.works.length - a.works.length || a.birthYear - b.birthYear;
      return a.name.localeCompare(b.name);
    });
  }, [searchQuery, selectedDiscipline, selectedEra, selectedRegion, sortBy]);

  const filteredWorks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const collected: WorkWithAuthor[] = [];

    for (const scholar of SCHOLARS) {
      if (selectedEra !== 'All' && scholar.era !== selectedEra) continue;
      if (selectedRegion !== 'All' && scholar.region !== selectedRegion) continue;

      for (const work of scholar.works) {
        if (selectedDiscipline !== 'All' && work.subject !== selectedDiscipline) {
          continue;
        }

        if (q) {
          const haystack = [
            work.title,
            work.arabicTitle,
            work.englishTitle,
            work.subject,
            work.topics.join(' '),
            work.synopsis,
            work.impact,
            scholar.name,
            scholar.fullName,
            scholar.cities.join(' '),
          ]
            .join(' ')
            .toLowerCase();
          if (!haystack.includes(q)) continue;
        }

        collected.push({ work, scholar });
      }
    }

    return collected.sort((a, b) => {
      if (sortBy === 'chronological-asc') return a.work.yearNumeric - b.work.yearNumeric;
      if (sortBy === 'chronological-desc') return b.work.yearNumeric - a.work.yearNumeric;
      return a.work.englishTitle.localeCompare(b.work.englishTitle);
    });
  }, [searchQuery, selectedDiscipline, selectedEra, selectedRegion, sortBy]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedDiscipline('All');
    setSelectedEra('All');
    setSelectedRegion('All');
    setSortBy('chronological-asc');
  };

  const isScholarSaved = (scholarId: string) =>
    readingList.some((entry) => entry.kind === 'scholar' && entry.id === scholarId);

  const isWorkSaved = (workId: string) =>
    readingList.some((entry) => entry.kind === 'work' && entry.id === workId);

  const handleToggleSaveScholar = (scholar: Scholar) => {
    setReadingList((prev) => {
      const exists = prev.some((e) => e.kind === 'scholar' && e.id === scholar.id);
      if (exists) {
        return prev.filter((e) => !(e.kind === 'scholar' && e.id === scholar.id));
      }
      return [
        {
          kind: 'scholar',
          id: scholar.id,
          scholarId: scholar.id,
          title: scholar.name,
          subtitle: `${scholar.primaryDiscipline} · ${scholar.cities.join(', ')}`,
          yearLabel: scholar.lifespanLabel,
          savedAt: new Date().toISOString(),
        },
        ...prev,
      ];
    });
  };

  const handleToggleSaveWork = (work: ScholarWork, scholar: Scholar) => {
    setReadingList((prev) => {
      const exists = prev.some((e) => e.kind === 'work' && e.id === work.id);
      if (exists) {
        return prev.filter((e) => !(e.kind === 'work' && e.id === work.id));
      }
      return [
        {
          kind: 'work',
          id: work.id,
          scholarId: scholar.id,
          title: work.englishTitle,
          subtitle: `${scholar.name} · ${work.subject}`,
          yearLabel: work.yearComposed,
          savedAt: new Date().toISOString(),
        },
        ...prev,
      ];
    });
  };

  const handleRemoveEntry = (kind: 'scholar' | 'work', id: string) => {
    setReadingList((prev) => prev.filter((e) => !(e.kind === kind && e.id === id)));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-stone-900">
      <Header
        savedCount={readingList.length}
        onOpenReadingList={() => setIsReadingListOpen(true)}
      />

      <main className="flex-1">
        <HeroExhibition
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onQuickSubject={(topic) => {
            setSearchQuery(topic);
            setSelectedDiscipline('All');
          }}
          scholarCount={SCHOLARS.length}
          workCount={totalWorksCount}
          disciplineCount={DISCIPLINES.length}
        />

        <SubjectDirectory
          searchMode={searchMode}
          onSearchModeChange={setSearchMode}
          selectedDiscipline={selectedDiscipline}
          onDisciplineChange={setSelectedDiscipline}
          selectedEra={selectedEra}
          onEraChange={setSelectedEra}
          selectedRegion={selectedRegion}
          onRegionChange={setSelectedRegion}
          sortBy={sortBy}
          onSortChange={setSortBy}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onResetFilters={handleResetFilters}
          totalScholarsCount={SCHOLARS.length}
          totalWorksCount={totalWorksCount}
          filteredCount={
            searchMode === 'scholars' ? filteredScholars.length : filteredWorks.length
          }
        />

        {/* Primary Catalog Results Grid or Works List */}
        <section id="catalog" className="bg-[#FBF9F5]">
          <div className="max-w-[1200px] mx-auto px-6 py-12 lg:py-16">
            {searchMode === 'scholars' ? (
              <ScholarGrid
                scholars={filteredScholars}
                onSelectScholar={setActiveScholar}
                isScholarSaved={isScholarSaved}
                onToggleSaveScholar={handleToggleSaveScholar}
                onResetFilters={handleResetFilters}
              />
            ) : (
              <WorksCatalogList
                items={filteredWorks}
                onSelectScholar={setActiveScholar}
                isWorkSaved={isWorkSaved}
                onToggleSaveWork={handleToggleSaveWork}
                onResetFilters={handleResetFilters}
              />
            )}
          </div>
        </section>

        <TimelineSection scholars={SCHOLARS} onSelectScholar={setActiveScholar} />

        <CuratedPlatesSection
          scholars={SCHOLARS}
          onSelectScholar={setActiveScholar}
          onFilterDiscipline={(discipline) => {
            setSelectedDiscipline(discipline);
            setSearchMode('scholars');
          }}
        />
      </main>

      <Footer />

      <ScholarMonographModal
        scholar={activeScholar}
        allScholars={SCHOLARS}
        onClose={() => setActiveScholar(null)}
        onSelectScholar={setActiveScholar}
        isScholarSaved={isScholarSaved}
        onToggleSaveScholar={handleToggleSaveScholar}
        isWorkSaved={isWorkSaved}
        onToggleSaveWork={handleToggleSaveWork}
      />

      <ReadingListDrawer
        isOpen={isReadingListOpen}
        onClose={() => setIsReadingListOpen(false)}
        entries={readingList}
        allScholars={SCHOLARS}
        onSelectScholar={setActiveScholar}
        onRemoveEntry={handleRemoveEntry}
        onClearAll={() => setReadingList([])}
      />
    </div>
  );
}
