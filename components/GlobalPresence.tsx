'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Building2, Globe2 } from 'lucide-react';

const primaryCountries = [
  {
    name: 'India',
    iso: 'in',
    region: 'South Asia',
    desc: 'A broad talent market for construction, facilities management, hospitality, catering, manufacturing, healthcare, engineering, ICT, administration and management roles.',
  },
  {
    name: 'Nepal',
    iso: 'np',
    region: 'South Asia',
    desc: 'An established source for facilities management, security, hospitality, catering, construction, manufacturing, driving and support categories.',
  },
  {
    name: 'Pakistan',
    iso: 'pk',
    region: 'South Asia',
    desc: 'Experienced talent across construction, MEP, welding, heavy equipment, transport, manufacturing, hospitality, administration and professional engineering.',
  },
  {
    name: 'Bangladesh',
    iso: 'bd',
    region: 'South Asia',
    desc: 'Workforce availability across construction, facilities management, manufacturing, garments and textiles, hospitality, catering, logistics and general support roles.',
  },
  {
    name: 'Ghana',
    iso: 'gh',
    region: 'West Africa',
    desc: 'English-speaking candidates for facilities management, hospitality, customer service, security, caregiving, administration and selected operational roles.',
  },
  {
    name: 'Uganda',
    iso: 'ug',
    region: 'East Africa',
    desc: 'Candidates for security, hospitality, facilities management, caregiving, customer-facing support and other operational categories.',
  },
];

const extendedNetwork = [
  { name: 'Kenya', iso: 'ke', region: 'East Africa' },
  { name: 'Tanzania', iso: 'tz', region: 'East Africa' },
  { name: 'Burundi', iso: 'bi', region: 'Central Africa' },
];

/* Geographically Precise SVG Map Markers (viewBox: 1000 x 500) */
const mapMarkers = [
  // Headquarters
  { name: 'UAE (HQ)', x: 651, y: 183, isHQ: true, type: 'hq', labelPos: 'top' },
  
  // 6 Primary Sourcing Countries (Geographic Lat/Long Projected)
  { name: 'India', x: 719, y: 193, type: 'primary', labelPos: 'right' },
  { name: 'Nepal', x: 733, y: 171, type: 'primary', labelPos: 'top' },
  { name: 'Pakistan', x: 692, y: 165, type: 'primary', labelPos: 'left' },
  { name: 'Bangladesh', x: 751, y: 184, type: 'primary', labelPos: 'right' },
  { name: 'Ghana', x: 497, y: 228, type: 'primary', labelPos: 'left' },
  { name: 'Uganda', x: 590, y: 246, type: 'primary', labelPos: 'left' },

  // 3 Extended Network Countries
  { name: 'Kenya', x: 602, y: 254, type: 'extended', labelPos: 'right' },
  { name: 'Tanzania', x: 596, y: 268, type: 'extended', labelPos: 'bottom' },
  { name: 'Burundi', x: 583, y: 259, type: 'extended', labelPos: 'left' },
];

