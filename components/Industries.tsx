'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import {
  Shield, HardHat, Hotel, UtensilsCrossed, Flame, Factory,
  Truck, Wrench, Zap, Shirt, Cpu, Building, HeartPulse, ChevronDown, ArrowRight
} from 'lucide-react';

interface IndustryItem {
  id: string;
  title: string;
  icon: React.ElementType;
  color: string;
  categories: {
    subtitle?: string;
    roles: string[];
  }[];
}

const industriesData: IndustryItem[] = [
  {
    id: 'fm',
    title: '1. Facilities Management',
    icon: Shield,
    color: '#243B93',
    categories: [
      {
        subtitle: 'Soft Services',
        roles: ['Cleaners', 'housekeeping staff', 'office boys', 'tea boys', 'laundry staff', 'gardeners', 'pest-control technicians', 'rope-access technicians', 'lifeguards', 'security guards', 'security officers', 'security supervisors', 'watchmen', 'receptionists', 'concierge staff']
      },
      {
        subtitle: 'Technical and Hard Services',
        roles: ['AC and HVAC technicians', 'MEP technicians', 'BMS operators', 'electricians', 'plumbers', 'mechanical technicians', 'civil technicians', 'masons', 'tile fixers', 'plasterers', 'painters', 'carpenters', 'handymen', 'technical assistants', 'lift technicians', 'generator technicians', 'CCTV technicians and operators', 'fire-alarm technicians', 'firefighting technicians', 'boiler technicians', 'pump technicians', 'solar-panel technicians']
      },
      {
        subtitle: 'Engineering and Supervision',
        roles: ['Facility managers', 'FM engineers', 'mechanical engineers', 'electrical engineers', 'HSEQ engineers', 'quality-control engineers', 'facility supervisors', 'storekeepers', 'drivers', 'camp bosses']
      }
    ]
  },
  {
    id: 'construction',
    title: '2. Construction and Architecture',
    icon: HardHat,
    color: '#E53935',
    categories: [
      {
        roles: ['Steel fixers', 'bar benders', 'shuttering carpenters', 'block masons', 'plaster masons', 'tile masons', 'plumbers', 'pipe fitters', 'sanitary workers', 'scaffolders', 'riggers', 'general labourers', 'helpers', 'welders', 'aluminium fabricators', 'gypsum and acoustical carpenters', 'road workers', 'concrete finishers', 'painters', 'steel erectors', 'insulation installers', 'waterproofing specialists', 'glaziers', 'interior finishers', 'draftsmen', 'surveyors', 'quantity surveyors', 'foremen', 'site supervisors', 'quality inspectors', 'safety officers', 'civil engineers', 'project engineers']
      }
    ]
  },
  {
    id: 'hospitality',
    title: '3. Hospitality',
    icon: Hotel,
    color: '#0EA5E9',
    categories: [
      {
        roles: ['Executive chefs', 'head chefs', 'sous chefs', 'chefs de partie', 'commis chefs', 'cooks for Continental, Arabic, Indian, Chinese and Italian cuisines', 'bakers', 'pastry staff', 'restaurant managers', 'captains', 'waiters', 'waitresses', 'bartenders', 'baristas', 'service crew', 'kitchen helpers', 'dishwashers', 'executive housekeepers', 'room attendants', 'housekeepers', 'bellboys', 'concierge staff', 'laundry staff', 'front-desk receptionists', 'reservation agents', 'guest-relations officers', 'hostesses', 'spa personnel', 'beauticians', 'hairdressers', 'massage therapists', 'fitness trainers', 'event coordinators', 'accountants', 'cashiers', 'sales staff', 'chauffeurs', 'drivers', 'valet-parking attendants']
      }
    ]
  },
  {
    id: 'catering',
    title: '4. Catering and Food Services',
    icon: UtensilsCrossed,
    color: '#243B93',
    categories: [
      {
        roles: ['Head chefs', 'sous chefs', 'commis chefs I, II and III', 'Continental cooks', 'South Indian cooks', 'Arabic cooks', 'tandoori cooks', 'chapati makers', 'butchers', 'bakers', 'pastry chefs', 'salad and sandwich makers', 'kitchen stewards', 'dishwashers', 'cleaners', 'kitchen helpers', 'catering supervisors', 'storekeepers', 'camp bosses', 'waiters', 'servers', 'buffet attendants', 'tea boys']
      }
    ]
  },
  {
    id: 'petro',
    title: '5. Power, Gas, Water Treatment and Petrochemicals',
    icon: Flame,
    color: '#E53935',
    categories: [
      {
        roles: ['Mechanical engineers', 'electrical engineers', 'chemical engineers', 'process engineers', 'pipeline engineers', 'instrumentation technicians', 'maintenance technicians', 'boiler technicians', 'pump technicians', 'plant operators', 'control-room operators', 'utility operators', 'compressor operators', 'turbine operators', 'desalination technicians', 'refinery operators', 'analytical chemists', 'laboratory technicians', 'quality-control specialists', 'safety officers', 'HSE engineers', 'environmental specialists']
      }
    ]
  },
  {
    id: 'manufacturing',
    title: '6. Manufacturing and Production',
    icon: Factory,
    color: '#0EA5E9',
    categories: [
      {
        roles: ['Factory workers', 'helpers', 'packers', 'assembly-line workers', 'production operators', 'machine operators', 'CNC operators', 'fabrication workers', 'packaging-machine operators', 'chemical-process workers', 'production supervisors', 'shift in-charges', 'quality-assurance supervisors', 'production planners', 'quality-control inspectors', 'maintenance technicians', 'electromechanical technicians', 'calibration specialists', 'safety officers', 'warehouse in-charges', 'storekeepers', 'material handlers', 'forklift operators', 'truck drivers']
      }
    ]
  },
  {
    id: 'logistics',
    title: '7. Logistics, Warehousing and Transportation',
    icon: Truck,
    color: '#243B93',
    categories: [
      {
        roles: ['Warehouse managers', 'warehouse coordinators', 'warehouse in-charges', 'storekeepers', 'inventory controllers', 'material handlers', 'pickers', 'packers', 'loading and unloading workers', 'forklift operators', 'dispatch coordinators', 'logistics coordinators', 'light-vehicle drivers', 'heavy-vehicle drivers', 'truck drivers', 'trailer drivers', 'dump-truck drivers', 'chauffeurs', 'delivery personnel']
      }
    ]
  },
  {
    id: 'heavy_eq',
    title: '8. Heavy Equipment, Automotive and Mechanical Trades',
    icon: Wrench,
    color: '#E53935',
    categories: [
      {
        roles: ['Dozer operators', 'roller operators', 'pay-loader operators', 'backhoe operators', 'forklift operators', 'mobile-crane operators', 'crawler-crane operators', 'hydraulic-crane operators', 'heavy-equipment mechanics', 'light-vehicle mechanics', 'diesel and petrol automobile technicians', 'auto electricians', 'machinists', 'turners', 'pipe and steel fabricators', 'tyre technicians', 'denters', 'moulders', 'painters', 'helpers', 'workshop supervisors']
      }
    ]
  },
  {
    id: 'electrical_welding',
    title: '9. Electrical, Welding and Industrial Trades',
    icon: Zap,
    color: '#0EA5E9',
    categories: [
      {
        roles: ['General electricians', 'industrial electricians', 'HVACR technicians', 'welding technicians', 'ARC welders', 'gas welders', 'MIG welders', 'TIG welders', '1G to 4G welders', '6G welders', 'pipe welders', 'fabricators', 'sandblasters', 'airless-spray painters', 'building painters', 'industrial painters']
      }
    ]
  },
  {
    id: 'garments',
    title: '10. Garments and Textiles',
    icon: Shirt,
    color: '#243B93',
    categories: [
      {
        roles: ['Tailors', 'cutting masters', 'sewing-machine operators', 'embroidery specialists', 'pattern makers', 'fashion designers', 'textile designers', 'fabric technologists', 'dyeing specialists', 'knitting-machine operators', 'weaving-machine operators', 'printing technicians', 'loom operators', 'garment-finishing experts', 'quality inspectors', 'checkers', 'production supervisors', 'production managers', 'production planners', 'merchandisers', 'procurement officers', 'material handlers', 'storekeepers', 'helpers']
      }
    ]
  },
  {
    id: 'ict_bpo',
    title: '11. ICT and BPO',
    icon: Cpu,
    color: '#E53935',
    categories: [
      {
        roles: ['Web developers', 'web designers', 'mobile-application developers', 'software developers', 'full-stack developers', 'programmers', 'graphic artists', 'UI and UX designers', 'video editors', 'animation specialists', 'database administrators', 'system analysts', 'system administrators', 'network administrators', 'IT-support specialists', 'computer technicians', 'call-centre agents', 'customer-support executives', 'technical-support representatives', 'data-entry operators', 'data analysts', 'data scientists', 'cybersecurity specialists', 'cloud engineers', 'AI and machine-learning engineers', 'DevOps engineers', 'IoT specialists']
      }
    ]
  },
  {
    id: 'admin_finance',
    title: '12. Administration, Finance and Management',
    icon: Building,
    color: '#0EA5E9',
    categories: [
      {
        roles: ['HR managers', 'administration managers', 'operations managers', 'project managers', 'procurement managers', 'sales and marketing managers', 'public-relations managers', 'facility managers', 'chartered accountants', 'accountants', 'auditors', 'cashiers', 'payroll specialists', 'executive secretaries', 'administrative assistants', 'receptionists', 'clerks', 'typists', 'data-entry operators', 'document controllers', 'computer operators', 'storekeepers', 'event coordinators', 'office assistants', 'office boys', 'office girls', 'messengers']
      }
    ]
  },
  {
    id: 'healthcare',
    title: '13. Medical and Healthcare',
    icon: HeartPulse,
    color: '#243B93',
    categories: [
      {
        roles: ['General physicians', 'specialists', 'consultants', 'surgeons', 'dentists', 'physiotherapists', 'physical therapists', 'speech therapists', 'occupational therapists', 'registered nurses', 'assistant nurses', 'midwives', 'caregivers', 'home-care doctors', 'home-care nurses', 'laboratory technicians', 'medical technologists', 'X-ray technicians', 'radiologists', 'pharmacists', 'paramedics', 'emergency medical technicians', 'clinical coordinators', 'ambulance drivers', 'dietitians', 'medical-records specialists (subject to employer requirements & licensing)']
      }
    ]
  }
];

