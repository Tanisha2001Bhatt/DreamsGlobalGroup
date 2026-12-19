'use client';

import { useState, useMemo, useEffect } from 'react';
import { ArrowRight, Search, X, ChevronRight } from 'lucide-react';
import {
  INDUSTRIES_25_FULL,
  WORKFORCE_SOLUTIONS_NOTE,
  type IndustrySector,
} from '@/lib/shared-content';
import { getIndustryVectorIcon } from '@/lib/industry-icons';
import IndustryModal from '@/components/IndustryModal';

export default function Industries() {
  const [selectedSector, setSelectedSector] = useState<IndustrySector | null>(null);
  const [query, setQuery] = useState('');
  const [showAllMobile, setShowAllMobile] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return INDUSTRIES_25_FULL;
    return INDUSTRIES_25_FULL.filter(
      (ind) =>
        ind.title.toLowerCase().includes(q) ||
        ind.cardSummary.toLowerCase().includes(q) ||
        ind.expandedIntro.toLowerCase().includes(q) ||
        ind.roleGroups.some(
          (g) =>
            g.category.toLowerCase().includes(q) ||
            g.roles.toLowerCase().includes(q)
        )
    );
  }, [query]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedSector(null);
    };
    const onSelectSector = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      const found = INDUSTRIES_25_FULL.find((s) => s.id === detail);
      if (found) setSelectedSector(found);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('dgg:open-industry', onSelectSector);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('dgg:open-industry', onSelectSector);
    };
  }, []);

  return (
    <section id="industries" className="py-12 sm:py-16 bg-white border-b border-slate-200">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        {/* Header + Search */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="text-xs font-montserrat font-bold tracking-[0.18em] uppercase text-[#243B93] mb-3">
              25 Industry Sectors
            </div>
            <h2 className="font-montserrat font-extrabold text-[#0F172A] text-3xl sm:text-4xl tracking-tight mb-3">
              Industries We Serve
            </h2>
            <p className="text-[#475569] text-base font-inter leading-relaxed text-left">
              Explore our 25 industry sectors and examples of roles we recruit for through <strong>Overseas &amp; Local Recruitment</strong> for <strong>Blue-Collar &amp; White-Collar Roles</strong>, covering professional, skilled, semi-skilled and unskilled personnel.
            </p>
          </div>

          <div className="w-full lg:w-80 flex-shrink-0">
            <label htmlFor="industry-search" className="sr-only">
              Search industries or roles
            </label>
            <div className="relative">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                id="industry-search"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sector or role (e.g. nurse, welder)..."
                className="w-full pl-10 pr-9 py-2.5 bg-[#F8FAFC] border border-slate-200 rounded-lg text-sm font-inter text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:border-[#243B93] focus:bg-white transition-colors"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear industry search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-[#0F172A]"
                >
                  <X size={15} />
                </button>
              )}
            </div>
            <div className="text-[11px] font-inter text-slate-500 mt-1.5">
              Showing {filtered.length} of {INDUSTRIES_25_FULL.length} sectors
            </div>
          </div>
        </div>

        {/* 25 Industry Cards Grid */}
        {filtered.length === 0 ? (
          <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-8 text-center mb-10">
            <p className="text-sm text-[#475569] font-inter mb-3">
              No sectors matched &ldquo;{query}&rdquo;. Contact us directly for customised workforce requirements.
            </p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-xs font-montserrat font-bold text-[#243B93] hover:underline"
            >
              Show all 25 sectors
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6 sm:mb-8">
            {filtered.map((ind, idx) => {
              const SectorIcon = getIndustryVectorIcon(ind.title);
              const hiddenOnMobile = !showAllMobile && !query.trim() && idx >= 6;
              return (
                <button
                  key={ind.id}
                  id={`industry-${ind.id}`}
                  type="button"
                  onClick={() => setSelectedSector(ind)}
                  className={`${
                    hiddenOnMobile ? 'hidden sm:flex' : 'flex'
                  } bg-[#F8FAFC] rounded-xl border border-slate-200 hover:border-[#243B93] hover:bg-white hover:shadow-md transition-all p-5 text-left flex-col justify-between group`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-2.5">
                      <div className="flex items-center gap-2.5">
                        <span className="w-8 h-8 rounded-lg bg-[#243B93]/10 text-[#243B93] group-hover:bg-[#243B93] group-hover:text-white flex items-center justify-center flex-shrink-0 transition-colors">
                          <SectorIcon className="w-4 h-4" />
                        </span>
                        <h3 className="font-montserrat font-bold text-[#0F172A] text-sm sm:text-base leading-snug group-hover:text-[#243B93] transition-colors">
                          {ind.title}
                        </h3>
                      </div>
                      <ChevronRight size={16} className="text-slate-400 group-hover:text-[#243B93] flex-shrink-0" />
                    </div>
                    <p className="text-xs sm:text-sm text-[#475569] font-inter leading-relaxed">
                      {ind.cardSummary}
                    </p>
                  </div>
                  <div className="mt-3 text-[11px] font-montserrat font-bold text-[#243B93]">
                    View Role Categories
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {!query.trim() && filtered.length > 6 && (
          <div className="sm:hidden mb-8 text-center">
            <button
              type="button"
              onClick={() => setShowAllMobile((prev) => !prev)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#243B93] text-white text-xs font-montserrat font-bold shadow-sm"
            >
              {showAllMobile
                ? 'Show Fewer Sectors'
                : `Explore All 25 Industries (${filtered.length - 6} more)`}
            </button>
          </div>
        )}

        {/* Workforce Solutions Note */}
        <div className="bg-slate-100 border-l-4 border-[#243B93] rounded-r-lg px-5 py-3.5 text-xs sm:text-sm text-[#334155] font-inter italic mb-10">
          {WORKFORCE_SOLUTIONS_NOTE}
        </div>

        <div className="text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#243B93] text-white font-montserrat font-bold text-sm rounded-lg hover:bg-[#1a2d7a] transition-colors shadow-xs"
          >
            Discuss Your Requirements
            <ArrowRight size={16} />
          </a>
        </div>
      </div>

      {/* Expanded Industry Role Categories Modal */}
      <IndustryModal
        sector={selectedSector}
        onClose={() => setSelectedSector(null)}
      />
    </section>
  );
}
