export interface NavItem {
  label: string;
  href: string;
}

export interface ClientVenue {
  name: string;
  category: string;
}

export interface FeatureItem {
  id: string;
  icon:
  | "calendar"
  | "utensils"
  | "receipt"
  | "users"
  | "chart"
  | "bell";
  title: string;
  description: string;
  highlight: string;
  anchorHref: string;
  spanWide?: boolean;
  miniStats?: string[];
}

export interface ShowcaseTab {
  id: string;
  label: string;
  badge: string;
  title: string;
  description: string;
  bullets: string[];
  /** Replace these image paths in `public/images/` with your actual software screenshots */
  imageSrc: string;
  imageAlt: string;
  metricLabel: string;
  metricValue: string;
}

export interface WorkflowStep {
  step: string;
  title: string;
  description: string;
  tag: string;
}

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
  sublabel: string;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  venue: string;
  rating: number;
}

export interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  monthlyPrice: string;
  annualPrice: string;
  popular?: boolean;
  features: string[];
  ctaLabel: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE_CONFIG = {
  name: "Eventra",
  productTitle: "Banquet Management System",
  fullTitle: "Eventra — Banquet Management System",
  shortName: "Eventra",
  tagline: "Modern Banquet Hall, Marquee & Event Management Software",
  /** Replace `public/images/brand-logo.png` when your Eventra logo is ready */
  logoSrc: "/images/brand-logo.png",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://eventra-ten-alpha.vercel.app",
  email: "hello@eventrabms.com",
  phone: "+92 300 1234567",
  phoneHref: "tel:+923001234567",
  whatsappHref: "https://wa.me/923001234567",
  location: "Powering 40+ Premier Banquets & Marquees Nationwide",
  copyrightYear: "2026",
} as const;

export const NAV_LINKS: NavItem[] = [
  { label: "Overview", href: "#overview" },
  { label: "Clients", href: "#clients" },
  { label: "Features", href: "#features" },
  { label: "Software", href: "#showcase" },
  { label: "Workflow", href: "#workflow" },
  { label: "Get Started", href: "#cta-banner" },
  { label: "FAQ", href: "#faq" },
];

export const HERO_DATA = {
  badge: "Eventra BMS • Trusted by 40+ Banquet Venues",
  headlineStart: "Smart Bookings, Catering &",
  headlineAccent: "Billing for Modern Banquets",
  description:
    "Eventra transforms how banquet halls, marquees, and lawns operate. Replace paper registers with conflict-free scheduling, per-head menu quotes, and automated advance tracking.",
  primaryCta: { label: "Get Started Now", href: "#contact" },
  secondaryCta: { label: "Explore Software Tour", href: "#showcase" },
  heroImage: {
    src: "/images/software-dashboard.png",
    alt: "Eventra Banquet Management System live day-wise dashboard showing active functions, collections, vendor payments, and distribution",
  },
  highlights: [
    "Zero Double-Bookings",
    "Instant Per-Head Quotes",
    "Automated Payment Ledger",
  ],
  quickMetrics: [
    { value: "40+", label: "Active Venues" },
    { value: "18,500+", label: "Events Managed" },
    { value: "99.9%", label: "Billing Accuracy" },
  ],
};

