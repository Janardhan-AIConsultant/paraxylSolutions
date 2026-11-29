import type {
  CatalogServiceItem,
  FaqItem,
  HostingPlan,
  IndustryFilter,
  ProcessStep,
  ServiceCategory,
} from '../types/catalog';

export const MEDIA_ASSETS = {
  heroWorkspace: '/src/assets/images/hero_paraxyl_workspace_1795898203098.jpg',
  aiShowcase: '/src/assets/images/ai_catalog_showcase_1795898203217.jpg',
  aiPipelineGraphic: '/src/assets/images/ai_pipeline_graphic_1795927295689.jpg',
  cloudSecurityGraphic: '/src/assets/images/cloud_security_graphic_1795927296093.jpg',
  softwareEngineering: '/src/assets/images/custom_software_engineering_1795898203408.jpg',
  infrastructureHub: '/src/assets/images/infrastructure_security_hub_1795898203899.jpg',
} as const;

export const COMPANY_INFO = {
  name: 'Paraxyl',
  legalName: 'Paraxyl Solutions Pvt. Ltd.',
  foundedYear: 2013,
  tagline: 'Websites, AI automation, business software, networks and security built around your business.',
  address: 'Santha Bazar, Wood Nagar Colony, Chirala, Andhra Pradesh 523155',
  email: 'support@paraxyl.com',
  phoneDisplay: '+91 98857 19991',
  phoneHref: 'tel:+919885719991',
  whatsappHref: 'https://wa.me/919885719991',
  directionsHref:
    'https://www.google.com/maps/dir/?api=1&destination=Paraxyl%20Solutions%2C%20Santha%20Bazar%2C%20Wood%20Nagar%20Colony%2C%20Chirala%2C%20Andhra%20Pradesh%20523155',
  facebookHref: 'https://www.facebook.com/paraxylsolutions/',
} as const;

export const CATEGORY_TABS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Solutions' },
  { id: 'ai', label: 'AI & Automation' },
  { id: 'web', label: 'Web & Software' },
  { id: 'apps', label: 'Industry Apps' },
  { id: 'infrastructure', label: 'IT Infrastructure' },
  { id: 'hardware', label: 'Hardware & Security' },
];

export const INDUSTRY_OPTIONS: IndustryFilter[] = [
  'all',
  'Retail & Ecommerce',
  'Logistics',
  'Education',
  'Hospitality',
  'Healthcare & Clinics',
  'Enterprise Office',
];

