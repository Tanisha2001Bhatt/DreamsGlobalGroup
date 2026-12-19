'use client';

import { usePathname } from 'next/navigation';
import DGLogo from '@/components/DGLogo';

export default function Loading() {
  const pathname = usePathname();

  const title = pathname?.startsWith('/hr-consultancy')
    ? 'Dreams Global HR Consultancy'
    : pathname?.startsWith('/recruitment-agency')
    ? 'Dreams Global Recruitment Agency'
    : 'Dreams Global Group';

  return (
    <div className="fixed inset-0 z-[100] bg-[#0B1536] flex flex-col items-center justify-center text-white overflow-hidden font-inter">
      <div className="absolute w-[400px] h-[400px] bg-[#243B93]/40 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center text-center px-4">
        <div className="relative mb-6">
          <div className="absolute -inset-3 rounded-2xl bg-gradient-to-r from-[#243B93] via-[#0EA5E9] to-[#E53935] opacity-40 blur-md animate-pulse" />
          <div className="relative bg-white p-3.5 rounded-2xl shadow-2xl">
            <DGLogo size="md" />
          </div>
        </div>

        <h2 className="font-montserrat font-extrabold text-xl sm:text-2xl text-white tracking-tight mb-1">
          {title}
        </h2>

        <div className="font-inter italic text-xs font-bold text-[#38BDF8] tracking-widest uppercase mb-8">
          Follow Your Dreams
        </div>

        <div className="w-[180px] h-1 bg-white/10 rounded-full overflow-hidden relative">
          <div className="w-full h-full bg-gradient-to-r from-[#243B93] via-[#38BDF8] to-[#E53935] rounded-full animate-pulse" />
        </div>
      </div>
    </div>
  );
}
