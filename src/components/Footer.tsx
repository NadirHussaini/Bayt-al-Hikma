export default function Footer() {
  return (
    <footer className="bg-[#F3EFE7] border-t border-stone-200">
      <div className="max-w-[1200px] mx-auto px-6 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <p className="font-serif text-xl font-semibold text-stone-900">
            Bayt al-Hikma
          </p>
          <p className="mt-1 text-xs text-stone-600">
            Curated archival catalog of classical Muslim scholars, works, and timelines (780–1406 CE).
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-xs text-stone-600">
          <a href="#catalog" className="hover:text-stone-900 transition-colors">
            Scholars Catalog
          </a>
          <a href="#subjects" className="hover:text-stone-900 transition-colors">
            Subject Index
          </a>
          <a href="#timeline" className="hover:text-stone-900 transition-colors">
            Chronological Timeline
          </a>
          <a href="#plates" className="hover:text-stone-900 transition-colors">
            Exhibition Plates
          </a>
        </nav>
      </div>
    </footer>
  );
}