export const PARAXYL_CATALOG: CatalogServiceItem[] = [
  // ============================================================================
  // NEW AI SERVICES CATALOG (8 Production-Ready AI Offerings)
  // ============================================================================
  {
    id: 'ai-whatsapp-support',
    title: 'AI WhatsApp & Web Support Assistants',
    category: 'ai',
    categoryLabel: 'AI & Automation',
    shortSummary:
      '24/7 multilingual conversational agents integrated with WhatsApp Business, website chat, and live order or fee lookup.',
    fullDescription:
      'Deploy a branded conversational assistant trained strictly on your catalogues, pricing, timetables, and store policies. Answers customer queries in English, Telugu, Hindi, and regional languages while escalating complex requests straight to your staff.',
    deliverables: [
      'Official WhatsApp Business API & web widget integration',
      'Live order status, fee balance, or room availability lookup',
      'Human handoff routing with full conversation transcript',
      'Monthly accuracy audit & knowledge base updates',
    ],
    outcomeSummary: 'Cuts routine enquiry response time from hours to under 5 seconds around the clock.',
    deliveryWindow: '2–3 Weeks',
    deliveryDaysEstimate: 18,
    deployment: 'Cloud & WhatsApp API',
    industries: ['Retail & Ecommerce', 'Education', 'Hospitality', 'Healthcare & Clinics'],
    icon: 'bot',
    featured: true,
    isNewAiOffering: true,
  },
  {
    id: 'ai-document-ocr-gst',
    title: 'AI Invoice, LR & Document Extraction',
    category: 'ai',
    categoryLabel: 'AI & Automation',
    shortSummary:
      'Automated scanning and structured data capture from supplier bills, LR consignment notes, and receipts into ERP ledgers.',
    fullDescription:
      'Eliminate manual data entry across purchase registers and transport bookings. Upload scanned PDFs or mobile photos of GST invoices, delivery challans, and waybills—our extraction pipeline validates GSTINs, line items, and totals before syncing with your billing software.',
    deliverables: [
      'GST invoice, LR note & receipt field extraction pipeline',
      'Automated HSN, GSTIN & duplicate bill validation checks',
      'Direct export to Paraxyl ERP, Tally XML, or CSV ledgers',
      'Human-in-the-loop review screen for low-confidence scans',
    ],
    outcomeSummary: 'Reduces manual voucher entry time by up to 80% for distributors and fleet operators.',
    deliveryWindow: '2–4 Weeks',
    deliveryDaysEstimate: 21,
    deployment: 'Cloud or On-Premise Server',
    industries: ['Logistics', 'Retail & Ecommerce', 'Enterprise Office'],
    icon: 'file-scan',
    featured: true,
    isNewAiOffering: true,
  },
  {
    id: 'ai-knowledge-rag',
    title: 'Private Company Knowledge Search (RAG)',
    category: 'ai',
    categoryLabel: 'AI & Automation',
    shortSummary:
      'Secure internal AI search engine indexed on your SOPs, contracts, product manuals, and institutional policies.',
    fullDescription:
      'Give staff instant, cited answers from thousands of internal PDFs, spreadsheets, and technical manuals without exposing proprietary business data to public training pools. Role-based permissions ensure each department sees only authorised records.',
    deliverables: [
      'Private vector index over PDFs, Docs & policy handbooks',
      'Inline source-page citations with every generated answer',
      'Role-based access permissions mapped to staff accounts',
      'Deployment on private cloud or local office server',
    ],
    outcomeSummary: 'Speeds up staff onboarding and policy lookups across multi-branch teams.',
    deliveryWindow: '2–3 Weeks',
    deliveryDaysEstimate: 18,
    deployment: 'Private Cloud / Local Server',
    industries: ['Enterprise Office', 'Education', 'Healthcare & Clinics'],
    icon: 'database-zap',
    isNewAiOffering: true,
  },
  {
    id: 'ai-inventory-forecasting',
    title: 'Predictive Inventory & Demand Forecasting',
    category: 'ai',
    categoryLabel: 'AI & Automation',
    shortSummary:
      'AI stock forecasting, reorder alerts, and seasonal margin insights built directly onto your sales and purchase history.',
    fullDescription:
      'Stop tying up working capital in slow-moving stock or losing sales to sudden stockouts. We model historical billing, festival seasonality, and supplier lead times to produce actionable weekly purchase recommendations.',
    deliverables: [
      'SKU-level 30/60/90-day demand & reorder point forecasts',
      'Slow-moving & dead-stock early warning reports',
      'Automated supplier reorder alerts via email or WhatsApp',
      'Dashboard integration inside existing ERP or ecommerce store',
    ],
    outcomeSummary: 'Helps traders and retailers balance stock availability while reducing excess holding cost.',
    deliveryWindow: '3–4 Weeks',
    deliveryDaysEstimate: 24,
    deployment: 'Web Dashboard & ERP Sync',
    industries: ['Retail & Ecommerce', 'Logistics', 'Hospitality'],
    icon: 'trending-up',
    featured: true,
    isNewAiOffering: true,
  },
  {
    id: 'ai-voice-receptionist',
    title: 'AI Voice & Appointment Receptionist',
    category: 'ai',
    categoryLabel: 'AI & Automation',
    shortSummary:
      'Automated inbound call and booking coordinator for clinics, hotels, schools, and service desks with instant calendar sync.',
    fullDescription:
      'Capture enquiries even after hours or during peak front-desk rushes. Handles appointment scheduling, room availability enquiries, service ticket creation, and automated SMS/WhatsApp confirmations.',
    deliverables: [
      'Natural voice & IVR call handling with regional clarity',
      'Real-time slot booking & rescheduling calendar sync',
      'Instant WhatsApp & SMS confirmation dispatches',
      'Call summary logs pushed straight to your CRM',
    ],
    outcomeSummary: 'Ensures zero missed patient, guest, or parent calls during peak hours.',
    deliveryWindow: '3 Weeks',
    deliveryDaysEstimate: 21,
    deployment: 'Cloud Telephony & CRM',
    industries: ['Healthcare & Clinics', 'Hospitality', 'Education'],
    icon: 'phone-call',
    isNewAiOffering: true,
  },
  {
    id: 'ai-vision-cctv',
    title: 'AI Vision Analytics for CCTV & Gate Access',
    category: 'ai',
    categoryLabel: 'AI & Automation',
    shortSummary:
      'Smart perimeter alerts, ANPR vehicle gate logging, and queue monitoring layered onto existing IP camera networks.',
    fullDescription:
      'Upgrade standard CCTV installations into proactive operational monitors. Detect after-hours perimeter entry, log fleet vehicle number plates at warehouse gates, and link gate events directly with attendance or dispatch records.',
    deliverables: [
      'Edge NVR / local GPU setup compatible with IP CCTV feeds',
      'Automatic number plate recognition (ANPR) gate logs',
      'After-hours zone intrusion & camera tamper alerts',
      'Direct integration with biometric & fleet trip modules',
    ],
    outcomeSummary: 'Turns passive security footage into real-time gate logs and instant alerts.',
    deliveryWindow: '2–3 Weeks',
    deliveryDaysEstimate: 17,
    deployment: 'On-Site Edge Server & NVR',
    industries: ['Logistics', 'Enterprise Office', 'Hospitality', 'Education'],
    icon: 'eye',
    isNewAiOffering: true,
  },
  {
    id: 'ai-ecommerce-seo',
    title: 'AI Product Cataloguing & SEO Enrichment',
    category: 'ai',
    categoryLabel: 'AI & Automation',
    shortSummary:
      'Automated product descriptions, structured Schema markup, and multilingual catalog indexing for ecommerce stores.',
    fullDescription:
      'Launch hundreds of SKUs faster with consistent technical specifications, clean search metadata, and high-converting product copy formatted for Google Shopping and organic search rankings.',
    deliverables: [
      'Batch SKU specification & clean description generation',
      'Automated JSON-LD Product schema & meta tag structuring',
      'Semantic search & smart filter tagging on your storefront',
      'Human editorial review workflow before publishing live',
    ],
    outcomeSummary: 'Accelerates large catalog launches from weeks to days with cleaner organic visibility.',
    deliveryWindow: '1–2 Weeks',
    deliveryDaysEstimate: 10,
    deployment: 'WooCommerce / Custom Store',
    industries: ['Retail & Ecommerce'],
    icon: 'sparkles',
    isNewAiOffering: true,
  },
  {
    id: 'ai-workflow-rpa',
    title: 'AI Workflow & Payment Reconciliation Agents',
    category: 'ai',
    categoryLabel: 'AI & Automation',
    shortSummary:
      'Automated daily sales summaries, overdue invoice reminders, and cross-system data sync between billing, sheets, and email.',
    fullDescription:
      'Connect disconnected spreadsheets, email orders, and billing ledgers with auditable AI automation agents. Generate morning owner briefings, reconcile bank statements against invoices, and dispatch polite payment follow-ups.',
    deliverables: [
      'Scheduled daily revenue, stock & outstanding dues digest',
      'Automated WhatsApp & email payment reminder sequences',
      'Bank statement to invoice matching & exception flagging',
      'Audit trail logs with manual approval checkpoints',
    ],
    outcomeSummary: 'Saves finance and operations leads 10+ hours of repetitive weekly reporting.',
    deliveryWindow: '2 Weeks',
    deliveryDaysEstimate: 14,
    deployment: 'Cloud / Office Server',
    industries: ['Enterprise Office', 'Logistics', 'Retail & Ecommerce'],
    icon: 'workflow',
    isNewAiOffering: true,
  },

  // ============================================================================
  // CORE WEB & SOFTWARE SERVICES (Scraped from paraxyl.com)
  // ============================================================================
  {
    id: 'web-custom-design',
    title: 'Custom Website Design',
    category: 'web',
    categoryLabel: 'Web & Software',
    shortSummary:
      'Websites designed from scratch to your requirements for businesses, schools, trusts, and professionals. Mobile-friendly, fast, and easy to update.',
    fullDescription:
      'No generic templates. We sit down with you, understand your business and customers, and design a responsive, SEO-ready website around your brand colours, content structure, and conversion goals—complete with an intuitive admin panel.',
    deliverables: [
      'Custom responsive UI built to your brand & colours',
      'Admin panel so your team can update content anytime',
      'On-page SEO structure, fast loading & SSL security',
      'Training, hosting setup & ongoing post-launch support',
    ],
    outcomeSummary: 'Built for higher search visibility and clear enquiry conversions on mobile and desktop.',
    deliveryWindow: '1–2 Weeks',
    deliveryDaysEstimate: 12,
    deployment: 'Web & Mobile Responsive',
    industries: ['Enterprise Office', 'Education', 'Healthcare & Clinics', 'Hospitality'],
    icon: 'globe',
    featured: true,
  },
  {
    id: 'web-ecommerce',
    title: 'Ecommerce Websites',
    category: 'web',
    categoryLabel: 'Web & Software',
    shortSummary:
      'Online stores with product catalogue, shopping cart, payment gateway, and order & stock management tailored to how you sell.',
    fullDescription:
      'Launch a reliable online storefront built around your inventory, shipping rules, and regional or national buyers. Includes UPI/card payment gateways, GST-ready invoices, customer order tracking, and mobile-first checkout.',
    deliverables: [
      'Filterable product catalogue with variants & pricing tiers',
      'Integrated UPI, card & netbanking payment gateways',
      'Order processing, shipping & live stock management',
      'Mobile-optimised checkout & automated order alerts',
    ],
    outcomeSummary: 'Turns browsers into buyers with friction-free mobile checkout and automated stock sync.',
    deliveryWindow: '2–3 Weeks',
    deliveryDaysEstimate: 18,
    deployment: 'Cloud Ecommerce Storefront',
    industries: ['Retail & Ecommerce'],
    icon: 'shopping-bag',
  },
  {
    id: 'web-applications',
    title: 'Custom Web Applications',
    category: 'web',
    categoryLabel: 'Web & Software',
    shortSummary:
      'Custom browser-based software for billing, inventory, CRM, booking, school, and office management with full team training.',
    fullDescription:
      'When off-the-shelf software forces your staff into awkward workarounds, we build custom browser applications tailored precisely to your approvals, bill formats, branch permissions, and reporting rules.',
    deliverables: [
      'Requirements discovery & documented workflow architecture',
      'Role-based multi-user access across office, tablet & mobile',
      'Custom PDF/thermal bill formats & branch analytics',
      'Staff training, cloud or local server deployment & support',
    ],
    outcomeSummary: 'Eliminates manual spreadsheets and matches 100% of your operational workflow.',
    deliveryWindow: '3–6 Weeks',
    deliveryDaysEstimate: 30,
    deployment: 'Cloud or On-Premise Server',
    industries: ['Enterprise Office', 'Logistics', 'Retail & Ecommerce', 'Healthcare & Clinics'],
    icon: 'app-window',
  },
  {
    id: 'web-domains-hosting',
    title: 'Domain Booking & cPanel Hosting',
    category: 'web',
    categoryLabel: 'Web & Software',
    shortSummary:
      'Domain registration (.com, .in, .co.in, .net, .org), reliable SSD hosting, business email, free SSL, and local setup support.',
    fullDescription:
      'Everything required to get your organisation online without hidden setup fees. We handle domain registration, DNS configuration, business email mailboxes (you@yourcompany.com), free SSL security, daily backups, and renewals.',
    deliverables: [
      'Domain booking across .com, .in, .co.in, .net & .org',
      'cPanel control panel with 1-click WordPress & app installs',
      'Professional business email with webmail & phone sync',
      'Free HTTPS SSL, firewall protection & automated backups',
    ],
    outcomeSummary: 'Managed end-to-end by one local team with zero surprise renewal headaches.',
    deliveryWindow: 'Same Day',
    deliveryDaysEstimate: 1,
    deployment: 'Managed cPanel Cloud',
    industries: ['Enterprise Office', 'Retail & Ecommerce', 'Education', 'Hospitality'],
    icon: 'server',
  },

  // ============================================================================
  // IT INFRASTRUCTURE & SUPPORT (Scraped from paraxyl.com)
  // ============================================================================
  {
    id: 'infra-server-install',
    title: 'Server Installation & Setup',
    category: 'infrastructure',
    categoryLabel: 'IT Infrastructure',
    shortSummary:
      'Planning, installation, and configuration of Windows and Linux servers: file, mail, web, database, backup, and domain servers.',
    fullDescription:
      'Keep your office data centralised, fast, and protected. Our engineers size, install, and harden Windows Server and Linux environments for Active Directory, Tally/ERP hosting, file sharing, automated backups, and local intranet apps.',
    deliverables: [
      'Hardware sizing, OS installation & RAID storage setup',
      'Active Directory, file sharing & permission policies',
      'Database, mail & local web application server hosting',
      'Automated local + offsite backup & recovery testing',
    ],
    outcomeSummary: 'Reliable central office servers engineered for uninterrupted multi-user access.',
    deliveryWindow: '3–5 Days',
    deliveryDaysEstimate: 4,
    deployment: 'On-Site & Remote Admin',
    industries: ['Enterprise Office', 'Education', 'Healthcare & Clinics', 'Logistics'],
    icon: 'server',
  },
  {
    id: 'infra-networking',
    title: 'Networking & Network Administration',
    category: 'infrastructure',
    categoryLabel: 'IT Infrastructure',
    shortSummary:
      'LAN, enterprise Wi-Fi, structured cabling, routers, switches, and firewalls with ongoing monitoring and troubleshooting.',
    fullDescription:
      'Eliminate dead Wi-Fi zones and network dropouts across offices, schools, hotels, and warehouses. We design and install clean structured cabling, VLAN segmentation, dual-ISP failover routers, and enterprise firewalls.',
    deliverables: [
      'Cat6 / fiber structured cabling & rack termination',
      'Managed switches, VLANs & seamless multi-floor Wi-Fi',
      'Firewall security rules & dual-broadband failover setup',
      'Ongoing network health monitoring & troubleshooting',
    ],
    outcomeSummary: 'Fast, secure, drop-free office and campus connectivity across every floor.',
    deliveryWindow: '2–5 Days',
    deliveryDaysEstimate: 3,
    deployment: 'On-Site Installation',
    industries: ['Enterprise Office', 'Education', 'Hospitality', 'Healthcare & Clinics'],
    icon: 'network',
  },
  {
    id: 'infra-support-amc',
    title: 'IT Support & Annual Maintenance (AMC)',
    category: 'infrastructure',
    categoryLabel: 'IT Infrastructure',
    shortSummary:
      'On-site and remote support for desktops, laptops, printers, software, and email with worry-free annual maintenance contracts.',
    fullDescription:
      'One dependable call when anything slows down or breaks. Our technicians provide scheduled preventive maintenance, OS & antivirus updates, printer/scanner troubleshooting, and priority on-site visits in and around Chirala plus remote support across India.',
    deliverables: [
      'Priority on-site visits & rapid remote troubleshooting',
      'Scheduled preventive checkups & system cleanups',
      'Email, printer, software & backup issue resolution',
      'Predictable annual AMC pricing with clear SLA response',
    ],
    outcomeSummary: 'Keeps staff productive with fast fixes and zero need for full-time IT payroll.',
    deliveryWindow: 'Same-Day Response',
    deliveryDaysEstimate: 1,
    deployment: 'On-Site (Chirala) & Remote',
    industries: ['Enterprise Office', 'Education', 'Healthcare & Clinics', 'Retail & Ecommerce'],
    icon: 'wrench',
  },

  // ============================================================================
  // HARDWARE & SECURITY SYSTEMS (Scraped from paraxyl.com)
  // ============================================================================
  {
    id: 'hw-computers-servers',
    title: 'Computers, Laptops & Servers',
    category: 'hardware',
    categoryLabel: 'Hardware & Security',
    shortSummary:
      'Sales of branded and custom-built desktops, laptops, servers, storage, and accessories, plus repairs, upgrades, and service.',
    fullDescription:
      'Get honest hardware recommendations matched to your actual workload—from reliable office workstations and billing counters to SSD/RAM upgrades and enterprise rack servers—backed by genuine warranty and local after-sales service.',
    deliverables: [
      'Branded & custom-configured desktops, laptops & workstations',
      'Business servers, NAS storage, UPS & office accessories',
      'SSD, RAM & component upgrades for existing machines',
      'Chip-level diagnostics, repairs & after-sales warranty support',
    ],
    outcomeSummary: 'Right-sized business hardware with transparent quotes and local service.',
    deliveryWindow: '1–3 Days',
    deliveryDaysEstimate: 2,
    deployment: 'Supply, Setup & Repair',
    industries: ['Enterprise Office', 'Education', 'Retail & Ecommerce', 'Healthcare & Clinics'],
    icon: 'laptop',
  },
  {
    id: 'hw-security-cctv',
    title: 'CCTV & Security Systems',
    category: 'hardware',
    categoryLabel: 'Hardware & Security',
    shortSummary:
      'HD/IP CCTV surveillance, video door phones, intruder and fire alarm systems, and smart door locks—sales, installation, and support.',
    fullDescription:
      'Protect shops, warehouses, schools, and offices with clean cabling, night-vision IP cameras, mobile remote viewing setup, NVR storage sizing, intruder/fire alarms, and smart access hardware.',
    deliverables: [
      'Site survey & blind-spot-free camera placement plan',
      'HD / IP CCTV cameras, NVR storage & mobile app viewing',
      'Video door phones, smart locks, fire & intruder alarms',
      'Ongoing camera maintenance, HDD replacement & AMC',
    ],
    outcomeSummary: 'Clear day-and-night site visibility from your phone and security desk.',
    deliveryWindow: '1–3 Days',
    deliveryDaysEstimate: 2,
    deployment: 'On-Site Installation & AMC',
    industries: ['Retail & Ecommerce', 'Logistics', 'Education', 'Hospitality', 'Enterprise Office'],
    icon: 'shield-check',
  },
  {
    id: 'hw-biometric-attendance',
    title: 'Biometric Attendance & Access Control',
    category: 'hardware',
    categoryLabel: 'Hardware & Security',
    shortSummary:
      'Fingerprint, face recognition, and RFID card attendance machines, biometric door access, and payroll-ready attendance reports.',
    fullDescription:
      'Automate staff check-ins and shift tracking for offices, schools, factories, and shops. We supply and mount biometric terminals, configure shift/leave rules in the attendance software, and provide ongoing service and AMC.',
    deliverables: [
      'Face recognition, fingerprint & RFID card terminals',
      'Electromagnetic door lock & access control wiring',
      'Shift rules, late-mark & monthly payroll attendance exports',
      'Device installation, staff enrolment & annual AMC',
    ],
    outcomeSummary: 'Accurate, proxy-proof staff attendance synced directly to monthly payroll.',
    deliveryWindow: '1–2 Days',
    deliveryDaysEstimate: 2,
    deployment: 'Hardware + Attendance Software',
    industries: ['Enterprise Office', 'Education', 'Healthcare & Clinics', 'Logistics'],
    icon: 'fingerprint',
  },

  // ============================================================================
  // PROVEN INDUSTRY APPLICATIONS (Scraped from paraxyl.com)
  // ============================================================================
  {
    id: 'app-logistics',
    title: 'Logistics Management Software',
    category: 'apps',
    categoryLabel: 'Industry Apps',
    shortSummary:
      'For transporters, couriers, and logistics firms: booking, LR / consignment notes, shipment tracking, vehicle trips, and freight billing.',
    fullDescription:
      'Built around real transport and parcel operations. Manage multi-branch bookings, print LR / consignment notes, track delivery status, assign drivers and vehicles, and reconcile freight billing and branch profitability.',
    deliverables: [
      'Booking desk, LR / consignment note generation & printing',
      'Live shipment tracking & proof-of-delivery updates',
      'Vehicle, driver, fuel & trip expense management',
      'Customer freight billing, GST reports & branch summaries',
    ],
    outcomeSummary: 'Gives multi-branch transporters real-time control over every consignment and trip.',
    deliveryWindow: '1–2 Weeks',
    deliveryDaysEstimate: 10,
    deployment: 'Cloud or Local Server',
    industries: ['Logistics'],
    icon: 'truck',
  },
  {
    id: 'app-school',
    title: 'School & College Management',
    category: 'apps',
    categoryLabel: 'Industry Apps',
    shortSummary:
      'For schools, colleges, and coaching institutes: admissions, student records, attendance, timetables, fee receipts, and report cards.',
    fullDescription:
      'Simplify academic and administrative records in one unified portal. Manage student admissions, daily attendance, automated fee receipts and dues reminders, exam marks entry, and printable progress report cards.',
    deliverables: [
      'Admissions, student profiles & class promotion records',
      'Daily attendance, staff allocation & class timetables',
      'Fee structure setup, instant receipts & pending dues alerts',
      'Exams, grading schedules & custom report card printing',
    ],
    outcomeSummary: 'Cuts fee reconciliation and exam report preparation time across every term.',
    deliveryWindow: '1–2 Weeks',
    deliveryDaysEstimate: 10,
    deployment: 'Web & Mobile Ready',
    industries: ['Education'],
    icon: 'graduation-cap',
  },
  {
    id: 'app-hotel',
    title: 'Hotel & Resort Management',
    category: 'apps',
    categoryLabel: 'Industry Apps',
    shortSummary:
      'For hotels, lodges, and resorts: room reservations, check-in / check-out, housekeeping, room service, and guest billing.',
    fullDescription:
      'Run front desk, housekeeping, and guest billing smoothly from a single browser dashboard. Track real-time room availability, handle group check-ins, add room service charges, and print GST-compliant checkout folios.',
    deliverables: [
      'Visual room calendar for reservations & walk-ins',
      'Fast guest check-in / check-out with ID capture',
      'Housekeeping status & room service order posting',
      'Guest folio billing, tax splits & daily occupancy reports',
    ],
    outcomeSummary: 'Eliminates double bookings and speeds up front-desk checkout.',
    deliveryWindow: '1–2 Weeks',
    deliveryDaysEstimate: 10,
    deployment: 'Cloud or On-Premise',
    industries: ['Hospitality'],
    icon: 'bed-double',
  },
  {
    id: 'app-erp-billing',
    title: 'ERP & GST Billing Software',
    category: 'apps',
    categoryLabel: 'Industry Apps',
    shortSummary:
      'For traders, distributors, and manufacturers: GST billing, inventory & stock control, purchases, sales, and customer/supplier ledgers.',
    fullDescription:
      'Tailored business accounting and inventory software engineered for Indian traders and manufacturers. Handle barcode/batch stock tracking, multi-rate GST invoicing, credit limits, and instant party ledgers.',
    deliverables: [
      'Custom GST tax invoices, e-way bill & credit note formats',
      'Real-time batch, godown & low-stock inventory control',
      'Purchase orders, sales registers & payment tracking',
      'Customer / supplier ledgers & CA-ready GST filing exports',
    ],
    outcomeSummary: 'Keeps stock counts, GST compliance, and party receivables accurate daily.',
    deliveryWindow: '1–2 Weeks',
    deliveryDaysEstimate: 12,
    deployment: 'Cloud or Local Server',
    industries: ['Retail & Ecommerce', 'Enterprise Office', 'Logistics'],
    icon: 'receipt',
  },
  {
    id: 'app-restaurant',
    title: 'Restaurant & Cafe Billing (POS)',
    category: 'apps',
    categoryLabel: 'Industry Apps',
    shortSummary:
      'For restaurants, cafes, bakeries, and food courts: table orders, KOT printing, fast counter & parcel billing, and daily stock reports.',
    fullDescription:
      'Built for peak dining rush. Take dine-in table orders, fire instant Kitchen Order Tickets (KOT) to kitchen printers, process quick takeaway/parcel bills, manage menu pricing, and review daily item-wise sales.',
    deliverables: [
      'Table layout view, split bills & dine-in order tracking',
      'Instant thermal KOT printing for kitchen & bar stations',
      'Fast counter POS & takeaway parcel billing shortcuts',
      'Menu modifiers, recipe stock deductions & daily sales close',
    ],
    outcomeSummary: 'Speeds up counter billing and eliminates missed kitchen order tickets.',
    deliveryWindow: '5–7 Days',
    deliveryDaysEstimate: 6,
    deployment: 'Desktop, Tablet & Thermal POS',
    industries: ['Hospitality', 'Retail & Ecommerce'],
    icon: 'utensils',
  },
  {
    id: 'app-agency',
    title: 'Agency & Service Operations Suite',
    category: 'apps',
    categoryLabel: 'Industry Apps',
    shortSummary:
      'For service, travel, manpower, and marketing agencies: client & lead management, job tracking, commissions, and staff invoicing.',
    fullDescription:
      'Organise every client enquiry, booking milestone, vendor commission, and staff deliverable in one workspace. Ideal for travel desks, staffing agencies, consultancies, and regional service teams.',
    deliverables: [
      'Lead pipeline, follow-up reminders & client profiles',
      'Order, booking & milestone job progress tracking',
      'Agent commission calculations & payment schedules',
      'Client invoicing, expense logs & staff productivity reports',
    ],
    outcomeSummary: 'Prevents lead drop-offs and tracks profitability per client job.',
    deliveryWindow: '1–2 Weeks',
    deliveryDaysEstimate: 10,
    deployment: 'Cloud Web Application',
    industries: ['Enterprise Office'],
    icon: 'briefcase',
  },
];

