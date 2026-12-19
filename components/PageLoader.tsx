'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import DGLogo from './DGLogo';

export default function PageLoader({
  title = 'Dreams Global Group',
}: {
  title?: string;
}) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000); // Smooth 1-second preloader

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] bg-[#0B1536] flex flex-col items-center justify-center text-white overflow-hidden"
        >
          {/* Ambient Background Glow */}
          <div className="absolute w-[400px] h-[400px] bg-[#243B93]/40 rounded-full blur-[100px] pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center text-center px-4">
            
            {/* Logo with pulsing ring */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="relative mb-6"
            >
              <div className="absolute -inset-3 rounded-2xl bg-gradient-to-r from-[#243B93] via-[#0EA5E9] to-[#E53935] opacity-40 blur-md animate-pulse" />
              <div className="relative bg-white p-3.5 rounded-2xl shadow-2xl">
                <DGLogo size="md" />
              </div>
            </motion.div>

            {/* Brand Title */}
            <motion.h2
              initial={{ y: 15, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="font-montserrat font-extrabold text-xl sm:text-2xl text-white tracking-tight mb-1"
            >
              {title}
            </motion.h2>

            {/* Tagline */}
            <motion.div
              initial={{ y: 15, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="font-inter italic text-xs font-bold text-[#38BDF8] tracking-widest uppercase mb-8"
            >
              Follow Your Dreams
            </motion.div>

            {/* Loading Bar */}
            <motion.div
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: '180px' }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="h-1 bg-white/10 rounded-full overflow-hidden relative"
            >
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                className="w-full h-full bg-gradient-to-r from-[#243B93] via-[#38BDF8] to-[#E53935] rounded-full"
              />
            </motion.div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
