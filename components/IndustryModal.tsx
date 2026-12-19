'use client';

import { useEffect, useRef } from 'react';
import { ArrowRight, X } from 'lucide-react';
import type { IndustrySector } from '@/lib/industries-data';
import { getIndustryVectorIcon } from '@/lib/industry-icons';

interface IndustryModalProps {
  sector: IndustrySector | null;
  onClose: () => void;
}

export default function IndustryModal({ sector, onClose }: IndustryModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (sector && closeButtonRef.current) {
      closeButtonRef.current.focus();
    }
  }, [sector]);

  useEffect(() => {
    if (!sector) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [sector, onClose]);

  if (!sector) return null;

  const SectorIcon = getIndustryVectorIcon(sector.title);

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="industry-modal-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl max-w-4xl w-full max-h-[88vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden"
      >
        {/* Clean Light Executive Header */}
        <div className="bg-gradient-to-b from-[#F8FAFC] to-white px-5 sm:px-7 py-5 flex items-start justify-between gap-4 shrink-0 border-b border-slate-200">
          <div className="flex items-start gap-4 min-w-0">
            <div className="hidden sm:flex w-12 h-12 rounded-xl bg-[#243B93] text-white items-center justify-center shrink-0 shadow-sm">
              <SectorIcon className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-montserrat font-bold uppercase tracking-widest text-[#C62828] mb-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C62828]" />
                Role Categories &amp; Positions
              </div>
              <h3
                id="industry-modal-title"
                className="font-montserrat text-xl sm:text-2xl font-extrabold text-[#0B1536] tracking-tight leading-snug"
              >
                {sector.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 font-inter leading-relaxed mt-1 max-w-2xl">
                {sector.expandedIntro}
              </p>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close industry details"
            className="p-2 rounded-lg bg-slate-100 text-slate-500 hover:text-[#0B1536] hover:bg-slate-200 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#243B93] shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Clean 2-Column Editorial Role List */}
        <div className="flex-1 min-h-0 overflow-y-auto p-5 sm:p-7 bg-white">
          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-6">
            {sector.roleGroups.map((group) => {
              const CategoryIcon = getIndustryVectorIcon(group.category);
              return (
                <div
                  key={group.category}
                  className="flex items-start gap-3.5 pb-5 border-b border-slate-100"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#243B93]/8 border border-[#243B93]/15 text-[#243B93] flex items-center justify-center shrink-0 mt-0.5">
                    <CategoryIcon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="font-montserrat font-bold text-sm sm:text-[15px] text-[#0B1536] mb-1">
                      {group.category}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 font-inter leading-relaxed">
                      {group.roles}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Clean Action Footer */}
        <div className="px-5 sm:px-7 py-3.5 bg-[#F8FAFC] border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <span className="text-xs text-slate-600 font-inter">
            <strong className="text-[#0B1536]">Overseas &amp; Local Recruitment</strong> for{' '}
            <strong className="text-[#0B1536]">Blue-Collar &amp; White-Collar Roles</strong>
          </span>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-slate-300 bg-white text-xs font-montserrat font-bold text-slate-700 hover:bg-slate-100 transition-colors"
            >
              Close
            </button>
            <a
              href="#contact"
              onClick={onClose}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#C62828] text-white text-xs font-montserrat font-bold hover:bg-[#A61F1F] shadow-sm transition-colors"
            >
              Enquire About {sector.title}
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