export const DOMAIN_TLDS = ['.com', '.in', '.co.in', '.net', '.org'] as const;

export const HOSTING_PLANS: HostingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    audience: 'Personal & small business sites',
    priceLabel: 'Ask for price',
    features: [
      '1 website hosted',
      '10 GB NVMe SSD storage',
      '5 business email accounts',
      'Free SSL certificate',
      'cPanel control panel',
    ],
    ctaLabel: 'Choose Starter',
  },
  {
    id: 'business',
    name: 'Business',
    audience: 'Growing businesses & organisations',
    priceLabel: 'Ask for price',
    popular: true,
    features: [
      '5 websites hosted',
      '50 GB NVMe SSD storage',
      '25 business email accounts',
      'Free SSL & daily backups',
      'Free domain for 1st year',
    ],
    ctaLabel: 'Choose Business',
  },
  {
    id: 'ecommerce',
    name: 'Ecommerce',
    audience: 'Online stores & custom web apps',
    priceLabel: 'Ask for price',
    features: [
      'Unlimited websites',
      '100 GB NVMe SSD storage',
      'Unlimited business email accounts',
      'Free SSL & daily automated backups',
      'Priority local support',
    ],
    ctaLabel: 'Choose Ecommerce',
  },
];

export const HOSTING_CAPABILITIES = [
  {
    title: 'cPanel Control Panel',
    description: 'Manage files, databases, business email, and domains from one straightforward dashboard.',
  },
  {
    title: 'Business Email',
    description: 'Professional you@yourcompany.com mailboxes with webmail and mobile phone sync.',
  },
  {
    title: 'Free SSL & Security',
    description: 'HTTPS padlock on every site, malware scanning, and active firewall protection.',
  },
  {
    title: 'One-Click Installs',
    description: 'Launch WordPress, WooCommerce, and web apps quickly with clean staging support.',
  },
  {
    title: 'Automated Backups',
    description: 'Regular scheduled backups so your website, emails, and databases can be restored fast.',
  },
  {
    title: 'Local Setup & Support',
    description: 'We configure your domain, hosting, DNS records, and mailboxes—and support you anytime.',
  },
];