export const CLIENT_VENUES: ClientVenue[] = [
  { name: "Hilltop Banquet", category: "Banquet Hall" },
  { name: "Courtyard Marquee", category: "Marquee" },
  { name: "Royal Sangam Banquet", category: "Banquet Hall" },
  { name: "Saffron Banquet", category: "Banquet Hall" },
  { name: "Maqbool Banquet", category: "Banquet Hall" },
  { name: "H M", category: "Banquet Partner" },
  { name: "F S", category: "Banquet Partner" },
  { name: "Dolee Banquet", category: "Banquet Hall" },
  { name: "City Banquet", category: "Banquet Hall" },
  { name: "Alfalah Banquet", category: "Banquet Hall" },
  { name: "The Venue Banquet", category: "Banquet Hall" },
  { name: "Concord Banquet", category: "Banquet Hall" },
  { name: "Precious Banquet", category: "Banquet Hall" },
  { name: "Amber Banquet", category: "Banquet Hall" },
  { name: "Paras Banquet", category: "Banquet Hall" },
  { name: "Bella Vista Banquet", category: "Banquet Hall" },
  { name: "HB Group Area 51 Event Area", category: "Event Area" },
  { name: "Syed Banquet", category: "Banquet Hall" },
  { name: "Arsha-e-Syed Banquet", category: "Banquet Hall" },
  { name: "Roses Banquet", category: "Banquet Hall" },
  { name: "Jhumar Banquet", category: "Banquet Hall" },
  { name: "Grand Sapphire Banquet", category: "Banquet Hall" },
  { name: "Grand Empire", category: "Event Venue" },
  { name: "Sapphire Banquet", category: "Banquet Hall" },
  { name: "Roop Banquet", category: "Banquet Hall" },
  { name: "Crystal Banquet", category: "Banquet Hall" },
  { name: "Royal Court Banquet", category: "Banquet Hall" },
  { name: "De Grand Banquet", category: "Banquet Hall" },
  { name: "Victoria Banquet", category: "Banquet Hall" },
  { name: "Area 51 Banquet", category: "Banquet Hall" },
  { name: "Area 51 Marquee", category: "Marquee" },
  { name: "Glamour Banquet", category: "Banquet Hall" },
  { name: "Sky Deck Banquet", category: "Banquet Hall" },
  { name: "Orient Banquet", category: "Banquet Hall" },
  { name: "Faran Club Lawn", category: "Club Lawn" },
  { name: "Faran Club Banquet", category: "Club Banquet" },
  { name: "Casablanca Banquet", category: "Banquet Hall" },
  { name: "Heaven Banquet", category: "Banquet Hall" },
  { name: "Adamjee Banquet", category: "Banquet Hall" },
  { name: "The Eight Marquee", category: "Marquee" },
  { name: "Prince Banquet", category: "Banquet Hall" },
  { name: "Radiance Banquet", category: "Banquet Hall" },
  { name: "Celebration Banquet", category: "Banquet Hall" },
  { name: "Aroma Banquet", category: "Banquet Hall" },
  { name: "Bellagio Banquet", category: "Banquet Hall" },
  { name: "Al Mehmil Banquet", category: "Banquet Hall" },
  { name: "Gloriosa Banquet", category: "Banquet Hall" },
  { name: "Meadows Banquet", category: "Banquet Hall" },
];

export const FEATURES_DATA: FeatureItem[] = [
  {
    id: "calendar",
    icon: "calendar",
    title: "Multi-Hall Booking Calendar",
    description:
      "Check slot availability across mornings, evenings, lawns, and partitioned marquees in real time with automatic conflict locks so two bookings never overlap.",
    highlight: "Conflict-Free Slots",
    anchorHref: "#showcase",
    spanWide: true,
    miniStats: ["Day & Night Shifts", "Tentative Hold Expiry", "Instant Hall Merging"],
  },
  {
    id: "catering",
    icon: "utensils",
    title: "Catering & Per-Head Menu Builder",
    description:
      "Build customizable wedding and corporate packages, calculate per-head rates, manage live BBQ/dessert stations, and print kitchen prep sheets in one click.",
    highlight: "Smart Kitchen Sheets",
    anchorHref: "#showcase",
    spanWide: true,
    miniStats: ["Dynamic Guest Count", "Menu Tiers", "Auto Kitchen KOT"],
  },
  {
    id: "billing",
    icon: "receipt",
    title: "Automated Invoicing & Advances",
    description:
      "Generate branded quotations, track token money, installment schedules, taxes, and final settlements accurately.",
    highlight: "1-Click PDF Receipts",
    anchorHref: "#showcase",
  },
  {
    id: "vendors",
    icon: "users",
    title: "Stage, Decor & Vendor Tracking",
    description:
      "Assign florists, lighting teams, sound, and floor supervisors to every event so day-of execution runs cleanly.",
    highlight: "Event Checklists",
    anchorHref: "#workflow",
  },
  {
    id: "analytics",
    icon: "chart",
    title: "Owner Profit & Occupancy Reports",
    description:
      "Monitor hall utilization, peak wedding seasons, pending receivables, and net event profitability from anywhere.",
    highlight: "Live Analytics",
    anchorHref: "#showcase",
  },
  {
    id: "alerts",
    icon: "bell",
    title: "WhatsApp & SMS Payment Reminders",
    description:
      "Send automated booking confirmations, installment due alerts, and schedule updates directly to clients and staff.",
    highlight: "Instant Alerts",
    anchorHref: "#contact",
  },
];

