'use client';

import { motion, useInView } from 'framer-motion';
import { useMemo, useRef, useState } from 'react';
import { geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import countriesAtlas from 'world-atlas/countries-110m.json';
import {
  BRAND,
  SOURCING_MARKETS,
  WHERE_WE_SOURCE_TEXT,
} from '@/lib/shared-content';

const MAP_WIDTH = 900;
const MAP_HEIGHT = 440;

const UAE_ID = '784';
const SOURCING_IDS = new Set(['356', '524', '586', '050', '144', '800', '288']);

interface GeoMarker {
  id: string;
  name: string;
  coords: [number, number]; // [longitude, latitude]
  isHQ?: boolean;
  dx?: number;
  dy?: number;
  anchor?: 'start' | 'middle' | 'end';
}

const geoMarkers: GeoMarker[] = [
  { id: UAE_ID, name: 'UAE', coords: [54.37, 24.45], isHQ: true, dx: -14, dy: 4, anchor: 'end' },
  { id: '356', name: 'India', coords: [78.96, 20.59], dx: 0, dy: -11, anchor: 'middle' },
  { id: '524', name: 'Nepal', coords: [84.12, 28.39], dx: 8, dy: -8, anchor: 'start' },
  { id: '586', name: 'Pakistan', coords: [69.34, 30.37], dx: 0, dy: -11, anchor: 'middle' },
  { id: '050', name: 'Bangladesh', coords: [90.35, 23.68], dx: 0, dy: 15, anchor: 'middle' },
  { id: '144', name: 'Sri Lanka', coords: [80.77, 7.87], dx: 11, dy: 5, anchor: 'start' },
  { id: '800', name: 'Uganda', coords: [32.29, 1.37], dx: 11, dy: 4, anchor: 'start' },
  { id: '288', name: 'Ghana', coords: [-1.02, 7.94], dx: -11, dy: 4, anchor: 'end' },
];

export default function GlobalPresence() {
  const sectionRef = useRef(null);
  const mapRef = useRef(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const mapInView = useInView(mapRef, { once: false, amount: 0.2 });

  const { countryPaths, projectedMarkers } = useMemo(() => {
    const projection = geoNaturalEarth1()
      .center([46, 15.5])
      .scale(520)
      .translate([MAP_WIDTH / 2, MAP_HEIGHT / 2]);

    const pathGenerator = geoPath(projection);
    const topology = countriesAtlas as unknown as Topology<{
      countries: GeometryCollection;
    }>;
    const geojson = feature(topology, topology.objects.countries);

    const paths = geojson.features
      .filter((f) => String(f.id) !== '010') // Exclude Antarctica
      .map((f) => ({
        id: String(f.id),
        name: String((f.properties as { name?: string })?.name || ''),
        d: pathGenerator(f) || '',
      }));

    const markers = geoMarkers
      .map((m) => {
        const pt = projection(m.coords);
        if (!pt) return null;
        return { ...m, x: pt[0], y: pt[1] };
      })
      .filter((m): m is GeoMarker & { x: number; y: number } => m !== null);

    return { countryPaths: paths, projectedMarkers: markers };
  }, []);

  const uaePoint = projectedMarkers.find((m) => m.isHQ);

  return (
    <section id="global-presence" className="py-10 sm:py-14 bg-[#0F172A] overflow-hidden text-white" ref={sectionRef}>
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 bg-white/10 text-white/90 text-xs font-montserrat font-bold tracking-widest uppercase rounded-full mb-4 border border-white/20">
            GLOBAL REACH
          </span>
          <h2 className="font-montserrat font-extrabold text-white text-3xl sm:text-4xl lg:text-5xl mb-4">
            Our Global Recruitment Network
          </h2>
          <p className="text-white/70 text-base lg:text-lg max-w-3xl mx-auto font-inter leading-relaxed">
            {WHERE_WE_SOURCE_TEXT} We select source markets according to the role, required skill level, salary, language, candidate availability, documentation process and mobilisation schedule.
          </p>
        </div>

        {/* UAE Presence Hero Card */}
        <div className="bg-gradient-to-r from-[#243B93] via-[#1a2d7a] to-[#0B1536] rounded-3xl p-6 sm:p-8 mb-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-2xl border border-white/10">
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 bg-white/15 rounded-2xl flex items-center justify-center flex-shrink-0 border border-white/20 shadow-inner">
              <img
                src="https://flagcdn.com/48x36/ae.png"
                srcSet="https://flagcdn.com/96x72/ae.png 2x"
                alt="United Arab Emirates flag"
                className="w-9 h-7 object-cover rounded-sm shadow-sm"
              />
            </div>
            <div>
              <div className="text-[#38BDF8] text-xs font-montserrat font-bold tracking-widest uppercase mb-1">
                UAE PRESENCE
              </div>
              <h3 className="text-white font-montserrat font-extrabold text-2xl sm:text-3xl">
                {BRAND.location}
              </h3>
              <p className="text-white/80 text-sm font-inter mt-1 max-w-2xl font-normal">
                Based in the United Arab Emirates, coordinating local recruitment alongside international sourcing across seven markets.
              </p>
            </div>
          </div>
          <div className="flex-shrink-0 bg-white/10 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/15 text-center">
            <span className="text-xs font-montserrat font-semibold text-white/80">Base</span>
            <div className="text-sm font-montserrat font-bold text-[#38BDF8]">{BRAND.location}</div>
          </div>
        </div>

        {/* Real Natural Earth Vector Map */}
        <div ref={mapRef} className="relative w-full bg-[#0B1536] rounded-3xl overflow-hidden mb-12 border border-white/15 shadow-2xl">
          <div className="w-full h-[290px] sm:h-[440px]">
            <svg
              viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
              className="w-full h-full"
              preserveAspectRatio="xMidYMid meet"
              role="img"
              aria-label="Global recruitment sourcing network map connecting UAE with India, Nepal, Pakistan, Bangladesh, Sri Lanka, Uganda and Ghana"
            >
              {/* Real Country Geometries */}
              <g>
                {countryPaths.map((country) => {
                  const isUAE = country.id === UAE_ID;
                  const isSourcing = SOURCING_IDS.has(country.id);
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
                      className={isSourcing || isUAE ? 'transition-colors duration-200 cursor-pointer' : ''}
                    />
                  );
                })}
              </g>

              {/* Animated Sourcing Arcs from UAE to Each Market */}
              {uaePoint &&
                projectedMarkers
                  .filter((m) => !m.isHQ)
                  .map((marker, i) => {
                    const mx = (uaePoint.x + marker.x) / 2;
                    const my = Math.min(uaePoint.y, marker.y) - 36;
                    const isHovered = hoveredId === marker.id;

                    return (
                      <motion.path
                        key={marker.id}
                        d={`M ${uaePoint.x} ${uaePoint.y} Q ${mx} ${my} ${marker.x} ${marker.y}`}
                        fill="none"
                        stroke={isHovered ? '#F87171' : '#38BDF8'}
                        strokeWidth={isHovered ? '2.6' : '1.9'}
                        strokeDasharray="6 4"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={mapInView ? { pathLength: 1, opacity: 0.9 } : { pathLength: 0, opacity: 0 }}
                        transition={{
                          duration: 1.8,
                          delay: 0.15 + i * 0.1,
                          ease: 'easeInOut',
                        }}
                      />
                    );
                  })}

              {/* Sourcing Country Markers */}
              {projectedMarkers
                .filter((m) => !m.isHQ)
                .map((marker, i) => (
                  <g
                    key={marker.id}
                    onMouseEnter={() => setHoveredId(marker.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    className="cursor-pointer"
                  >
                    <motion.circle
                      cx={marker.x}
                      cy={marker.y}
                      r="11"
                      fill="#E53935"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={
                        mapInView
                          ? { scale: [1, 1.35, 1], opacity: [0.3, 0.65, 0.3] }
                          : { scale: 0, opacity: 0 }
                      }
                      transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.2, ease: 'easeInOut' }}
                    />
                    <motion.circle
                      cx={marker.x}
                      cy={marker.y}
                      r="5"
                      fill="#E53935"
                      stroke="#FFFFFF"
                      strokeWidth="1.5"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={mapInView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                      transition={{ duration: 0.4, delay: 0.2 + i * 0.08 }}
                    />
                    <motion.text
                      x={marker.x + (marker.dx ?? 0)}
                      y={marker.y + (marker.dy ?? -10)}
                      fill="white"
                      fontSize="12"
                      fontFamily="sans-serif"
                      fontWeight="700"
                      textAnchor={marker.anchor ?? 'middle'}
                      style={{ textShadow: '0 1px 4px rgba(0,0,0,0.9)' }}
                      initial={{ opacity: 0 }}
                      animate={mapInView ? { opacity: 1 } : { opacity: 0 }}
                      transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
                    >
                      {marker.name}
                    </motion.text>
                  </g>
                ))}

              {/* UAE Anchor Marker */}
              {uaePoint && (
                <g>
                  <circle cx={uaePoint.x} cy={uaePoint.y} r="15" fill="#0EA5E9" opacity="0.35" />
                  <circle cx={uaePoint.x} cy={uaePoint.y} r="7" fill="#0EA5E9" stroke="#FFFFFF" strokeWidth="1.5" />
                  <text
                    x={uaePoint.x + (uaePoint.dx ?? -12)}
                    y={uaePoint.y + (uaePoint.dy ?? 4)}
                    fill="#38BDF8"
                    fontSize="12"
                    fontFamily="sans-serif"
                    fontWeight="800"
                    textAnchor={uaePoint.anchor ?? 'end'}
                    style={{ textShadow: '0 1px 4px rgba(0,0,0,0.9)' }}
                  >
                    UAE
                  </text>
                </g>
              )}
            </svg>
          </div>

          {/* Map Legend */}
          <div className="sm:absolute sm:bottom-4 sm:left-4 flex flex-wrap items-center gap-4 bg-[#0B1536]/95 backdrop-blur-md sm:rounded-2xl px-4 py-3 sm:px-5 sm:py-2.5 border-t sm:border border-white/15 shadow-lg">
            <div className="flex items-center gap-2">
              <div className="w-3.5 h-3.5 rounded-full bg-[#0EA5E9] shadow-sm" />
              <span className="text-white text-xs font-inter font-bold">UAE (Local Recruitment)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3.5 h-3.5 rounded-full bg-[#E53935] shadow-sm" />
              <span className="text-white text-xs font-inter font-bold">7 International Sourcing Markets</span>
            </div>
          </div>
        </div>

        {/* 7 International Sourcing Markets Grid */}
        <div>
          <h3 className="font-montserrat font-bold text-[#38BDF8] text-xs uppercase tracking-widest mb-6">
            7 INTERNATIONAL SOURCING MARKETS + UAE LOCAL RECRUITMENT
          </h3>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SOURCING_MARKETS.map((country) => (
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
      </div>
    </section>
  );
}