export const CUSTOM_PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Requirement Discovery',
    description: 'We listen closely, map your existing staff workflow, and document exactly what you need.',
  },
  {
    number: '02',
    title: 'Design & Flow Approval',
    description: 'You review and approve the visual layout, bill formats, and screen flow before coding begins.',
  },
  {
    number: '03',
    title: 'Engineering & Testing',
    description: 'We build, test with real data, integrate AI or hardware endpoints, and share steady progress.',
  },
  {
    number: '04',
    title: 'Launch, Training & AMC',
    description: 'We deploy to cloud or your server, train your staff, and stay with you for long-term support.',
  },
];

export const WHY_PARAXYL_POINTS = [
  {
    title: 'One Team, End to End',
    description:
      'AI automation, websites, custom software, servers, networking, hardware, and CCTV—all delivered and maintained by one accountable partner.',
  },
  {
    title: 'Quick Local & Remote Response',
    description:
      'On-site technician visits in and around Chirala plus fast remote support across India so your operations keep moving.',
  },
  {
    title: 'Honest, Transparent Pricing',
    description:
      'Clear, itemised quotes matched to your scope with zero hidden charges and zero surprise setup fees.',
  },
  {
    title: 'Built to Last Since 2013',
    description:
      'Well-documented software, reliable branded hardware, and clean cabling engineered for years of daily use.',
  },
];

