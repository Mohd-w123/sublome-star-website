export interface ServiceDetail {
  slug: string;
  href: string;
  title: string;
  heroTitle: string;
  shortDescription: string;
  image: string;
  subtitle: string;
  intro: string;
  highlights: string[];
  whyChoose: {
    title: string;
    description: string;
  }[];
  sections: {
    title: string;
    description: string;
  }[];
  ctaHeading: string;
  ctaText: string;
}

export const SERVICES: ServiceDetail[] = [
  {
    slug: "warehousing",
    href: "/warehousing",
    title: "Warehousing",
    heroTitle: "Strategic Bonded & Port-Side Warehousing Solutions",
    shortDescription:
      "We operate a network of bonded and domestic warehouses strategically positioned near major gateway ports to streamline consolidation, storage, and distribution.",
    image: "/images/service-warehousing.jpg",
    subtitle: "Secure, Scalable Storage & Inventory Control",
    intro:
      "Sublome Star Shipping Pvt. Ltd. provides modern bonded warehouses, Container Freight Stations (CFS), and port-adjacent distribution hubs engineered for containerized freight, palletized cargo, bulk commodities, and sensitive industrial goods.",
    highlights: [
      "Customs-bonded & free-trade warehousing near JNPT, Mundra, and Chennai",
      "Container stuffing, de-stuffing, palletization, and shrink-wrapping",
      "24/7 CCTV surveillance, weighbridge verification, and WMS barcode tracking",
      "Cross-docking and just-in-time inland dispatch synchronization",
      "Dedicated segregation bays for soft commodities, metals, and hazardous IMO classes",
      "Independent collateral monitoring & stock audit reporting for trade finance",
    ],
    whyChoose: [
      {
        title: "Port-Adjacent Turnaround",
        description:
          "Proximity to deep-water berths cuts container detention and demurrage exposure while accelerating customs examination.",
      },
      {
        title: "Real-Time Inventory Visibility",
        description:
          "Lot-level stock reporting, moisture and weight checks, and instant dispatch notifications keep your supply chain predictable.",
      },
      {
        title: "Flexible Capacity Scaling",
        description:
          "Expand or contract storage footprints seamlessly around seasonal harvests, vessel arrivals, and project schedules.",
      },
    ],
    sections: [
      {
        title: "Value-Added Cargo Handling & Conditioning",
        description:
          "Beyond storage, our warehouse teams handle re-bagging, labeling, fumigation coordination, container lashing, and quality sampling prior to export gate-in.",
      },
      {
        title: "Integrated Port-to-Warehouse Shuttle",
        description:
          "Our dedicated container trailers shuttle cargo directly from port terminals into bonded custody under electronic seal tracking.",
      },
    ],
    ctaHeading: "Need reliable port-side warehousing?",
    ctaText: "Speak with our warehousing team to reserve bonded or domestic capacity near your target port.",
  },
  {
    slug: "freight-forwarding",
    href: "/freight-forwarding",
    title: "International Freight Forwarding",
    heroTitle: "Global Sea & Air Freight Forwarding Across Major Trade Lanes",
    shortDescription:
      "Sublome Star Shipping delivers dependable FCL, LCL, break-bulk, and air freight forwarding connecting Indian and international ports with predictable transit times.",
    image: "/images/service-freight.jpg",
    subtitle: "Ocean, Air & Multimodal Carrier Execution",
    intro:
      "With tier-one carrier allocations across major shipping lines and cargo airlines, Sublome Star Shipping Pvt. Ltd. designs cost-effective, schedule-reliable international freight solutions from origin factory floor to destination port or door.",
    highlights: [
      "Full Container Load (FCL) & Less-than-Container Load (LCL) weekly consolidations",
      "Reefer, open-top, flat-rack, and ISO tank container availability",
      "Bulk & break-bulk vessel chartering and part-charter coordination",
      "Priority air freight for time-critical spares, pharmaceuticals, and electronics",
      "Electronic Bill of Lading (eBL) & end-to-end milestone tracking",
      "Door-to-door Incoterms execution (EXW, FOB, CIF, DAP, DDP)",
    ],
    whyChoose: [
      {
        title: "Direct Carrier Allocations",
        description:
          "Long-standing agreements with premier container lines secure space and competitive freight rates even during peak sailing seasons.",
      },
      {
        title: "Proactive Exception Management",
        description:
          "Our ocean desk monitors vessel schedules, port congestion, and transshipment connections continuously to prevent costly delays.",
      },
      {
        title: "Single Point of Accountability",
        description:
          "One dedicated freight coordinator manages booking, documentation, export customs, ocean leg, and destination delivery.",
      },
    ],
    sections: [
      {
        title: "Specialized Container & Charter Capabilities",
        description:
          "Whether shipping standard 20ft/40ft dry boxes or chartering geared handymax vessels for bulk minerals and steel, our chartering and forwarding desks match equipment to cargo profile.",
      },
      {
        title: "Global Agency Network",
        description:
          "Through trusted port partners across the Middle East, Europe, Africa, Southeast Asia, and the Americas, we execute seamless destination clearance and last-mile delivery.",
      },
    ],
    ctaHeading: "Planning an international shipment?",
    ctaText: "Get a tailored ocean or air freight routing and rate proposal from our forwarding specialists.",
  },
  {
    slug: "transport-solutions",
    href: "/transport-solutions",
    title: "Transport Solutions",
    heroTitle: "Reliable Multi-Modal Road & Rail Transport Solutions",
    shortDescription:
      "We deliver integrated road and rail freight management with route optimization and GPS telemetry to guarantee safe, on-schedule inland cargo movement.",
    image: "/images/service-transport.jpg",
    subtitle: "Seamless Inland Connectivity from Factory to Port",
    intro:
      "Sublome Star Shipping Pvt. Ltd. bridges inland industrial clusters, mining belts, and agricultural hubs with deep-water seaports through high-capacity container trailers, tippers, flatbeds, and dedicated rail rake logistics.",
    highlights: [
      "20ft / 40ft container skeletal trailers and heavy flatbed fleets",
      "Dedicated rail freight & Inland Container Depot (ICD) rake coordination",
      "GPS-monitored fleet telemetry and geofenced transit alerts",
      "Optimized load planning and axle-weight compliance verification",
      "Cross-border and coastal multimodal corridor execution",
      "Strict HSE driver compliance and cargo lashing audits",
    ],
    whyChoose: [
      {
        title: "Route & Cost Optimization",
        description:
          "Combining road drayage with long-haul rail rakes lowers carbon footprint and total landed transport cost across long distances.",
      },
      {
        title: "Zero-Gap Port Gate Sync",
        description:
          "Dispatch schedules are aligned directly with vessel cut-off windows and terminal slot bookings to eliminate missed sailings.",
      },
      {
        title: "High-Capacity Surge Readiness",
        description:
          "Access to vetted partner fleets ensures uninterrupted evacuation during vessel discharge peaks and seasonal harvest surges.",
      },
    ],
    sections: [
      {
        title: "Specialized Inland Fleet for Bulk & Commodities",
        description:
          "From sealed container trailers for high-value manufactures to covered tippers and tarpaulin trucks for soft commodities and minerals, every vehicle is inspected before loading.",
      },
      {
        title: "Optimized Load Planning & Compliance",
        description:
          "Our dispatch engineers calculate weight distribution, e-way bill compliance, and weighbridge tolerances prior to departure so cargo moves without roadside stoppages.",
      },
    ],
    ctaHeading: "Looking for dependable inland transport?",
    ctaText: "Connect with our transport desk for dedicated container drayage, rail rakes, or regional fleet support.",
  },
  {
    slug: "customs-clearing-consulting",
    href: "/customs-clearing-consulting",
    title: "Customs Clearing & Consulting",
    heroTitle: "Expert Customs Brokerage & Trade Compliance Consulting",
    shortDescription:
      "Our licensed customs specialists navigate complex tariff classifications, bonded transit regulations, and port clearances so your cargo clears without delay.",
    image: "/images/service-customs.jpg",
    subtitle: "Frictionless Border & Port Clearance",
    intro:
      "Customs delays erode margins and disrupt production lines. Sublome Star Shipping Pvt. Ltd. provides licensed customs clearing, pre-arrival filing, and regulatory consulting across major seaports, air cargo complexes, and ICDs.",
    highlights: [
      "Electronic EDI / ICEGATE pre-arrival Bill of Entry & Shipping Bill filing",
      "Accurate HS tariff classification, duty drawback, and EPCG/Advance License support",
      "Bonded transit clearance and transshipment documentation",
      "Port Health, FSSAI, PQ, BIS, and DGFT regulatory coordination",
      "Project import registration and concessional duty assessment",
      "Post-clearance audit readiness and trade compliance advisory",
    ],
    whyChoose: [
      {
        title: "Pre-Arrival Clearance Speed",
        description:
          "By auditing commercial invoices, packing lists, and certificates of origin before vessel arrival, we secure rapid out-of-charge releases.",
      },
      {
        title: "Zero-Tolerance Compliance",
        description:
          "Strict adherence to customs law, anti-bribery standards, and documentary accuracy protects your brand and importer-exporter rating.",
      },
      {
        title: "Complex Cargo Expertise",
        description:
          "Experienced in clearing bulk minerals, agricultural shipments, chemicals, and capital machinery under specialized trade schemes.",
      },
    ],
    sections: [
      {
        title: "End-to-End Trade & Tariff Advisory",
        description:
          "Beyond filing entries, our consultants advise importers and exporters on FTA preferential certificates, RoDTEP benefits, valuation rules, and bonded warehousing strategies.",
      },
      {
        title: "Synchronized Port Terminal Release",
        description:
          "Our on-ground port executives coordinate physical examinations, RMS facilitation, and terminal delivery orders directly with port authorities.",
      },
    ],
    ctaHeading: "Need faster, compliant customs clearance?",
    ctaText: "Consult our licensed customs brokers for seamless import, export, and transit documentation.",
  },
  {
    slug: "project-cargo",
    href: "/project-cargo",
    title: "Project Cargo",
    heroTitle: "Heavy-Lift & Out-of-Gauge Project Cargo Engineering",
    shortDescription:
      "From port crane discharge to multi-axle hydraulic transport, we manage oversized and heavy-lift industrial cargo safely from origin to project site.",
    image: "/images/service-project-cargo.jpg",
    subtitle: "Engineered Logistics for Oversized Industrial Freight",
    intro:
      "Power plants, refineries, port infrastructure, and mining expansions require specialized engineering beyond standard container shipping. Sublome Star Shipping Pvt. Ltd. executes turnkey heavy-lift and OOG project cargo movements with meticulous route planning and safety oversight.",
    highlights: [
      "Heavy-lift break-bulk vessel chartering & Ro-Ro / Lo-Lo coordination",
      "Out-of-Gauge (OOG) flat-rack & open-top container engineering",
      "Comprehensive road, bridge, and overhead clearance route surveys",
      "Hydraulic multi-axle trailers, SPMTs, and coastal barge transshipment",
      "Port-side crane rigging, lashing certification, and marine surveyor supervision",
      "Turnkey door-to-foundation delivery with Escort & civil permit management",
    ],
    whyChoose: [
      {
        title: "Engineered Method Statements",
        description:
          "Every heavy lift is backed by CAD stowage plans, center-of-gravity calculations, and certified rigging specifications.",
      },
      {
        title: "Permit & Civil Authority Mastery",
        description:
          "We handle over-dimensional cargo (ODC) permits, utility clearances, and police escorts well ahead of cargo discharge.",
      },
      {
        title: "Uncompromising HSE Standards",
        description:
          "Zero-incident execution led by experienced project managers, marine surveyors, and certified heavy-haul crews.",
      },
    ],
    sections: [
      {
        title: "Direct Vessel-to-Axle Execution",
        description:
          "We synchronize heavy-lift ship cranes with shore hydraulic trailers under hook, avoiding double handling and minimizing port storage costs.",
      },
      {
        title: "Sectors We Serve",
        description:
          "Renewable energy (wind turbines & solar transformers), oil & gas modules, cement & steel plant machinery, construction cranes, and mining equipment.",
      },
    ],
    ctaHeading: "Planning a heavy-lift or OOG project move?",
    ctaText: "Share your cargo dimensions and drawings with our project engineering team for a feasibility study.",
  },
];

