'use client';

import { motion, useInView } from 'framer-motion';
import { useMemo, useRef, useState } from 'react';
import { geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import countriesAtlas from 'world-atlas/countries-110m.json';
import {
  COMPLIANCE_REGULATORY_NOTE,
  GCC_COUNTRIES,
  INTERNATIONAL_ENQUIRY_REGIONS,
  NETWORK_MAP_CAPTION,
  SOURCING_MARKETS_OVERSEAS,
  SOURCING_NOTE,
  SOURCING_UAE_CARD,
} from '@/lib/shared-content';

const MAP_WIDTH = 960;
const MAP_HEIGHT = 440;

const UAE_ID = '784';
const SOURCING_IDS = new Set(['356', '524', '586', '050', '144', '800', '288']);
const GCC_IDS = new Set(['682', '512', '634', '048', '414']);

interface GeoPoint {
  id: string;
  name: string;
  coords: [number, number];
  kind: 'uae' | 'source' | 'gcc' | 'intl';
  dx?: number;
  dy?: number;
  anchor?: 'start' | 'middle' | 'end';
}

const geoPoints: GeoPoint[] = [
  { id: UAE_ID, name: 'UAE-Based Recruitment Coordination', coords: [54.37, 24.45], kind: 'uae', dx: -10, dy: -12, anchor: 'end' },
  // 7 Overseas Sourcing Markets
  { id: '356', name: 'India', coords: [78.96, 20.59], kind: 'source', dx: 0, dy: -10, anchor: 'middle' },
  { id: '524', name: 'Nepal', coords: [84.12, 28.39], kind: 'source', dx: 8, dy: -8, anchor: 'start' },
  { id: '586', name: 'Pakistan', coords: [69.34, 30.37], kind: 'source', dx: 0, dy: -10, anchor: 'middle' },
  { id: '050', name: 'Bangladesh', coords: [90.35, 23.68], kind: 'source', dx: 8, dy: 12, anchor: 'start' },
  { id: '144', name: 'Sri Lanka', coords: [80.77, 7.87], kind: 'source', dx: 10, dy: 4, anchor: 'start' },
  { id: '800', name: 'Uganda', coords: [32.29, 1.37], kind: 'source', dx: 10, dy: 4, anchor: 'start' },
  { id: '288', name: 'Ghana', coords: [-1.02, 7.94], kind: 'source', dx: -10, dy: 4, anchor: 'end' },
  // Primary GCC Destinations (Solid Arrows)
  { id: '682', name: 'GCC (Saudi Arabia)', coords: [45.07, 23.88], kind: 'gcc', dx: -10, dy: 14, anchor: 'end' },
  { id: '512', name: 'Oman', coords: [55.97, 21.47], kind: 'gcc', dx: 10, dy: 12, anchor: 'start' },
  // International Enquiry Regions (Dashed Arrows)
  { id: 'eu', name: 'Europe', coords: [15.5, 48.0], kind: 'intl', dx: 0, dy: -10, anchor: 'middle' },
  { id: 'ru', name: 'Russia', coords: [65.0, 56.0], kind: 'intl', dx: 0, dy: -10, anchor: 'middle' },
  { id: 'sea', name: 'Southeast Asia', coords: [103.8, 2.5], kind: 'intl', dx: 0, dy: 14, anchor: 'middle' },
  { id: 'ea', name: 'East Asia', coords: [128.0, 36.5], kind: 'intl', dx: 0, dy: -10, anchor: 'middle' },
  { id: 'oc', name: 'Oceania', coords: [134.0, -24.0], kind: 'intl', dx: 0, dy: -10, anchor: 'middle' },
];

export default function GlobalPresence() {
  const mapRef = useRef(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const mapInView = useInView(mapRef, { once: false, amount: 0.15 });

  const { countryPaths, projectedPoints } = useMemo(() => {
    const projection = geoNaturalEarth1()
      .center([62, 16])
      .scale(245)
      .translate([MAP_WIDTH / 2, MAP_HEIGHT / 2]);

    const pathGenerator = geoPath(projection);
    const topology = countriesAtlas as unknown as Topology<{
      countries: GeometryCollection;
    }>;
    const geojson = feature(topology, topology.objects.countries);

    const paths = geojson.features
      .filter((f) => String(f.id) !== '010')
      .map((f) => ({
        id: String(f.id),
        name: String((f.properties as { name?: string })?.name || ''),
        d: pathGenerator(f) || '',
      }));

    const points = geoPoints
      .map((m) => {
        const pt = projection(m.coords);
        if (!pt) return null;
        return { ...m, x: pt[0], y: pt[1] };
      })
      .filter((m): m is GeoPoint & { x: number; y: number } => m !== null);

    return { countryPaths: paths, projectedPoints: points };
  }, []);

  const uaePoint = projectedPoints.find((m) => m.kind === 'uae');
  const allSourcingCards = [...SOURCING_MARKETS_OVERSEAS, SOURCING_UAE_CARD];

  return (
    <section id="global-presence" className="py-12 sm:py-16 bg-[#0B1536] overflow-hidden text-white scroll-mt-28">
      <div className="w-full px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="text-xs font-montserrat font-bold tracking-[0.18em] uppercase text-[#38BDF8] mb-3">
            Global Reach
          </div>
          <h2 className="font-montserrat font-extrabold text-white text-3xl sm:text-4xl tracking-tight mb-4">
            Our Global Recruitment Network
          </h2>
          <p className="text-slate-300 text-base font-inter leading-relaxed text-left">
            Our seven overseas sourcing markets and UAE-based talent pool support <strong>Overseas &amp; Local Recruitment</strong> for employers in the UAE. We also coordinate overseas recruitment requirements across the GCC and welcome enquiries from other international markets, including Europe, Russia, Southeast Asia, East Asia and Oceania.
          </p>
        </div>

        {/* Real Natural Earth Network Map */}
        <div ref={mapRef} className="bg-[#070D1E] rounded-2xl overflow-hidden border border-white/15 shadow-xl">
          <div className="w-full h-[270px] sm:h-[430px]">
            <svg
              viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
              className="w-full h-full"
              preserveAspectRatio="xMidYMid meet"
              role="img"
              aria-label="Illustrative recruitment network map showing UAE-Based Recruitment Coordination, seven overseas sourcing markets, primary GCC markets, and international enquiry regions"
            >
              <defs>
                <marker id="arrow-solid" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#38BDF8" />
                </marker>
                <marker id="arrow-dashed" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#F87171" />
                </marker>
              </defs>

              {/* Real Country Geometries */}
              <g>
                {countryPaths.map((country) => {
                  const isUAE = country.id === UAE_ID;
                  const isSourcing = SOURCING_IDS.has(country.id);
                  const isGcc = GCC_IDS.has(country.id);
                  const isHovered = hoveredId === country.id;

                  let fill = '#162244';
                  let stroke = '#243666';
                  let strokeWidth = 0.6;

                  if (isUAE) {
                    fill = '#0EA5E9';
                    stroke = '#38BDF8';
                    strokeWidth = 1.2;
                  } else if (isSourcing) {
                    fill = isHovered ? '#334FB5' : '#243B93';
                    stroke = isHovered ? '#F87171' : '#38BDF8';
                    strokeWidth = 1;
                  } else if (isGcc) {
                    fill = '#1D356C';
                    stroke = '#38BDF8';
                    strokeWidth = 0.7;
                  }

                  return (
                    <path
                      key={`${country.id}-${country.name}`}
                      d={country.d}
                      fill={fill}
                      stroke={stroke}
                      strokeWidth={strokeWidth}
                      onMouseEnter={() => {
                        if (isSourcing || isUAE) setHoveredId(country.id);
                      }}
                      onMouseLeave={() => setHoveredId(null)}
                      className={isSourcing || isUAE ? 'transition-colors duration-150 cursor-pointer' : ''}
                    />
                  );
                })}
              </g>

              {/* Sourcing Arcs (7 Overseas Markets -> UAE) */}
              {uaePoint &&
                projectedPoints
                  .filter((m) => m.kind === 'source')
                  .map((marker, i) => {
                    const mx = (uaePoint.x + marker.x) / 2;
                    const my = Math.min(uaePoint.y, marker.y) - 28;
                    return (
                      <motion.path
                        key={`src-${marker.id}`}
                        d={`M ${marker.x} ${marker.y} Q ${mx} ${my} ${uaePoint.x} ${uaePoint.y}`}
                        fill="none"
                        stroke="#38BDF8"
                        strokeWidth="1.6"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={mapInView ? { pathLength: 1, opacity: 0.85 } : { pathLength: 0, opacity: 0 }}
                        transition={{ duration: 2.4, delay: 0.2 + i * 0.16, ease: 'easeInOut' }}
                      />
                    );
                  })}

              {/* Solid Arrows to GCC Primary Markets */}
              {uaePoint &&
                projectedPoints
                  .filter((m) => m.kind === 'gcc')
                  .map((marker, i) => (
                    <motion.line
                      key={`gcc-${marker.id}`}
                      x1={uaePoint.x}
                      y1={uaePoint.y}
                      x2={marker.x}
                      y2={marker.y}
                      stroke="#38BDF8"
                      strokeWidth="2"
                      markerEnd="url(#arrow-solid)"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={mapInView ? { pathLength: 1, opacity: 0.9 } : { pathLength: 0, opacity: 0 }}
                      transition={{ duration: 1.8, delay: 0.4 + i * 0.16, ease: 'easeInOut' }}
                    />
                  ))}

              {/* Dashed Arrows to International Enquiry Regions */}
              {uaePoint &&
                projectedPoints
                  .filter((m) => m.kind === 'intl')
                  .map((marker, i) => {
                    const mx = (uaePoint.x + marker.x) / 2;
                    const my = Math.min(uaePoint.y, marker.y) - 24;
                    return (
                      <motion.path
                        key={`intl-${marker.id}`}
                        d={`M ${uaePoint.x} ${uaePoint.y} Q ${mx} ${my} ${marker.x} ${marker.y}`}
                        fill="none"
                        stroke="#F87171"
                        strokeWidth="1.6"
                        strokeDasharray="5 4"
                        markerEnd="url(#arrow-dashed)"
                        initial={{ opacity: 0, strokeDashoffset: 18 }}
                        animate={
                          mapInView
                            ? { opacity: 0.9, strokeDashoffset: 0 }
                            : { opacity: 0, strokeDashoffset: 18 }
                        }
                        transition={{
                          opacity: { duration: 1.6, delay: 0.4 + i * 0.16 },
                          strokeDashoffset: {
                            repeat: Infinity,
                            duration: 2.8,
                            ease: 'linear',
                          },
                        }}
                      />
                    );
                  })}

              {/* Sourcing Country Markers */}
              {projectedPoints
                .filter((m) => m.kind === 'source')
                .map((marker) => (
                  <g key={marker.id}>
                    <circle cx={marker.x} cy={marker.y} r="4.5" fill="#E53935" stroke="#FFFFFF" strokeWidth="1.2" />
                    <text
                      x={marker.x + (marker.dx ?? 0)}
                      y={marker.y + (marker.dy ?? -9)}
                      fill="white"
                      stroke="#0B1536"
                      strokeWidth="3.5"
                      strokeLinejoin="round"
                      style={{ paintOrder: 'stroke' }}
                      fontSize="10.5"
                      fontFamily="sans-serif"
                      fontWeight="700"
                      textAnchor={marker.anchor ?? 'middle'}
                    >
                      {marker.name}
                    </text>
                  </g>
                ))}

              {/* International Enquiry Region Markers */}
              {projectedPoints
                .filter((m) => m.kind === 'intl')
                .map((marker) => (
                  <g key={marker.id}>
                    <circle cx={marker.x} cy={marker.y} r="3.5" fill="#F87171" />
                    <text
                      x={marker.x + (marker.dx ?? 0)}
                      y={marker.y + (marker.dy ?? -9)}
                      fill="#FCA5A5"
                      stroke="#0B1536"
                      strokeWidth="3.5"
                      strokeLinejoin="round"
                      style={{ paintOrder: 'stroke' }}
                      fontSize="10"
                      fontFamily="sans-serif"
                      fontWeight="700"
                      textAnchor={marker.anchor ?? 'middle'}
                    >
                      {marker.name}
                    </text>
                  </g>
                ))}

              {/* UAE Hub Anchor */}
              {uaePoint && (
                <g>
                  <circle cx={uaePoint.x} cy={uaePoint.y} r="13" fill="#0EA5E9" opacity="0.3" />
                  <circle cx={uaePoint.x} cy={uaePoint.y} r="6.5" fill="#0EA5E9" stroke="#FFFFFF" strokeWidth="1.5" />
                  <text
                    x={uaePoint.x + (uaePoint.dx ?? -10)}
                    y={uaePoint.y + (uaePoint.dy ?? -12)}
                    fill="#38BDF8"
                    stroke="#0B1536"
                    strokeWidth="3.5"
                    strokeLinejoin="round"
                    style={{ paintOrder: 'stroke' }}
                    fontSize="10.5"
                    fontFamily="sans-serif"
                    fontWeight="800"
                    textAnchor={uaePoint.anchor ?? 'end'}
                  >
                    UAE-Based Recruitment Coordination
                  </text>
                </g>
              )}
            </svg>
          </div>

          {/* Legend */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 bg-[#0B1536] px-5 py-3.5 border-t border-white/10 text-xs font-inter">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#0EA5E9] inline-block" />
              <span className="font-semibold text-white">UAE-Based Recruitment Coordination</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#E53935] inline-block" />
              <span className="font-semibold text-white">7 Overseas Sourcing Markets</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-5 h-0.5 bg-[#38BDF8] inline-block" />
              <span className="text-slate-300">Primary Markets (UAE &amp; GCC)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-5 h-0.5 border-t-2 border-dashed border-[#F87171] inline-block" />
              <span className="text-slate-300">International Enquiries Welcome</span>
            </div>
          </div>

          <div className="bg-[#091230] text-slate-300 border-t border-white/10 px-4 sm:px-5 py-3 text-[11px] sm:text-xs font-inter italic leading-relaxed">
            {NETWORK_MAP_CAPTION}
          </div>
        </div>

        {/* Section 8: 7 Overseas Sourcing Markets FIRST + United Arab Emirates LAST */}
        <div>
          <div className="flex items-center justify-between gap-2 mb-6">
            <h3 className="font-montserrat font-bold text-[#38BDF8] text-xs uppercase tracking-[0.18em]">
              Our Overseas &amp; Local Sourcing Markets
            </h3>
            <span className="sm:hidden text-[11px] font-montserrat font-bold text-[#38BDF8]">
              Swipe &rarr;
            </span>
          </div>

          <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-3 -mx-4 px-4 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-5 mb-6">
            {allSourcingCards.map((country) => (
              <div
                key={country.name}
                className="min-w-[80vw] sm:min-w-0 snap-start bg-white/5 border border-white/10 rounded-xl p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <img
                      src={`https://flagcdn.com/40x30/${country.iso}.png`}
                      srcSet={`https://flagcdn.com/80x60/${country.iso}.png 2x`}
                      alt={`${country.name} flag`}
                      loading="lazy"
                      className={`w-8 h-6 flex-shrink-0 ${
                        country.iso === 'np' ? 'object-contain' : 'object-cover rounded-xs'
                      }`}
                    />
                    <div>
                      <h4 className="font-montserrat font-bold text-white text-base">
                        {country.name}
                      </h4>
                      <span className="text-[11px] text-slate-400 font-inter">{country.region}</span>
                    </div>
                  </div>
                  <p className="text-slate-300 text-xs font-inter leading-relaxed text-left">
                    {country.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-slate-100 text-[#0F172A] border-l-4 border-[#243B93] rounded-r-lg px-5 py-3.5 text-xs sm:text-sm font-inter italic">
            {SOURCING_NOTE}
          </div>
        </div>

        {/* Section 9: International Recruitment Opportunities */}
        <div className="bg-white text-[#0F172A] rounded-2xl p-6 sm:p-9 space-y-6">
          <div>
            <div className="text-xs font-montserrat font-bold tracking-[0.18em] uppercase text-[#243B93] mb-2">
              Destination Markets
            </div>
            <h3 className="font-montserrat font-extrabold text-2xl sm:text-3xl text-[#0F172A] mb-3">
              International Recruitment Opportunities
            </h3>
            <p className="text-sm sm:text-base text-[#475569] font-inter leading-relaxed max-w-3xl text-left">
              Based in the <strong>United Arab Emirates</strong>, we leverage our established international sourcing network and recruitment partners across seven countries. While the UAE and GCC remain our primary markets, we welcome enquiries from employers in other international destinations.
            </p>
          </div>

          {/* Primary GCC + International Enquiries Split Layout */}
          <div className="grid lg:grid-cols-12 gap-6 items-stretch">
            {/* Left: Primary GCC Markets (Featured Navy Panel) */}
            <div className="lg:col-span-5 bg-[#0B1536] text-white rounded-2xl p-6 flex flex-col justify-between shadow-lg border border-[#243B93]/40">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/10 border border-white/15 text-[10px] font-montserrat font-bold uppercase tracking-widest text-[#38BDF8] mb-3">
                  Primary Markets
                </div>
                <h4 className="font-montserrat font-extrabold text-lg sm:text-xl text-white leading-snug mb-5">
                  United Arab Emirates &amp; Other GCC Countries
                </h4>
                <div className="grid grid-cols-2 gap-2.5">
                  {GCC_COUNTRIES.map((c) => (
                    <div
                      key={c.name}
                      className="flex items-center gap-2.5 bg-white/[0.08] hover:bg-white/[0.13] border border-white/10 px-3 py-2.5 rounded-xl transition-colors"
                    >
                      <img
                        src={`https://flagcdn.com/24x18/${c.iso}.png`}
                        alt={`${c.name} flag`}
                        loading="lazy"
                        className="w-5 h-3.5 object-cover rounded-xs shrink-0 shadow-sm"
                      />
                      <span className="text-xs font-inter font-semibold text-white truncate">
                        {c.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-5 pt-4 border-t border-white/10 text-[11px] text-slate-300 font-inter">
                Core regional focus coordinated from the United Arab Emirates.
              </div>
            </div>

            {/* Right: International Enquiries Welcome (Balanced 5-Region Grid) */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="flex items-center justify-between gap-2 mb-3.5">
                <h4 className="font-montserrat font-extrabold text-base sm:text-lg text-[#0F172A]">
                  International Enquiries Welcome
                </h4>
                <span className="text-[11px] font-montserrat font-bold uppercase tracking-wider text-[#243B93] bg-[#243B93]/8 px-2.5 py-1 rounded-md">
                  5 Regions
                </span>
              </div>
              <div className="grid sm:grid-cols-2 gap-3.5 flex-1">
                {INTERNATIONAL_ENQUIRY_REGIONS.map((item, idx) => (
                  <div
                    key={item.region}
                    className={`bg-[#F8FAFC] border border-slate-200 hover:border-[#243B93]/35 hover:bg-white hover:shadow-sm transition-all rounded-xl p-4 flex flex-col justify-between ${
                      idx === 0 ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <div className="font-montserrat font-bold text-sm text-[#0F172A]">
                          {item.region}
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {item.flags.map((f) => (
                            <img
                              key={f.name}
                              src={`https://flagcdn.com/24x18/${f.iso}.png`}
                              alt={`${f.name} flag`}
                              title={f.name}
                              loading="lazy"
                              className="w-5 h-3.5 object-cover rounded-xs border border-slate-200 shadow-2xs"
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-xs text-[#475569] font-inter leading-relaxed">
                        {item.markets}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-[#475569] font-inter leading-relaxed text-left">
            Through our network, we welcome opportunities to coordinate <strong>Overseas Recruitment</strong> for <strong>Blue-Collar &amp; White-Collar Roles</strong>. Activities outside the UAE are subject to partner capabilities and applicable requirements; our base in the UAE does not imply local licensing or offices in other destinations.
          </p>

          <div className="bg-slate-100 border-l-4 border-[#243B93] rounded-r-lg p-4">
            <div className="text-xs font-montserrat font-bold uppercase tracking-wider text-[#C62828] mb-1">
              Compliance &amp; Regulatory Requirements
            </div>
            <p className="text-xs sm:text-sm text-[#334155] font-inter italic leading-relaxed">
              {COMPLIANCE_REGULATORY_NOTE}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