export const SHOWCASE_TABS: ShowcaseTab[] = [
  {
    id: "dashboard",
    label: "Live Dashboard",
    badge: "Day-Wise Overview",
    title: "Functions, Collections, Vendor Bills & Distribution",
    description:
      "See today's active functions, new bookings, cash collections, refunds, vendor payments, and partner distributions on one unified command dashboard.",
    bullets: [
      "Daily Function invoice, advance & due breakdown",
      "Real-time Collection, Refund & Vendor Payment tracking",
      "1-click Print Section and Export to CSV for owners",
    ],
    imageSrc: "/images/software-dashboard.png",
    imageAlt: "Eventra Banquet Management System day-wise executive dashboard showing functions, collections, and vendor payments",
    metricLabel: "Owner Visibility",
    metricValue: "100% Real-Time",
  },
  {
    id: "calendar",
    label: "Booking Calendar",
    badge: "Month-Wise Slots",
    title: "Visual Month-Wise Hall & Timing Availability",
    description:
      "Filter by All Dates, Month-Wise, Lawn, or Timing (Day/Evening). See Booked, Un-Booked, Tentative, and Inquiry counts at a glance and add bookings directly from any date cell.",
    bullets: [
      "Live Booked, Un-Booked, Tentative & Inquiry counters",
      "Direct Add New Booking action inside open date slots",
      "Zero double-booking across evening and daytime shifts",
    ],
    imageSrc: "/images/software-calendar.png",
    imageAlt: "Eventra Banquet Management System month-wise booking calendar with slot availability",
    metricLabel: "Double Bookings",
    metricValue: "0% Guaranteed",
  },
  {
    id: "booking-form",
    label: "Booking & Packages",
    badge: "Event Setup",
    title: "Complete Event Booking, Catering & Add-On Billing",
    description:
      "Capture Order Date, Function Date, Lawn & Timing, Receipt/GRN numbers, and granular Includes/Excludes (Decoration, Catering, BBQ, Dance Floor, Theme Linen & Taxes).",
    bullets: [
      "Built-in Includes & Excludes toggle for every service item",
      "Automatic receipt, GRN & extra guest charge tracking",
      "Standardized setup & function-type workflows",
    ],
    imageSrc: "/images/software-booking-form.png",
    imageAlt: "Eventra Banquet Management System booking and event package configuration form",
    metricLabel: "Booking Speed",
    metricValue: "3.5x Faster",
  },
  {
    id: "booking-ledger",
    label: "Billing & Receipts",
    badge: "Payment Ledger",
    title: "Complete Booking List, Advances & Receipt Ledger",
    description:
      "Track every event's Invoice Amount, Advance, Partial, Full, and Due Balance alongside itemized service Receipt Summaries and staff attribution.",
    bullets: [
      "Nested Receipt & Refund summaries per event booking",
      "Guest count, GRN, timing & staff creator audit trail",
      "Filter by date range, hall, timing & booked-by staff",
    ],
    imageSrc: "/images/software-booking-ledger.png",
    imageAlt: "Eventra Banquet Management System booking list and itemized receipt billing ledger",
    metricLabel: "Billing Accuracy",
    metricValue: "100% Audited",
  },
  {
    id: "yearly-dashboard",
    label: "Yearly Revenue",
    badge: "Annual Finance",
    title: "12-Month Function Counts, Orders & Revenue Totals",
    description:
      "Compare monthly function dates, order dates, cash collections, and refunds across the entire year with lawn-wise filtering and instant CSV export.",
    bullets: [
      "Side-by-side Function Date, Order Date & Collection tables",
      "Instant year-over-year hall revenue monitoring",
      "Print-ready summaries and CSV accounting exports",
    ],
    imageSrc: "/images/software-yearly-dashboard.png",
    imageAlt: "Eventra Banquet Management System yearly revenue and collections dashboard",
    metricLabel: "Financial Clarity",
    metricValue: "12-Month View",
  },
  {
    id: "yearly-report",
    label: "Yearly Occupancy",
    badge: "365-Day Matrix",
    title: "Annual 12-Month × 31-Day Hall Occupancy Report",
    description:
      "Inspect your entire year's hall utilization across all 12 months and 31 days in a single printable matrix — spot peak seasons and open dates immediately.",
    bullets: [
      "Full Jan–Dec daily booking matrix with monthly totals",
      "Filter by Function Date or Order Date across halls",
      "Instant Print and Export to CSV for audit reviews",
    ],
    imageSrc: "/images/software-yearly-report.png",
    imageAlt: "Eventra Banquet Management System yearly 12-month event calendar status report",
    metricLabel: "Annual Visibility",
    metricValue: "365 Days",
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: "01",
    title: "Capture Inquiry & Lock Date",
    description:
      "Check instant hall availability during a client call or walk-in tour, reserve a tentative hold, and send a branded quote in under 2 minutes.",
    tag: "Front Desk",
  },
  {
    step: "02",
    title: "Finalize Menu, Decor & Advances",
    description:
      "Confirm per-head catering selections, stage themes, and installment milestones with automatic WhatsApp/SMS payment receipts.",
    tag: "Operations & Accounts",
  },
  {
    step: "03",
    title: "Execute Event & Close Settlement",
    description:
      "Print kitchen prep sheets and floor checklists on event day, reconcile final guest counts, and close balances cleanly.",
    tag: "Event Day & Audit",
  },
];

