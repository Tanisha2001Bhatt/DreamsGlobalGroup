'use client';

import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import DGLogo from './DGLogo';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Group', href: '#group-structure' },
  { label: 'About', href: '#about' },  
  { label: 'Services', href: '#services' },
  { label: 'Industries', href: '#industries' },
  { label: 'Global Reach', href: '#global-presence' },
  { label: 'Leadership', href: '#leadership' },
  { label: 'Contact', href: '#contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState('#home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);

      const sections = navLinks.map((l) => l.href.replace('#', ''));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(`#${sections[i]}`);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMobileOpen(false);
    setActive(href);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white border-b border-gray-200/80 ${
        scrolled
          ? 'shadow-md py-2.5'
          : 'shadow-sm py-3.5'
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">

          {/* Logo with Tagline */}
          <a href="#home" className="flex-shrink-0 flex items-center gap-2.5 group" onClick={() => handleNav('#home')}>
            <DGLogo size="sm" />
            <div className="hidden sm:flex flex-col">
              <span className="font-montserrat font-extrabold text-sm sm:text-base text-[#0F172A] leading-tight group-hover:text-[#243B93] transition-colors">
                Dreams Global Group
              </span>
              <span className="font-inter italic text-[11px] font-bold text-[#E53935] tracking-wide leading-tight">
                Follow your Dreams
              </span>
            </div>
          </a>

          {/* Desktop Nav — Bold High Contrast Text */}
          <nav className="hidden lg:flex items-center gap-1 flex-1 justify-center">
            {navLinks.map((link) => {
              const isActive = active === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => handleNav(link.href)}
                  className={`relative px-3.5 py-2 text-[13px] font-montserrat font-bold rounded-lg transition-all duration-200 whitespace-nowrap ${
                    isActive
                      ? 'text-[#243B93] bg-[#243B93]/10 font-extrabold'
                      : 'text-[#0F172A] hover:text-[#243B93] hover:bg-[#243B93]/5'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#243B93] rounded-full" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <a
              href="#contact"
              onClick={() => handleNav('#contact')}
              className="hidden sm:inline-flex items-center px-5 py-2.5 bg-[#243B93] text-white text-[13px] font-montserrat font-extrabold rounded-xl hover:bg-[#1a2d7a] transition-all duration-200 shadow-sm hover:shadow-md hover:-translate-y-0.5"
            >
              Discuss Your Requirements
            </a>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl border border-gray-300 text-[#0F172A] hover:text-[#243B93] hover:border-[#243B93] hover:bg-[#243B93]/5 transition-all duration-200"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          mobileOpen ? 'max-h-[520px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-white border-t border-gray-200 shadow-xl">
          <div className="max-w-[1360px] mx-auto px-4 py-3 space-y-1">
            {navLinks.map((link) => {
              const isActive = active === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => handleNav(link.href)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-montserrat font-bold transition-all duration-150 ${
                    isActive
                      ? 'text-[#243B93] bg-[#243B93]/10 font-extrabold'
                      : 'text-[#0F172A] hover:text-[#243B93] hover:bg-gray-50'
                  }`}
                >
                  {isActive && <span className="w-2 h-2 rounded-full bg-[#243B93] flex-shrink-0" />}
                  {link.label}
                </a>
              );
            })}
            <div className="pt-2 pb-1">
              <a
                href="#contact"
                onClick={() => handleNav('#contact')}
                className="flex items-center justify-center w-full px-4 py-3 bg-[#243B93] text-white text-sm font-montserrat font-extrabold rounded-xl hover:bg-[#1a2d7a] transition-all duration-200"
              >
                Discuss Your Requirements
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
