import { Bookmark } from 'lucide-react';

interface HeaderProps {
  savedCount: number;
  onOpenReadingList: () => void;
}

export default function Header({ savedCount, onOpenReadingList }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-[#FBF9F5]/95 backdrop-blur-sm border-b border-stone-200/90">
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-serif text-2xl font-semibold tracking-tight text-stone-900 whitespace-nowrap shrink-0 hover:text-[#1B365D] transition-colors"
        >
          Bayt al-Hikma
        </a>

        {/* Zone 2: 4 clean single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600"
        >
          <a
            href="#catalog"
            className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-stone-900 hover:text-stone-900 transition-colors"
          >
            Catalog
          </a>
          <a
            href="#subjects"
            className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-stone-900 hover:text-stone-900 transition-colors"
          >
            Subjects
          </a>
          <a
            href="#timeline"
            className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-stone-900 hover:text-stone-900 transition-colors"
          >
            Timeline
          </a>
          <a
            href="#plates"
            className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-stone-900 hover:text-stone-900 transition-colors"
          >
            Curated Plates
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenReadingList}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#1B365D] text-[#FBF9F5] rounded-md hover:bg-[#152A4A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B365D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBF9F5]"
          >
            <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reading List{savedCount > 0 ? ` (${savedCount})` : ''}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