export const STATS_DATA: StatItem[] = [
  {
    value: 40,
    suffix: "+",
    label: "Trusted Banquet Venues",
    sublabel: "Across banquets, marquees & lawns",
  },
  {
    value: 18500,
    suffix: "+",
    label: "Events Successfully Managed",
    sublabel: "Weddings, Walimas & Corporate Galas",
  },
  {
    value: 100,
    suffix: "%",
    label: "Conflict-Free Scheduling",
    sublabel: "Zero double-booked hall dates",
  },
  {
    value: 45,
    suffix: "%",
    label: "Faster Payment Recovery",
    sublabel: "Automated installment reminders",
  },
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    quote:
      "Before Eventra BMS, managing peak wedding weekends across our halls was stressful. Now our front desk checks availability, locks advances, and prints kitchen sheets in seconds.",
    author: "Tariq Mahmood",
    role: "Managing Director",
    venue: "Hilltop Banquet",
    rating: 5,
  },
  {
    quote:
      "Our accounts and catering teams finally work from one live screen. Per-head calculations, extra guest adjustments, and pending installments are 100% transparent.",
    author: "Salman Qureshi",
    role: "Operations Head",
    venue: "Courtyard Marquee",
    rating: 5,
  },
  {
    quote:
      "Switching from manual registers to Eventra helped us scale to 40+ bookings a month per hall with zero scheduling mistakes and instant owner revenue reports.",
    author: "Ayesha Siddiqui",
    role: "General Manager",
    venue: "Grand Emerald Hall",
    rating: 5,
  },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "starter",
    name: "Single Venue",
    tagline: "Ideal for boutique banquet halls & lawns",
    monthlyPrice: "$79",
    annualPrice: "$64",
    features: [
      "Up to 2 Banquet Halls / Lawns",
      "Unlimited Event Bookings & Quotations",
      "Per-Head Menu & Package Builder",
      "Advance & Installment Ledger",
      "5 Staff User Accounts",
    ],
    ctaLabel: "Start With Single Venue",
  },
  {
    id: "growth",
    name: "Marquee Pro",
    tagline: "Most popular for busy multi-hall banquets & marquees",
    monthlyPrice: "$149",
    annualPrice: "$119",
    popular: true,
    features: [
      "Up to 6 Halls / Partitioned Marquees",
      "Kitchen Prep & Vendor Checklists",
      "WhatsApp & SMS Payment Reminders",
      "Owner Profit & Expense Analytics",
      "Unlimited Staff Roles & Audit Logs",
    ],
    ctaLabel: "Book Marquee Pro Demo",
  },
  {
    id: "enterprise",
    name: "Hospitality Group",
    tagline: "Multi-branch control for large event chains",
    monthlyPrice: "Custom",
    annualPrice: "Custom",
    features: [
      "Unlimited Venues & City Branches",
      "Centralized Executive Reporting",
      "Custom ERP / Accounting Integration",
      "Dedicated Onboarding & Staff Training",
      "Priority 24/7 Support SLA",
    ],
    ctaLabel: "Contact Sales Team",
  },
];

export const FAQ_DATA: FaqItem[] = [
  {
    question: "Can Eventra handle multiple halls or partitioned marquees?",
    answer:
      "Yes. You can configure unlimited halls, lawns, or partitionable marquee sections with separate capacities and shifts (Day/Night), and the calendar prevents overlapping bookings automatically.",
  },
  {
    question: "Can we replace dummy menus and pricing with our own banquet packages?",
    answer:
      "Absolutely. Every dish, per-head tier, stage package, sound/lighting add-on, and tax rule is 100% customizable to match your venue's exact rate card.",
  },
  {
    question: "How long does it take to train our front-desk and accounts staff?",
    answer:
      "Most banquet teams go live within 48 hours. We provide guided onboarding, data import from your existing registers, and staff training.",
  },
  {
    question: "Does it work on laptops, tablets, and mobile phones for owners?",
    answer:
      "Yes. Eventra Banquet Management System is cloud-ready and mobile-responsive so owners can check daily bookings, cash collection, and hall occupancy from anywhere.",
  },
  {
    question: "Can we track partial advances, token money, and final event-night payments?",
    answer:
      "Yes. Each booking maintains a complete payment timeline — token, second installment, final balance, and security deposit — with printable receipts and automated reminders.",
  },
];