export const COMMODITIES = {
  soft: {
    id: "softCommodities",
    title: "Soft Commodities",
    subtitle: "Agricultural, Food-Grade & Bulk Agri-Trade Logistics",
    image: "/images/commodity-soft.jpg",
    description:
      "Sublome Star Shipping Pvt. Ltd. moves high-volume agricultural and soft commodities with strict moisture control, phytosanitary compliance, and contamination-free container and bulk handling.",
    items: [
      {
        name: "Rice, Wheat & Pulses",
        detail: "Containerized FCL (20ft/40ft) and bagged break-bulk shipments with food-grade container liners and pre-shipment fumigation.",
      },
      {
        name: "Sugar, Coffee & Spices",
        detail: "Humidity-monitored port warehousing, kraft-lined containers, and rapid customs & FSSAI / PQ certification.",
      },
      {
        name: "Cotton, Oilseeds & Soymeal",
        detail: "High-volume CFS stuffing, weighbridge-verified lots, and coordinated sailing schedules to Asia, Middle East, and Europe.",
      },
      {
        name: "Edible Oils & Liquid Agri-Cargo",
        detail: "Flexitank and ISO tank container logistics with certified heating pads and terminal transloading.",
      },
    ],
  },
  metals: {
    id: "metalsMinerals",
    title: "Metals & Minerals",
    subtitle: "Industrial Metals, Ores, Concentrates & Steel Logistics",
    image: "/images/commodity-metals.jpg",
    description:
      "Engineered for high-density loads, our metals and minerals division manages port stevedoring, bonded stockpile control, heavy-duty containerization, and bulk vessel loading.",
    items: [
      {
        name: "Steel Coils, Plates & Pipes",
        detail: "Specialized coil cradles, timber dunnage lashing, and open-top / break-bulk loading with zero-damage handling.",
      },
      {
        name: "Copper, Aluminum & Zinc Ingots",
        detail: "High-security bonded storage, batch-level tallying, and GPS-sealed port-to-vessel transit.",
      },
      {
        name: "Mineral Concentrates & Bulk Ores",
        detail: "Bulk vessel chartering, jumbo-bag (FIBC) stuffing, port yard stockpiling, and moisture/draft survey coordination.",
      },
      {
        name: "Industrial Chemicals & Polymers",
        detail: "IMDG-compliant dangerous goods handling, ISO tank transport, and segregated hazardous cargo storage.",
      },
    ],
  },
};