export const PARAXYL_FAQS: FaqItem[] = [
  {
    id: 'faq-ai-integration',
    topic: 'AI & Automation',
    question: 'How does your AI services catalog integrate with our existing ERP, billing, or WhatsApp?',
    answer:
      'We connect our AI WhatsApp assistants, GST invoice OCR extraction, and demand forecasting modules directly with your existing Paraxyl web apps, Tally/ERP exports, or WhatsApp Business API—so staff keep working in familiar screens without switching platforms.',
  },
  {
    id: 'faq-ai-privacy',
    topic: 'AI & Automation',
    question: 'Is our company data kept private when using AI Knowledge Search or Document Extraction?',
    answer:
      'Yes. Your invoices, SOPs, and customer records are isolated to your tenant or deployed on your own office server. We never use client business data to train public AI models.',
  },
  {
    id: 'faq-website-cost',
    topic: 'Web & Software',
    question: 'How much does a custom website or ecommerce website cost?',
    answer:
      'The investment depends on page count, payment/shipping integrations, and custom workflows. A streamlined business website costs significantly less than a full ecommerce store or bespoke web app. Share your brief and we will send an itemised quote within 24 hours.',
  },
  {
    id: 'faq-custom-apps',
    topic: 'Web & Software',
    question: 'Can you customise school, hotel, restaurant billing, or ERP software for our workflow?',
    answer:
      'Yes. Our logistics, school, hotel, ERP & GST billing, restaurant POS, and agency applications are all tailored to your reports, tax rules, and receipt formats—and we also build completely custom software from scratch.',
  },
  {
    id: 'faq-domains-hosting',
    topic: 'Domains & Hosting',
    question: 'Do you provide domain registration, business email, and web hosting?',
    answer:
      'Yes. We register .com, .in, .co.in, .net, and .org domains and provide SSD cPanel hosting with business email mailboxes, free SSL, and automated backups. We configure your DNS and email on your devices for you.',
  },
  {
    id: 'faq-infra-cctv',
    topic: 'IT & Hardware',
    question: 'Do you install servers, LAN/Wi-Fi networks, CCTV, and biometric attendance on site?',
    answer:
      'Yes. Our engineers visit your office, school, warehouse, shop, or clinic to install Windows/Linux servers, structured cabling, CCTV surveillance, biometric attendance machines, and door access hardware, backed by ongoing AMC.',
  },
  {
    id: 'faq-coverage',
    topic: 'IT & Hardware',
    question: 'Which locations do you serve?',
    answer:
      'Paraxyl Solutions Pvt. Ltd. is headquartered in Chirala, Andhra Pradesh, providing on-site IT, networking, hardware, and security installations locally—while delivering AI automation, websites, custom web apps, and hosting for clients across India and worldwide.',
  },
  {
    id: 'faq-amc',
    topic: 'IT & Hardware',
    question: 'Do you provide training and support after delivery?',
    answer:
      'Yes. Every website, AI tool, software application, and hardware setup includes hands-on staff training and post-launch support, with optional Annual Maintenance Contracts (AMC) for complete peace of mind.',
  },
];

