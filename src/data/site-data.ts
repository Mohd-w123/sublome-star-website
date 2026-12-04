export const SITE_INFO = {
  name: "Sublome Star Shipping Pvt. Ltd.",
  shortName: "Sublome Star",
  tagline: "Your Trusted Maritime & Integrated Logistics Partner.",
  email: "info@bluestraitsshipping.com",
  operationsEmail: "cs@bluestraitsshipping.com",
  complianceEmail: "compliance@sublomestar.com",
  phone: "+91 7700910245",
  headquarters: {
    city: "Mumbai",
    title: "Corporate Headquarters — Mumbai",
    address:
      "Office No. 214, 2nd Floor, Sahara Cargo Estate, Near JB Nagar Circle, Next to Cafe Coffee Day, Andheri (E), Mumbai 400099, India",
    hours: "Mon–Sat: 09:00 – 19:00 IST (24/7 Vessel & Port Ops Desk)",
  },
  offices: [
    {
      location: "Mumbai (HQ)",
      country: "India",
      role: "Corporate HQ & Chartering Desk",
      address:
        "Office No. 214, 2nd Floor, Sahara Cargo Estate, Near JB Nagar Circle, Next to Cafe Coffee Day, Andheri (E), Mumbai 400099",
      phone: "+91 7700910245",
      email: "info@bluestraitsshipping.com",
    },
    {
      location: "Nhava Sheva (JNPT)",
      country: "India",
      role: "Container Terminal & Bonded CFS Hub",
      address: "Plot 18, Dronagiri Warehousing Node, Uran, Raigad 400702",
      phone: "+91 22 4890 7420",
      email: "jnpt@sublomestar.com",
    },
    {
      location: "Mundra Port",
      country: "India",
      role: "Bulk, Break-Bulk & Dry Cargo Terminal",
      address: "Port User Building Annex, Adani Port SEZ, Mundra, Gujarat 370421",
      phone: "+91 28 3822 9110",
      email: "mundra@sublomestar.com",
    },
    {
      location: "Chennai",
      country: "India",
      role: "East Coast & Project Cargo Operations",
      address: "42 Rajaji Salai, Harbour Maritime Chambers, Chennai 600001",
      phone: "+91 44 2524 8830",
      email: "chennai@sublomestar.com",
    },
    {
      location: "Dubai (Jebel Ali)",
      country: "UAE",
      role: "Middle East & East Africa Transshipment Desk",
      address: "Office 312, JAFZA One, Jebel Ali Free Zone, Dubai, UAE",
      phone: "+971 4 881 5920",
      email: "dubai@sublomestar.com",
    },
    {
      location: "Singapore",
      country: "Singapore",
      role: "ASEAN Maritime & Vessel Agency Desk",
      address: "10 Anson Road, International Plaza, #18-04, Singapore 079903",
      phone: "+65 6224 9140",
      email: "singapore@sublomestar.com",
    },
  ],
  locationsList: [
    "Mumbai (HQ)",
    "Nhava Sheva (JNPT)",
    "Mundra",
    "Chennai",
    "Kandla",
    "Visakhapatnam",
    "Kolkata",
    "Dubai (Jebel Ali)",
    "Singapore",
    "Rotterdam",
  ],
  affiliations: [
    {
      code: "FIATA",
      name: "International Federation of Freight Forwarders Associations",
      description: "Recognized global standard for international freight forwarding & multimodal transport documentation.",
    },
    {
      code: "FFFAI",
      name: "Federation of Freight Forwarders' Associations in India",
      description: "Accredited customs brokerage and national freight forwarding compliance member.",
    },
    {
      code: "BIMCO",
      name: "Baltic and International Maritime Council",
      description: "Aligned with international charter party, bulk maritime, and ship agency standards.",
    },
    {
      code: "ISO 9001",
      name: "ISO 9001:2015 Quality Management",
      description: "Certified operational quality management across port agency, warehousing, and transport.",
    },
  ],
};

export const HOME_STATS = [
  { value: "2014", label: "Sublome Star Shipping Pvt. Ltd. was established with a maritime-first mandate" },
  { value: "45+", label: "Major seaports, ICDs, and cross-border logistics corridors served worldwide" },
  { value: "500+", label: "Vetted vessel operators, heavy-haul fleets, and customs partners globally" },
  { value: "24/7", label: "Our operations control desk monitors vessel movements and cargo 365 days a year" },
];

export const CAPABILITIES = [
  {
    id: "multimodal",
    title: "Multi-Modal Flexibility",
    description:
      "Seamless sea, rail, road, and air integration gives clients optimal routing, assured capacity, and end-to-end cargo traceability.",
    icon: "multimodal",
  },
  {
    id: "throughput",
    title: "250,000+ MT/Month",
    description:
      "Proven operational capacity to move bulk commodities, industrial metals, chemicals, and containerized freight across major trade lanes.",
    icon: "vessel",
  },
  {
    id: "collateral",
    title: "Cargo Security & Risk Care",
    description:
      "Trusted by exporters, importers, trade banks, and marine insurers to safeguard high-value cargo with rigorous chain-of-custody protocols.",
    icon: "shield",
  },
  {
    id: "storage",
    title: "350,000+ SQM Of Storage",
    description:
      "Strategic bonded and non-bonded warehouses near JNPT, Mundra, Chennai, and key inland depots for consolidation and rapid dispatch.",
    icon: "warehouse",
  },
  {
    id: "project",
    title: "Project Cargo Experts",
    description:
      "Dedicated engineering teams managing oversized, heavy-lift, and out-of-gauge (OOG) equipment from port discharge to project site.",
    icon: "crane",
  },
  {
    id: "ports",
    title: "Access to All Routes & Ports",
    description:
      "Direct carrier contracts and port agency coordination across Indian gateway ports, Middle East hubs, Europe, Africa, and Asia-Pacific.",
    icon: "globe",
  },
];

export const NAV_ITEMS = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Warehousing", href: "/warehousing" },
      { label: "International Freight Forwarding", href: "/freight-forwarding" },
      { label: "Transport Solutions", href: "/transport-solutions" },
      { label: "Customs Clearing & Consulting", href: "/customs-clearing-consulting" },
      { label: "Project Cargo", href: "/project-cargo" },
    ],
  },
  {
    label: "Commodities",
    href: "/commodities",
    children: [
      { label: "Soft Commodities", href: "/commodities#softCommodities" },
      { label: "Metals & Minerals", href: "/commodities#metalsMinerals" },
    ],
  },
  {
    label: "About Us",
    href: "/about-us",
    children: [
      { label: "Who We Are", href: "/about-us#whoWeAre" },
      { label: "Professional Affiliations", href: "/about-us#professionalAffiliations" },
    ],
  },
  { label: "News", href: "/news" },
];
