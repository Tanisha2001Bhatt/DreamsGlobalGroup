'use client';

import { MessageCircle } from 'lucide-react';
import { BRAND } from '@/lib/shared-content';

export default function FloatingWhatsApp() {
  return (
    <a
      href={BRAND.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp (${BRAND.recruitmentPhone})`}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-4 py-3 bg-[#16A34A] hover:bg-[#15803D] text-white font-montserrat font-bold text-xs sm:text-sm rounded-full shadow-lg hover:shadow-xl transition-all duration-200"
    >
      <MessageCircle size={19} aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
