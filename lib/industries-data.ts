export interface IndustryRoleGroup {
  category: string;
  roles: string;
}

export interface IndustrySector {
  id: string;
  number: string;
  title: string;
  cardSummary: string;
  expandedIntro: string;
  roleGroups: IndustryRoleGroup[];
}

export const WORKFORCE_SOLUTIONS_NOTE =
  'The job categories listed on this website are indicative of our recruitment capabilities and are not exhaustive. We welcome enquiries for specialised and customised workforce requirements in other sectors.';

export const INDUSTRIES_25_FULL: IndustrySector[] = [
  {
    id: 'facilities-management',
    number: '01',
    title: 'Facilities Management',
    cardSummary:
      'Cleaners, security guards, MEP and HVAC technicians, fire safety personnel, drivers, facilities engineers and managers.',
    expandedIntro:
      'Soft services, technical trades and supervisory personnel for commercial, residential and industrial facilities.',
    roleGroups: [
      {
        category: 'Security & Front Desk',
        roles: 'Security Guard, Lifeguard, Watchman, Receptionist, Concierge and Security Supervisor.',
      },
      {
        category: 'Cleaning & Soft Services',
        roles:
          'Cleaner, Housekeeping Staff, Office Boy, Office Girl, Tea Boy, Gardener, Laundry Staff, Cleaning Supervisor, Cleaning Manager.',
      },
      {
        category: 'Specialist Services',
        roles: 'Pest Control Technician and Rope Access Technician.',
      },
      {
        category: 'HVAC, MEP & Building Controls',
        roles:
          'HVAC Technician, AC Technician, MEP Technician, Building Management System (BMS) Operator, Chiller Technician, BMS Technician.',
      },
      {
        category: 'Fire Safety & CCTV',
        roles:
          'Fire Alarm Technician, Firefighting Technician, CCTV Operator, CCTV Technician, Fire Alarm Helper, Firefighting Helper.',
      },
      {
        category: 'Electrical & Mechanical',
        roles:
          'Electrician, Lift Technician, Generator Technician, Boiler Technician, Pump Technician and Solar Panel Technician.',
      },
      {
        category: 'Civil Trades',
        roles: 'Civil Technician, Plumber, Painter, Carpenter, Mason, Tile Fixer and Plasterer.',
      },
      {
        category: 'Maintenance Support',
        roles: 'Technical Assistant, Helper and Handyman.',
      },
      {
        category: 'Stores, Transport & Camps',
        roles: 'Storekeeper, Driver and Camp Boss.',
      },
      {
        category: 'Engineering & Supervision',
        roles:
          'Facilities Management (FM) Engineer, Mechanical Engineer, Electrical Engineer, Health, Safety, Environment and Quality (HSEQ) Engineer, Facilities Supervisor, Facilities Manager, FM Coordinator, CAFM Operator, FM Operations Manager.',
      },
    ],
  },
  {
    id: 'hospitality',
    number: '02',
    title: 'Hospitality',
    cardSummary:
      'Room attendants, chefs, front desk staff, food and beverage teams, housekeeping supervisors and hotel managers.',
    expandedIntro:
      'Guest-facing, culinary, housekeeping and supervisory personnel for hotels, resorts, restaurants and serviced accommodation.',
    roleGroups: [
      {
        category: 'Culinary',
        roles: 'Continental Cook, Arabic Cuisine Cook, Sous Chef and Executive Chef.',
      },
      {
        category: 'Food & Beverage',
        roles: 'Waiter, Waitress, Barista, Food and Beverage Captain and Restaurant Manager.',
      },
      {
        category: 'Housekeeping',
        roles:
          'Room Attendant, Housekeeper, Laundry Staff, Housekeeping Supervisor and Executive Housekeeper.',
      },
      {
        category: 'Guest Services',
        roles:
          'Front Desk Receptionist, Reservations Agent, Concierge, Bell Attendant, Guest Relations Officer and Hostess.',
      },
      {
        category: 'Transport',
        roles: 'Valet Parking Attendant and Chauffeur.',
      },
      {
        category: 'Management',
        roles:
          'Hotel Manager, Duty Manager, Front Office Manager, Food & Beverage Manager, Guest Relations Manager.',
      },
    ],
  },
  {
    id: 'catering',
    number: '03',
    title: 'Catering',
    cardSummary:
      'Cooks, bakers, kitchen stewards, food service staff and catering supervisors and managers.',
    expandedIntro:
      'Kitchen, food preparation, service and support personnel for catering operations, central kitchens and workforce accommodation.',
    roleGroups: [
      {
        category: 'Chefs & Cooks',
        roles:
          'Commis Chef (I, II and III), Continental Cook, South Indian Cook, Arabic Cuisine Cook, Tandoori Cook, Chapati Maker, Sous Chef and Head Chef.',
      },
      {
        category: 'Bakery & Food Preparation',
        roles: 'Baker, Pastry Chef, Butcher, Salad Maker and Sandwich Maker.',
      },
      {
        category: 'Service & Support',
        roles: 'Kitchen Steward, Dishwasher, Cleaner, Kitchen Helper, Waiter, Buffet Attendant and Tea Boy.',
      },
      {
        category: 'Supervision & Stores',
        roles:
          'Storekeeper, Camp Boss, Catering Supervisor, Catering Manager, Kitchen Manager, Mess Supervisor, Food Safety Officer.',
      },
    ],
  },
  {
    id: 'construction-architecture',
    number: '04',
    title: 'Construction & Architecture',
    cardSummary:
      'Steel fixers, shuttering carpenters, electricians, heavy equipment operators, architects, engineers and supervisors.',
    expandedIntro:
      'Skilled and semi-skilled personnel, engineering professionals and supervisory staff for construction, infrastructure and architectural projects.',
    roleGroups: [
      {
        category: 'Core Construction Trades',
        roles: 'Steel Fixer, Shuttering Carpenter, Mason, Scaffolder and Road Construction Worker.',
      },
      {
        category: 'MEP Trades',
        roles: 'Electrician, Plumber, Pipe Fitter, Ductman and HVAC Technician.',
      },
      {
        category: 'Fabrication & Finishing',
        roles:
          'Welder (ARC, MIG and TIG), Aluminium Fabricator, Acoustic Ceiling Installer, Gypsum Installer, Tile Setter, Painter and Concrete Finisher.',
      },
      {
        category: 'Specialist Trades',
        roles: 'Steel Erector, Insulation Installer, Waterproofing Specialist and Glazier.',
      },
      {
        category: 'Equipment & Site Support',
        roles:
          'Heavy Equipment Operator, Crane Operator, Rigger, Driver, General Labourer, Excavator Operator, Bulldozer Operator.',
      },
      {
        category: 'Engineering & Supervision',
        roles:
          'Architect, Civil Engineer, Project Engineer, Quantity Surveyor, Land Surveyor, Draftsman, Safety Officer, Quality Inspector, Foreman, Site Supervisor, Construction Manager, Project Manager, Planning Engineer, Site Engineer, QA/QC Engineer, BIM Modeller.',
      },
    ],
  },
  {
    id: 'joinery-furniture-fitout',
    number: '05',
    title: 'Joinery, Furniture & Fit-Out',
    cardSummary:
      'Joinery and finishing carpenters, cabinet makers, CNC machine operators, spray painters, fit-out installers and designers.',
    expandedIntro:
      'Skilled trades and supervisory personnel for joinery workshops, furniture production and interior fit-out projects.',
    roleGroups: [
      {
        category: 'Joinery & Furniture',
        roles:
          'Joinery Carpenter, Cabinet Maker, Furniture Assembler, Upholsterer, Finishing Carpenter, Gypsum Carpenter, CNC Wood Machine Operator.',
      },
      {
        category: 'Finishing & Installation',
        roles: 'Wood Machinist, Furniture Spray Painter, Polisher and Fit-Out Installer.',
      },
      {
        category: 'Supervision',
        roles: 'Joinery Foreman, Workshop Supervisor and Fit-Out Supervisor.',
      },
      {
        category: 'Design & Estimation',
        roles: 'Joinery Draftsman, Interior Designer, Estimator.',
      },
    ],
  },
  {
    id: 'landscaping-pool',
    number: '06',
    title: 'Landscaping & Swimming Pool Maintenance',
    cardSummary:
      'Gardeners, irrigation technicians, pool technicians, lifeguards, landscape engineers and supervisors.',
    expandedIntro:
      'Landscape care, irrigation, swimming pool operations and maintenance personnel.',
    roleGroups: [
      {
        category: 'Landscaping & Irrigation',
        roles: 'Gardener, Landscape Worker, Irrigation Technician and Horticulturist.',
      },
      {
        category: 'Pool Cleaning & Maintenance',
        roles: 'Swimming Pool Cleaner, Swimming Pool Technician and Pool Pump Technician.',
      },
      {
        category: 'Pool Safety',
        roles: 'Lifeguard and Lifeguard Supervisor.',
      },
      {
        category: 'Supervision & Management',
        roles:
          'Landscape Supervisor, Swimming Pool Maintenance Supervisor, Landscape Manager, Landscape Engineer, Irrigation Engineer, Landscape Architect.',
      },
    ],
  },
  {
    id: 'agriculture-farming',
    number: '07',
    title: 'Agriculture & Farming',
    cardSummary:
      'Farm and greenhouse workers, fruit and vegetable pickers, tractor operators, livestock, dairy and poultry personnel, packhouse staff and farm managers.',
    expandedIntro:
      'Field, harvest, irrigation, livestock, dairy, poultry and packhouse personnel for agricultural operations.',
    roleGroups: [
      {
        category: 'Field & Harvest Work',
        roles: 'Farm Worker, Fruit Picker, Vegetable Picker, Harvest Worker and Greenhouse Worker.',
      },
      {
        category: 'Irrigation & Equipment',
        roles: 'Farm Irrigation Technician, Tractor Operator and Agricultural Equipment Operator.',
      },
      {
        category: 'Livestock, Dairy & Poultry',
        roles:
          'Livestock Assistant, Dairy Farm Worker, Poultry Farm Worker, Hatchery Assistant, Milking Machine Operator, Dairy Technician.',
      },
      {
        category: 'Packhouse Support',
        roles: 'Produce Sorter and Packhouse Packer.',
      },
      {
        category: 'Supervision',
        roles:
          'Farm Supervisor, Greenhouse Supervisor, Packhouse Supervisor, Agricultural Engineer, Agronomist, Farm Manager.',
      },
    ],
  },
  {
    id: 'waste-management-recycling',
    number: '08',
    title: 'Waste Management & Recycling',
    cardSummary:
      'Waste collection crews, refuse truck drivers, recycling sorters, waste and sewage treatment operators and environmental officers.',
    expandedIntro:
      'Operational, technical and supervisory personnel for waste collection, material recovery and recycling facilities.',
    roleGroups: [
      {
        category: 'Collection & Transport',
        roles: 'Waste Collection Worker, Refuse Truck Driver and Waste Collection Supervisor.',
      },
      {
        category: 'Sorting & Recycling',
        roles:
          'Recycling Sorter, Material Recovery Worker, Conveyor Operator, Baling Machine Operator, Waste Segregation Worker.',
      },
      {
        category: 'Plant Maintenance & Supervision',
        roles:
          'Maintenance Technician, Recycling Plant Operator, Plant Supervisor, Waste Management Coordinator, Sewage Treatment Operator, Wastewater Treatment Operator, Drain Cleaning Worker, Environmental Officer.',
      },
    ],
  },
  {
    id: 'oil-gas-petrochemicals',
    number: '09',
    title: 'Oil, Gas & Petrochemicals',
    cardSummary:
      'Instrumentation technicians, pipe fitters, welders, plant operators, process engineers and safety personnel.',
    expandedIntro:
      'Technical, operational, maintenance and engineering personnel for oil and gas facilities, petrochemical plants and related industrial operations.',
    roleGroups: [
      {
        category: 'Technical & Maintenance',
        roles:
          'Mechanical Technician, Electrical Technician, Instrumentation Technician, Maintenance Technician, Pump Technician, Pipe Fitter, Welder, Mechanical Fitter, Rigger, Scaffolder, NDT Technician.',
      },
      {
        category: 'Plant Operations',
        roles: 'Plant Operator, Pump Operator, Control Room Operator and Compressor Operator.',
      },
      {
        category: 'Laboratory & Quality',
        roles: 'Analytical Chemist, Laboratory Technician, Quality Control Specialist, QA/QC Inspector.',
      },
      {
        category: 'Safety & Environment',
        roles: 'Safety Officer, Environmental Specialist and Hazardous Materials Technician.',
      },
      {
        category: 'Specialist Operations',
        roles: 'Refinery Operator, Pipeline Technician, Drilling Personnel.',
      },
      {
        category: 'Engineering & Supervision',
        roles:
          'Chemical Engineer, Mechanical Engineer, Electrical Engineer, Process Engineer, Pipeline Engineer and Health, Safety and Environment (HSE) Engineer.',
      },
    ],
  },
  {
    id: 'power-water-utilities',
    number: '10',
    title: 'Power & Water Utilities',
    cardSummary:
      'Water treatment operators, boiler technicians, electrical personnel, maintenance engineers and water treatment engineers.',
    expandedIntro:
      'Operations, maintenance and engineering personnel for power generation, water treatment, desalination and utility facilities.',
    roleGroups: [
      {
        category: 'Operations',
        roles:
          'Plant Operator, Utility Operator, Control Room Operator, Pump Operator, Turbine Operator and Boiler Operator.',
      },
      {
        category: 'Technical & Maintenance',
        roles:
          'Mechanical Technician, Electrical Technician, Instrumentation Technician, Boiler Technician, Pump Technician and Maintenance Technician.',
      },
      {
        category: 'Water & Desalination',
        roles:
          'Water Treatment Operator, Desalination Technician, Water Quality Laboratory Technician, Sewage Treatment Plant Operator, Reverse Osmosis Technician.',
      },
      {
        category: 'Engineering & Supervision',
        roles:
          'Mechanical Engineer, Electrical Engineer, Process Engineer, HSE Engineer, Quality Control Specialist, Maintenance Supervisor, Water Treatment Engineer.',
      },
    ],
  },
  {
    id: 'marine-ship-repair',
    number: '11',
    title: 'Marine & Ship Repair',
    cardSummary:
      'Marine welders, ship fitters, marine electricians, blasting and painting personnel and repair supervisors.',
    expandedIntro:
      'Skilled trades, technical and support personnel for ship repair, drydock and marine maintenance operations.',
    roleGroups: [
      {
        category: 'Steel, Mechanical & Electrical',
        roles:
          'Marine Welder, Ship Fitter, Plater, Steel Fabricator, Mechanical Fitter, Marine Mechanic, Marine Electrician, Pipe Fitter and Hydraulic Technician.',
      },
      {
        category: 'Surface Preparation & Support',
        roles:
          'Blaster, Hydroblasting Operator, Marine Painter, Spray Painter, Rigger, Scaffolder, Tank Cleaner and Shipyard Helper.',
      },
      {
        category: 'Supervision',
        roles: 'Marine Foreman, Ship Repair Supervisor and Marine Maintenance Supervisor.',
      },
    ],
  },
  {
    id: 'ports-terminal-operations',
    number: '12',
    title: 'Ports & Terminal Operations',
    cardSummary:
      'Cargo handlers, forklift operators, crane operators, terminal operations coordinators and supervisors.',
    expandedIntro:
      'Cargo handling, equipment, coordination and supervisory personnel for seaports and cargo terminals.',
    roleGroups: [
      {
        category: 'Cargo Handling & Equipment',
        roles:
          'Stevedore, Lashing Worker, Cargo Handler, Forklift Operator, Terminal Tractor Driver, Reach Stacker Operator and Quay Crane Operator.',
      },
      {
        category: 'Operations & Supervision',
        roles:
          'Tally Clerk, Gate Clerk, Cargo Documentation Assistant, Terminal Operations Coordinator and Cargo Operations Supervisor.',
      },
    ],
  },
  {
    id: 'manufacturing-production',
    number: '13',
    title: 'Manufacturing & Production',
    cardSummary:
      'Machine and CNC operators, assembly line workers, maintenance technicians, quality inspectors and production supervisors.',
    expandedIntro:
      'Skilled and semi-skilled personnel, maintenance teams and supervisory professionals for factory and production operations.',
    roleGroups: [
      {
        category: 'Production & Factory',
        roles:
          'Factory Worker, Packer, Helper, Machine Operator, CNC Machine Operator, Assembly Line Worker, Production Operator, Fabrication Worker and Welder.',
      },
      {
        category: 'Quality & Maintenance',
        roles:
          'Quality Control Inspector, Maintenance Technician, Electromechanical Technician and Calibration Specialist.',
      },
      {
        category: 'Specialist Roles',
        roles: 'Packaging Machine Operator, Chemical Process Worker and Robotics Technician.',
      },
      {
        category: 'Planning & Supervision',
        roles:
          'Production Planner, Process Improvement Specialist, Safety Officer, Production Supervisor, Shift In-Charge and Quality Assurance Supervisor.',
      },
    ],
  },
  {
    id: 'automotive-fleet-maintenance',
    number: '14',
    title: 'Automotive & Fleet Maintenance',
    cardSummary:
      'Vehicle mechanics, auto electricians, diagnostic technicians, service advisors, service managers and fleet managers.',
    expandedIntro:
      'Technical and workshop personnel for vehicle repair, servicing and fleet maintenance.',
    roleGroups: [
      {
        category: 'Mechanical & Electrical',
        roles:
          'Light Vehicle Mechanic, Heavy Vehicle Mechanic, Diesel Mechanic, Auto Electrician, Vehicle Diagnostic Technician, Vehicle AC Technician.',
      },
      {
        category: 'Bodywork & Tyres',
        roles: 'Vehicle Denter, Vehicle Painter and Tyre Technician.',
      },
      {
        category: 'Workshop Support & Supervision',
        roles:
          'Workshop Helper, Service Advisor, Workshop Supervisor, Fleet Maintenance Supervisor, Service Manager, Fleet Manager.',
      },
    ],
  },
  {
    id: 'food-processing-packaging',
    number: '15',
    title: 'Food Processing & Packaging',
    cardSummary:
      'Food production operators, packers, sanitation workers, food safety staff and production supervisors.',
    expandedIntro:
      'Production, hygiene, packing and quality personnel for food processing plants and packaging operations.',
    roleGroups: [
      {
        category: 'Processing & Production',
        roles:
          'Food Production Worker, Food Processing Operator, Bakery Production Worker and Production Line Operator.',
      },
      {
        category: 'Packing & Hygiene',
        roles:
          'Food Packer, Packaging Machine Operator, Labelling Operator, Food Plant Cleaner and Sanitation Worker.',
      },
      {
        category: 'Quality & Supervision',
        roles:
          'Food Quality Inspector, Quality Checker, Food Safety Officer, Production Supervisor and Packaging Supervisor.',
      },
    ],
  },
  {
    id: 'warehousing-logistics',
    number: '16',
    title: 'Warehousing & Logistics',
    cardSummary:
      'Warehouse operatives, light and heavy vehicle drivers, inventory controllers, logistics coordinators and supply chain managers.',
    expandedIntro:
      'Warehouse, inventory, transport and distribution personnel to support the movement and storage of goods.',
    roleGroups: [
      {
        category: 'Warehousing & Inventory',
        roles:
          'Storekeeper, Material Handler, Inventory Controller, Picker, Packer and Warehouse In-Charge.',
      },
      {
        category: 'Equipment & Transport',
        roles:
          'Forklift Operator, Light Vehicle Driver, Heavy Vehicle Driver, Delivery Driver, Bus Driver, Truck Driver, Trailer Driver, Reach Truck Operator.',
      },
      {
        category: 'Coordination & Distribution',
        roles:
          'Warehouse Coordinator, Logistics Coordinator, Dispatch Coordinator, Transport Supervisor, Warehouse Manager, Logistics Manager.',
      },
      {
        category: 'Supply Chain & Procurement',
        roles:
          'Supply Chain Coordinator, Procurement Officer, Procurement Manager, Supply Chain Manager.',
      },
    ],
  },
  {
    id: 'aviation-airport-support',
    number: '17',
    title: 'Aviation & Airport Support',
    cardSummary:
      'Baggage handlers, ground equipment operators, ramp agents, passenger service agents and cargo operations supervisors.',
    expandedIntro:
      'Ground services, cargo, cleaning, passenger assistance and supervisory personnel for airports and aviation operations.',
    roleGroups: [
      {
        category: 'Ground & Cargo Support',
        roles:
          'Baggage Handler, Cargo Assistant, Ground Support Equipment Operator, Airport Driver, Ramp Agent, Aircraft Maintenance Technician.',
      },
      {
        category: 'Cleaning & Passenger Services',
        roles:
          'Aircraft Cleaner, Passenger Service Agent, Customer Service Agent and Cabin Cleaning Supervisor.',
      },
      {
        category: 'Coordination & Supervision',
        roles:
          'Ground Operations Assistant, Ground Services Supervisor, Cargo Operations Supervisor.',
      },
    ],
  },
  {
    id: 'garments-textiles',
    number: '18',
    title: 'Garments & Textiles',
    cardSummary:
      'Tailors, sewing machine operators, pattern makers, textile designers and production planners.',
    expandedIntro:
      'Production, finishing, technical and professional personnel for garment manufacturing and textile operations.',
    roleGroups: [
      {
        category: 'Tailoring & Cutting',
        roles: 'Tailor, Cutting Master, Embroidery Specialist and Sewing Machine Operator.',
      },
      {
        category: 'Specialist Machine Operations',
        roles:
          'Dyeing Specialist, Knitting Machine Operator, Weaving Machine Operator, Printing Technician and Loom Operator.',
      },
      {
        category: 'Support & Logistics',
        roles: 'Helper, Material Handler and Storekeeper.',
      },
      {
        category: 'Inspection & Quality Control',
        roles: 'Quality Inspector and Quality Checker.',
      },
      {
        category: 'Production & Finishing',
        roles: 'Fabric Technologist, Garment Finishing Specialist and Production Supervisor.',
      },
      {
        category: 'Design & Development',
        roles: 'Fashion Designer, Pattern Maker and Textile Designer.',
      },
      {
        category: 'Planning & Management',
        roles: 'Merchandiser, Procurement Officer, Production Planner and Production Manager.',
      },
    ],
  },
  {
    id: 'retail-distribution',
    number: '19',
    title: 'Retail & Distribution',
    cardSummary:
      'Sales associates, merchandisers, stock assistants, cashiers and store managers.',
    expandedIntro:
      'Customer service, sales, merchandising, stock, distribution and management personnel for retail and distribution operations.',
    roleGroups: [
      {
        category: 'Store & Customer Service',
        roles: 'Sales Assistant, Retail Sales Associate, Cashier and Customer Service Executive.',
      },
      {
        category: 'Merchandising & Stock',
        roles: 'Merchandiser, Visual Merchandiser, Stock Assistant and Inventory Controller.',
      },
      {
        category: 'Sales & Distribution',
        roles: 'Sales Executive, Sales Coordinator, Delivery Driver and Distribution Coordinator.',
      },
      {
        category: 'Supervision & Management',
        roles: 'Store Supervisor, Store Manager, Area Manager and Sales Manager.',
      },
    ],
  },
  {
    id: 'medical-healthcare',
    number: '20',
    title: 'Medical & Healthcare',
    cardSummary:
      'Doctors, nurses, allied health professionals, paramedics, caregivers and healthcare support staff.',
    expandedIntro:
      'Clinical, diagnostic, nursing, care and support professionals for healthcare facilities and home healthcare services.',
    roleGroups: [
      {
        category: 'Medical & Specialist Care',
        roles:
          'General Physician, Specialist Doctor, Dentist, Radiologist, Physiotherapist and Speech Therapist.',
      },
      {
        category: 'Nursing & Care',
        roles: 'Registered Nurse, Assistant Nurse, Midwife, Caregiver and Home Nurse.',
      },
      {
        category: 'Diagnostics & Laboratory',
        roles: 'Laboratory Technician, Medical Technologist and X-Ray Technician.',
      },
      {
        category: 'Emergency Services',
        roles: 'Paramedic, Emergency Medical Technician (EMT) and Ambulance Driver.',
      },
      {
        category: 'Clinical & Home Support',
        roles: 'Healthcare Assistant, Clinical Coordinator and Home Healthcare Doctor.',
      },
      {
        category: 'Allied Health & Records',
        roles: 'Pharmacist, Occupational Therapist, Dietitian and Medical Records Specialist.',
      },
    ],
  },
  {
    id: 'pharmaceuticals-medical-devices',
    number: '21',
    title: 'Pharmaceuticals & Medical Devices',
    cardSummary:
      'Quality analysts, pharmaceutical production staff, laboratory personnel, biomedical equipment technicians and regulatory affairs staff.',
    expandedIntro:
      'Production, laboratory, quality, technical, commercial and regulatory personnel for pharmaceutical and medical device operations.',
    roleGroups: [
      {
        category: 'Production & Packaging',
        roles:
          'Production Operator, Packaging Machine Operator, Packing Assistant and Production Supervisor.',
      },
      {
        category: 'Laboratory & Quality',
        roles:
          'Quality Control Analyst, Microbiology Laboratory Technician, Quality Assurance Officer, Validation Specialist, Pharmacologist, Formulation Scientist, Production Pharmacist.',
      },
      {
        category: 'Technical & Equipment Support',
        roles:
          'Maintenance Technician, Calibration Technician, Biomedical Equipment Technician and Medical Device Service Engineer.',
      },
      {
        category: 'Commercial & Regulatory Support',
        roles:
          'Medical Representative, Product Specialist, Regulatory Affairs Officer, Warehouse Assistant, Supply Chain Coordinator, Pharmaceutical Sales Manager.',
      },
    ],
  },
  {
    id: 'education-teaching',
    number: '22',
    title: 'Education & Teaching',
    cardSummary:
      'Teachers, classroom and learning support staff, school administrators and academic leaders.',
    expandedIntro:
      'Teaching, learning support, school administration and academic leadership professionals for educational institutions.',
    roleGroups: [
      {
        category: 'Teaching',
        roles:
          'Nursery Teacher, Kindergarten Teacher, Primary Teacher and Secondary Subject Teacher.',
      },
      {
        category: 'Subject Specialists',
        roles:
          'English Teacher, Mathematics Teacher, Science Teacher, Arabic Teacher, Physical Education Teacher, Art Teacher and Music Teacher.',
      },
      {
        category: 'Learning Support',
        roles: 'Teaching Assistant, Learning Support Assistant and Special Education Teacher.',
      },
      {
        category: 'Student & School Support',
        roles:
          'School Counsellor, Librarian, Laboratory Technician, School Administrator and Admissions Officer.',
      },
      {
        category: 'Academic Leadership',
        roles: 'Academic Coordinator, Head of Department, Vice Principal and Principal.',
      },
    ],
  },
  {
    id: 'ict-bpo',
    number: '23',
    title: 'ICT & BPO',
    cardSummary:
      'Software developers, IT support staff, business analysts, data analysts, digital marketing and customer service teams.',
    expandedIntro:
      'Technical, digital, creative and customer support professionals for information and communication technology (ICT) and business process outsourcing (BPO).',
    roleGroups: [
      {
        category: 'Software & Web Development',
        roles:
          'Web Developer, Web Designer, Computer Programmer, Mobile Application Developer, Full Stack Developer, Software Engineer, Software Tester.',
      },
      {
        category: 'Graphics & Multimedia',
        roles:
          'Graphic Designer, User Interface / User Experience (UI/UX) Designer, Video Editor, Animation Specialist, Digital Marketing Specialist.',
      },
      {
        category: 'Systems & Databases',
        roles: 'Database Administrator, Systems Analyst and System Administrator.',
      },
      {
        category: 'Networks & Technical Support',
        roles:
          'Network Administrator, Network Technician, IT Support Technician and Mobile Phone Technician.',
      },
      {
        category: 'BPO & Customer Support',
        roles:
          'Call Centre Agent, Customer Support Executive, Technical Support Representative, Data Entry Operator and Customer Relationship Manager.',
      },
      {
        category: 'Data, Security & Specialist Technology',
        roles:
          'Cybersecurity Specialist, Data Analyst, Data Scientist, Cloud Engineer, Artificial Intelligence / Machine Learning (AI/ML) Engineer, DevOps Engineer, Blockchain Developer, Internet of Things (IoT) Specialist, Business Analyst, ERP Consultant, IT Project Manager.',
      },
    ],
  },
  {
    id: 'administration-management',
    number: '24',
    title: 'Administration & Management',
    cardSummary:
      'Receptionists, accountants, document controllers, HR professionals, recruiters, business analysts and managers.',
    expandedIntro:
      'Administrative, finance, coordination and managerial professionals to support day-to-day operations and business growth.',
    roleGroups: [
      {
        category: 'Administration & Office Support',
        roles:
          'Office Boy, Office Girl, Messenger, Office Assistant, Clerk, Typist, Computer Operator, Data Entry Operator, Receptionist, Administrative Assistant, Secretary, Executive Secretary and Administration Executive.',
      },
      {
        category: 'Finance & Accounting',
        roles:
          'Chartered Accountant, Accountant, Auditor, Cashier, Financial Controller, Finance Manager.',
      },
      {
        category: 'Coordination & Control',
        roles: 'Document Controller, Payroll Specialist and Event Coordinator.',
      },
      {
        category: 'Management',
        roles:
          'Human Resources Manager, Administration Manager, Operations Manager, Project Manager, Sales and Marketing Manager, Public Relations Manager, HR Executive, Recruiter, Talent Acquisition Specialist, HR Business Partner, Business Development Executive, Business Analyst.',
      },
    ],
  },
  {
    id: 'banking-financial-services',
    number: '25',
    title: 'Banking & Financial Services',
    cardSummary:
      'Banking operations staff, relationship officers, credit analysts, compliance officers and customer service staff.',
    expandedIntro:
      'Customer service, operations, finance, sales and compliance professionals for banking and financial services.',
    roleGroups: [
      {
        category: 'Customer Service & Operations',
        roles:
          'Customer Service Officer, Bank Teller, Operations Assistant and Back Office Executive.',
      },
      {
        category: 'Sales & Relationship Support',
        roles: 'Banking Sales Executive, Relationship Officer and Client Service Associate.',
      },
      {
        category: 'Finance, Credit & Compliance',
        roles: 'Accountant, Credit Analyst, Compliance Officer and Know Your Customer (KYC) Analyst.',
      },
    ],
  },
];