export const PARAXYL_TESTIMONIALS = [
  {
    id: 'test-logistics-ai',
    quote:
      'Before working with Paraxyl, our branch clerks spent over three hours every evening manually keying consignment notes and supplier bills. Combining their Logistics Management app with AI Invoice & LR Extraction cut entry errors almost to zero and gave us live branch billing every night.',
    authorName: 'Srinivasa Rao Kotha',
    authorRole: 'Managing Partner',
    organization: 'Coastal Freight & Parcel Carriers',
    location: 'Chirala, Andhra Pradesh',
    serviceUsed: 'AI Invoice, LR & Document Extraction',
    outcomeMetric: '75% faster',
    outcomeContext: 'Daily consignment & freight voucher entry across 4 branches',
  },
  {
    id: 'test-school-whatsapp',
    quote:
      'Parents used to call our front desk repeatedly for fee due dates, exam schedules, and admission forms. Paraxyl customised our School Management portal and connected a bilingual WhatsApp AI assistant—now 80% of routine parent queries are resolved automatically in seconds.',
    authorName: 'Padmavathi Devi N.',
    authorRole: 'Principal & Correspondent',
    organization: 'Vidya Niketan High School',
    location: 'Bapatla, Andhra Pradesh',
    serviceUsed: 'AI WhatsApp & Web Support Assistants',
    outcomeMetric: '4x fewer',
    outcomeContext: 'Routine front-desk phone interruptions during admission season',
  },
  {
    id: 'test-erp-forecasting',
    quote:
      'We needed GST billing software that matched our wholesale textile ledgers without forcing our accountants to learn complicated menus. Paraxyl built our ERP and added predictive reorder alerts—we cleared slow-moving stock and freed working capital within one quarter.',
    authorName: 'Venkateswara Gupta M.',
    authorRole: 'Director',
    organization: 'Sri Lakshmi Handloom & Textile Traders',
    location: 'Chirala, Andhra Pradesh',
    serviceUsed: 'ERP & GST Billing Software',
    outcomeMetric: '22% lower',
    outcomeContext: 'Dead-stock carrying cost within 90 days of deployment',
  },
  {
    id: 'test-hotel-infra',
    quote:
      'Rather than coordinating separate vendors for property software, Wi-Fi cabling, CCTV, and biometric staff attendance, Paraxyl handled everything under one contract. Guest check-in takes under two minutes and our multi-floor network has run without a single outage.',
    authorName: 'Karthik Reddy V.',
    authorRole: 'Operations Manager',
    organization: 'Bayview Residency & Suites',
    location: 'Ongole, Andhra Pradesh',
    serviceUsed: 'Hotel & Resort Management',
    outcomeMetric: '1 partner',
    outcomeContext: 'Unified PMS, enterprise Wi-Fi, 32-camera CCTV & biometric AMC',
  },
  {
    id: 'test-ecommerce-seo',
    quote:
      'Our previous template store was slow on mobile and hard to update. Paraxyl redesigned our custom ecommerce website, set up UPI checkout, and structured our product catalog for Google search—organic store enquiries doubled in four months.',
    authorName: 'Anitha Chowdary P.',
    authorRole: 'Founder',
    organization: 'Natura Spice & Pantry Exports',
    location: 'Guntur, Andhra Pradesh',
    serviceUsed: 'Ecommerce Websites',
    outcomeMetric: '+115% growth',
    outcomeContext: 'Organic search traffic and completed mobile orders in 4 months',
  },
];