export default function GlobalPresence() {
  const sectionRef = useRef(null);
  const mapRef = useRef(null);
  
  // Triggers strictly when the MAP container enters viewport, resets as soon as user scrolls past
  const mapInView = useInView(mapRef, { once: false, amount: 0.2 });
  const sectionInView = useInView(sectionRef, { once: false, amount: 0.1 });

  return (
    <section id="global-presence" className="py-16 sm:py-24 bg-[#0F172A] overflow-hidden text-white" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 bg-white/10 text-white/90 text-xs font-montserrat font-bold tracking-widest uppercase rounded-full mb-4 border border-white/20">
            GLOBAL REACH
          </span>
          <h2 className="font-montserrat font-extrabold text-white text-3xl sm:text-4xl lg:text-5xl mb-4">
            Our Global Recruitment Network
          </h2>
          <p className="text-white/70 text-base lg:text-lg max-w-3xl mx-auto font-inter leading-relaxed">
            Headquartered in the United Arab Emirates, Dreams Global supports employers through established sourcing networks across South Asia and Africa. We select source markets according to the role, required skill level, salary, language, candidate availability, documentation process and mobilisation schedule.
          </p>
        </div>

        {/* UAE Presence Hero Card */}
        <div className="bg-gradient-to-r from-[#243B93] via-[#1a2d7a] to-[#0B1536] rounded-3xl p-6 sm:p-8 mb-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-2xl border border-white/10">
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 bg-white/15 rounded-2xl flex items-center justify-center flex-shrink-0 border border-white/20 shadow-inner">
              <Building2 size={30} className="text-white" />
            </div>
            <div>
              <div className="text-[#38BDF8] text-xs font-montserrat font-bold tracking-widest uppercase mb-1">
                UAE PRESENCE
              </div>
              <h3 className="text-white font-montserrat font-extrabold text-2xl sm:text-3xl">
                United Arab Emirates
              </h3>
              <p className="text-white/80 text-sm font-inter mt-1 max-w-2xl font-normal">
                Group operations in Sharjah, Abu Dhabi and Dubai, providing UAE-based coordination for recruitment and HR consultancy requirements.
              </p>
            </div>
          </div>
          <div className="flex-shrink-0 bg-white/10 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/15 text-center">
            <span className="text-xs font-montserrat font-semibold text-white/80">Headquarters</span>
            <div className="text-sm font-montserrat font-bold text-[#38BDF8]">Sharjah · Abu Dhabi · Dubai</div>
          </div>
        </div>

        {/* High-Contrast Interactive World Map with Dedicated Map Scroll Ref */}
        <div ref={mapRef} className="relative w-full h-[400px] sm:h-[480px] bg-[#0B1536] rounded-3xl overflow-hidden mb-16 border border-white/15 shadow-2xl">
          <svg
            viewBox="0 0 1000 500"
            className="w-full h-full object-cover"
            preserveAspectRatio="xMidYMid slice"
          >
            {/* High-Contrast Continent Paths */}
            
            {/* Africa Continent */}
            <path
              d="M 470 170 C 500 170, 560 185, 600 200 C 625 215, 635 240, 620 270 C 610 295, 605 320, 595 350 C 585 375, 570 395, 550 410 C 535 420, 520 410, 510 390 C 500 360, 490 320, 480 290 C 475 270, 440 250, 445 230 C 450 200, 455 180, 470 170 Z"
              fill="#1E3A8A"
              stroke="#3B82F6"
              strokeWidth="1.5"
              opacity="0.8"
            />
            
            {/* Arabian Peninsula & Middle East */}
            <path
              d="M 610 185 C 625 170, 645 160, 675 165 C 690 175, 680 200, 665 215 C 650 225, 630 220, 615 200 Z"
              fill="#1E3A8A"
              stroke="#38BDF8"
              strokeWidth="1.8"
              opacity="0.9"
            />

            {/* Europe */}
            <path
              d="M 440 80 C 490 75, 540 85, 570 100 C 565 125, 540 145, 510 155 C 470 160, 445 140, 440 80 Z"
              fill="#1E293B"
              stroke="#334155"
              strokeWidth="1.2"
              opacity="0.5"
            />

            {/* South Asia & India Subcontinent */}
            <path
              d="M 675 145 C 710 140, 755 145, 785 155 C 790 175, 770 200, 750 235 C 730 255, 715 240, 700 210 C 690 190, 675 165, 675 145 Z"
              fill="#1E3A8A"
              stroke="#3B82F6"
              strokeWidth="1.5"
              opacity="0.8"
            />

            {/* Rest of Asia & East Asia */}
            <path
              d="M 760 80 C 850 70, 930 90, 960 120 C 950 160, 900 200, 840 210 C 790 200, 765 160, 760 80 Z"
              fill="#1E293B"
              stroke="#334155"
              strokeWidth="1.2"
              opacity="0.5"
            />

            {/* Animated Sourcing Arcs from Each Market to UAE HQ (x:651, y:183) */}
            {mapMarkers.filter(m => !m.isHQ).map((marker, i) => {
              const uae = mapMarkers[0];
              const x1 = uae.x;
              const y1 = uae.y;
              const x2 = marker.x;
              const y2 = marker.y;

              const mx = (x1 + x2) / 2;
              const my = Math.min(y1, y2) - 35;
              const strokeColor = marker.type === 'primary' ? '#38BDF8' : '#F59E0B';

              return (
                <motion.path
                  key={marker.name}
                  d={`M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`}
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth={marker.type === 'primary' ? '2.2' : '1.5'}
                  strokeDasharray={marker.type === 'primary' ? '6 4' : '3 3'}
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={mapInView ? { pathLength: 1, opacity: marker.type === 'primary' ? 0.9 : 0.65 } : { pathLength: 0, opacity: 0 }}
                  transition={{
                    duration: 2.2, // Smooth 2.2s arc animation speed
                    delay: 0.2 + i * 0.12,
                    ease: 'easeInOut',
                  }}
                />
              );
            })}

            {/* Geographically Precise Country Markers */}
            {mapMarkers.filter(m => !m.isHQ).map((marker, i) => {
              const color = marker.type === 'primary' ? '#E53935' : '#F59E0B';
              return (
                <g key={marker.name}>
                  {/* Inner Solid Marker Circle */}
                  <motion.circle
                    cx={marker.x}
                    cy={marker.y}
                    r="6"
                    fill={color}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={mapInView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
                  />

                  {/* Continuous Smooth Pulse Ring */}
                  <motion.circle
                    cx={marker.x}
                    cy={marker.y}
                    r="12"
                    fill={color}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={mapInView ? { scale: [1, 1.4, 1], opacity: [0.35, 0.7, 0.35] } : { scale: 0, opacity: 0 }}
                    transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.2, ease: 'easeInOut' }}
                  />

                  {/* Precise Country Name Label */}
                  <motion.text
                    x={marker.labelPos === 'right' ? marker.x + 10 : marker.labelPos === 'left' ? marker.x - 10 : marker.x}
                    y={marker.labelPos === 'top' ? marker.y - 9 : marker.labelPos === 'bottom' ? marker.y + 16 : marker.y + 4}
                    fill="white"
                    fontSize="11"
                    fontFamily="sans-serif"
                    fontWeight="700"
                    textAnchor={marker.labelPos === 'left' ? 'end' : marker.labelPos === 'right' ? 'start' : 'middle'}
                    initial={{ opacity: 0 }}
                    animate={mapInView ? { opacity: 1 } : { opacity: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 + i * 0.08 }}
                  >
                    {marker.name}
                  </motion.text>
                </g>
              );
            })}

            {/* UAE HQ Anchor Marker */}
            <g>
              <circle
                cx={mapMarkers[0].x}
                cy={mapMarkers[0].y}
                r="18"
                fill="#243B93"
                opacity="0.5"
              />
              <circle
                cx={mapMarkers[0].x}
                cy={mapMarkers[0].y}
                r="10"
                fill="#0EA5E9"
              />
              <circle
                cx={mapMarkers[0].x}
                cy={mapMarkers[0].y}
                r="4"
                fill="white"
              />
              <text
                x={mapMarkers[0].x}
                y={mapMarkers[0].y - 14}
                fill="#38BDF8"
                fontSize="13"
                fontFamily="sans-serif"
                fontWeight="bold"
                textAnchor="middle"
              >
                UAE HQ
              </text>
            </g>
          </svg>

          {/* Map Legend */}
          <div className="absolute bottom-4 left-4 flex flex-wrap items-center gap-4 bg-[#0B1536]/90 backdrop-blur-md rounded-2xl px-5 py-2.5 border border-white/15 shadow-lg">
            <div className="flex items-center gap-2">
              <div className="w-3.5 h-3.5 rounded-full bg-[#0EA5E9] shadow-sm" />
              <span className="text-white text-xs font-inter font-bold">UAE Headquarters</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3.5 h-3.5 rounded-full bg-[#E53935] shadow-sm" />
              <span className="text-white text-xs font-inter font-bold">6 Primary Sourcing Countries</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3.5 h-3.5 rounded-full bg-[#F59E0B] shadow-sm" />
              <span className="text-white text-xs font-inter font-bold">Extended Network</span>
            </div>
          </div>
        </div>

        {/* Primary Sourcing Countries Grid */}
        <div className="mb-16">
          <h3 className="font-montserrat font-bold text-[#38BDF8] text-xs uppercase tracking-widest mb-6">
            PRIMARY SOURCING COUNTRIES
          </h3>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {primaryCountries.map((country, i) => (
              <div
                key={country.name}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <img
                      src={`https://flagcdn.com/32x24/${country.iso}.png`}
                      srcSet={`https://flagcdn.com/64x48/${country.iso}.png 2x`}
                      alt={country.name}
                      className="w-8 h-6 object-cover rounded-sm flex-shrink-0 shadow-sm"
                    />
                    <div>
                      <h4 className="font-montserrat font-bold text-white text-lg">{country.name}</h4>
                      <span className="text-xs text-white/50 font-inter">{country.region}</span>
                    </div>
                  </div>
                  <p className="text-white/75 text-xs sm:text-sm font-inter leading-relaxed font-normal">
                    {country.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Extended Sourcing Network */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
          <div className="flex items-center gap-3 mb-4">
            <Globe2 size={22} className="text-[#F59E0B]" />
            <h3 className="font-montserrat font-bold text-white text-xl">
              Extended Sourcing Network
            </h3>
          </div>
          <p className="text-white/70 text-sm font-inter leading-relaxed mb-6 font-normal">
            Where suitable for the requirement and applicable recruitment process, sourcing support may also be arranged through our wider network in Kenya, Tanzania and Burundi.
          </p>

          <div className="grid grid-cols-3 gap-4 max-w-xl">
            {extendedNetwork.map(c => (
              <div key={c.name} className="bg-white/5 rounded-xl p-3 border border-white/10 flex items-center gap-3">
                <img
                  src={`https://flagcdn.com/32x24/${c.iso}.png`}
                  srcSet={`https://flagcdn.com/64x48/${c.iso}.png 2x`}
                  alt={c.name}
                  className="w-7 h-5 object-cover rounded-sm"
                />
                <div>
                  <div className="text-white font-montserrat font-semibold text-xs">{c.name}</div>
                  <div className="text-white/40 text-[10px] font-inter">{c.region}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