export default function Industries() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [openId, setOpenId] = useState<string | null>('fm'); // Default first expanded

  const toggleIndustry = (id: string) => {
    setOpenId(prev => (prev === id ? null : id));
  };

  return (
    <section id="industries" className="py-14 sm:py-20 bg-[#F8FAFC]" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 bg-[#243B93]/8 text-[#243B93] text-xs font-montserrat font-semibold tracking-widest uppercase rounded-full mb-4 border border-[#243B93]/20">
            INDUSTRIES WE SERVE
          </span>
          <h2 className="font-montserrat font-extrabold text-[#0F172A] text-3xl sm:text-4xl lg:text-5xl mb-4">
            Sector Expertise Across 12+ Core Industries
          </h2>
          <p className="text-[#64748B] text-base lg:text-lg max-w-3xl mx-auto font-inter leading-relaxed">
            Every industry has distinct skill, experience and operating requirements. Dreams Global recruits workforce categories ranging from entry-level support roles to skilled trades, technicians, supervisors, engineers and managers.
          </p>
        </motion.div>

        {/* 13 Industry Accordion Cards */}
        <div className="space-y-4 max-w-5xl mx-auto mb-12">
          {industriesData.map((ind, i) => {
            const isOpen = openId === ind.id;
            const totalRolesCount = ind.categories.reduce((acc, cat) => acc + cat.roles.length, 0);

            return (
              <motion.div
                key={ind.id}
                initial={{ opacity: 0, y: 15 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: i * 0.03 }}
                className={`bg-white rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'border-[#243B93]/40 shadow-lg ring-1 ring-[#243B93]/20'
                    : 'border-gray-200 shadow-sm hover:border-gray-300'
                }`}
              >
                {/* Header Toggle */}
                <button
                  onClick={() => toggleIndustry(ind.id)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus:outline-none"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${ind.color}14` }}
                    >
                      <ind.icon size={22} style={{ color: ind.color }} />
                    </div>
                    <div>
                      <h3 className="font-montserrat font-bold text-[#0F172A] text-base sm:text-lg">
                        {ind.title}
                      </h3>
                      <p className="text-xs text-[#64748B] font-inter mt-0.5">
                        {totalRolesCount}+ Specialized Roles Covered
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="hidden sm:inline-block text-xs font-montserrat font-semibold text-[#243B93] bg-[#243B93]/8 px-3 py-1 rounded-full">
                      {isOpen ? 'Collapse Details' : 'View Roles'}
                    </span>
                    <ChevronDown
                      size={20}
                      className={`text-gray-400 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#243B93]' : ''
                      }`}
                    />
                  </div>
                </button>

                {/* Expanded Role Content */}
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-gray-100 bg-[#F8FAFC]/50">
                    {ind.categories.map((cat, cIdx) => (
                      <div key={cIdx} className="mb-4 last:mb-0">
                        {cat.subtitle && (
                          <div className="font-montserrat font-bold text-xs uppercase tracking-wider text-[#243B93] mb-2.5">
                            {cat.subtitle}
                          </div>
                        )}
                        <div className="flex flex-wrap gap-2">
                          {cat.roles.map((role, rIdx) => (
                            <span
                              key={rIdx}
                              className="inline-block bg-white border border-gray-200 text-[#374151] text-xs font-inter px-3 py-1.5 rounded-lg shadow-2xs hover:border-[#243B93]/30 transition-colors"
                            >
                              {role}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Industry Section Button */}
        <div className="text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#243B93] text-white font-montserrat font-bold text-sm rounded-xl hover:bg-[#1a2d7a] transition-all duration-200 hover:shadow-xl hover:-translate-y-0.5"
          >
            Discuss Your Requirement
            <ArrowRight size={16} />
          </a>
        </div>

      </div>
    </section>
  );
}
