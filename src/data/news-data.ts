export interface NewsArticle {
  slug: string;
  title: string;
  date: string;
  category: string;
  readTime: string;
  image: string;
  excerpt: string;
  content: string[];
  keyTakeaways: string[];
}

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    slug: "navigating-port-congestion-and-vessel-turnaround-at-indian-gateway-ports",
    title: "Navigating Port Congestion and Vessel Turnaround at Major Asian Gateway Terminals",
    date: "November 19, 2026",
    category: "Maritime & Ports",
    readTime: "5 min read",
    image: "/images/service-freight.jpg",
    excerpt:
      "How proactive pre-arrival customs filing, dual-port routing, and bonded CFS shuttles reduce dwell times and demurrage across JNPT and Mundra.",
    content: [
      "Seasonal cargo surges and shifting mainline vessel schedules continue to challenge importers and exporters moving freight through major West Coast Indian terminals such as Nhava Sheva (JNPT) and Mundra.",
      "When terminal yard utilization climbs above 85%, standard import clearance workflows frequently encounter delayed container grounding, extended gate-out queues, and mounting detention charges.",
      "At Sublome Star Shipping Pvt. Ltd., our port operations desk counters these bottlenecks through three synchronized practices: pre-arrival EDI Bill of Entry filing 72 hours prior to berth, direct port delivery (DPD) and en-bloc CFS evacuation, and multi-port contingency routing.",
      "Exporters equally benefit from synchronized inland ICD rail connections and advance terminal slot allocations, ensuring containers reach the quay well before vessel cut-off without incurring late gate-in penalties.",
    ],
    keyTakeaways: [
      "File pre-arrival customs entries at least 72 hours prior to vessel ETA to unlock fast-track release.",
      "Utilize bonded CFS shuttles near port gates to decouple cargo inspection from costly terminal dwell.",
      "Maintain dual-gateway flexibility across JNPT, Mundra, and Hazira during peak shipping quarters.",
    ],
  },
  {
    slug: "export-documentation-checklist-for-bulk-metals-and-industrial-shippers",
    title: "Export Documentation Checklist for Metals, Minerals, and Industrial Cargo Shippers",
    date: "November 14, 2026",
    category: "Customs & Compliance",
    readTime: "6 min read",
    image: "/images/commodity-metals.jpg",
    excerpt:
      "A practical documentary checklist covering assay certificates, IMDG declarations, weighbridge slips, and Bills of Lading to avoid customs holds.",
    content: [
      "Industrial exporters shipping steel coils, non-ferrous ingots, mineral concentrates, and bagged chemicals face stringent scrutiny from customs authorities, port safety officers, and trade finance banks.",
      "Even a minor discrepancy between a commercial invoice, packing list, and verified gross mass (VGM) declaration can trigger physical examination holds or missed vessel sailings.",
      "Before cargo arrives at the port terminal, shippers should confirm alignment across core trade documents: GST-compliant commercial invoices, detailed lot-wise packing lists, independent weighbridge and survey certificates, Certificate of Origin (preferential or non-preferential), and Material Safety Data Sheets (MSDS) where applicable.",
      "Our Customs Clearing & Consulting team performs a pre-gate documentary audit on every shipment, verifying HS codes, export incentive declarations, and carrier eBL instructions before container stuffing begins.",
    ],
    keyTakeaways: [
      "Standardize weight tolerances across factory weighbridges, VGM filings, and carrier manifests.",
      "Secure MSDS and non-hazardous certifications early for mineral concentrates and chemical cargo.",
      "Audit Letter of Credit (LC) wording against draft Bills of Lading prior to vessel departure.",
    ],
  },
  {
    slug: "bonded-warehousing-and-cfs-consolidation-for-cost-efficient-supply-chains",
    title: "Bonded Warehousing and CFS Consolidation: Reducing Landed Logistics Costs",
    date: "November 08, 2026",
    category: "Warehousing & Storage",
    readTime: "4 min read",
    image: "/images/service-warehousing.jpg",
    excerpt:
      "How importers leverage customs-bonded warehousing to defer duty outflows, stage multi-vendor cargo, and improve working capital.",
    content: [
      "Global supply chains rarely align neatly with monthly factory production schedules. Importers bringing raw materials, industrial spares, or seasonal commodities into India often face immediate customs duty liabilities upon vessel arrival—long before inventory is consumed.",
      "Customs-bonded warehousing offers a strategic financial and operational buffer. Goods stored in a licensed bonded facility remain outside the domestic tariff area for duty purposes until cleared in phased lots for home consumption or re-exported.",
      "For exporters, port-adjacent Container Freight Stations (CFS) enable multi-supplier cargo consolidation: regional truckloads are received, inspected, palletized, and stuffed into full 40ft high-cube containers under customs supervision.",
      "Sublome Star Shipping operates dedicated bonded and domestic storage solutions near major port corridors, uniting WMS inventory visibility with seamless last-mile road and rail dispatch.",
    ],
    keyTakeaways: [
      "Defer import customs duties until inventory is required on the production floor.",
      "Consolidate LCL vendor shipments at port-side CFS hubs to slash per-unit ocean freight costs.",
      "Use lot-level WMS reporting to align bonded releases with just-in-time manufacturing demand.",
    ],
  },
  {
    slug: "heavy-lift-and-oog-project-cargo-planning-from-berth-to-foundation",
    title: "Heavy-Lift & OOG Project Cargo: Engineering Route Surveys Before Vessel Arrival",
    date: "October 29, 2026",
    category: "Project Cargo",
    readTime: "5 min read",
    image: "/images/service-project-cargo.jpg",
    excerpt:
      "Why early civil route surveys, axle-load calculations, and under-hook crane synchronization define successful oversized industrial deliveries.",
    content: [
      "Moving a 95-tonne transformer, turbine rotor, or refinery pressure vessel cannot be improvised once the heavy-lift ship drops anchor. Project cargo success is won weeks earlier during engineering feasibility.",
      "Before booking vessel space, Sublome Star's project engineers conduct physical corridor surveys spanning port exit gates, toll plazas, bridge weight ratings, overhead utility lines, and turning radii.",
      "By synchronizing ship crane discharge directly onto multi-axle hydraulic trailers under hook, clients eliminate intermediate quay storage charges and reduce high-risk crane transfers.",
    ],
    keyTakeaways: [
      "Initiate civil route surveys and ODC permit applications at least 4–6 weeks before vessel ETA.",
      "Coordinate direct vessel-to-axle discharge to minimize double handling risks.",
      "Require certified lashing, center-of-gravity verification, and marine warranty surveyor sign-off.",
    ],
  },
  {
    slug: "multimodal-rail-and-road-corridors-cutting-emissions-and-transit-variance",
    title: "Multimodal Rail-Road Corridors: Balancing Freight Economics and Transit Reliability",
    date: "October 18, 2026",
    category: "Corridors & Freight",
    readTime: "4 min read",
    image: "/images/service-transport.jpg",
    excerpt:
      "Integrating Dedicated Freight Corridor rail rakes with GPS-tracked last-mile container trailers for predictable inland transit.",
    content: [
      "Long-haul inland container trucking over 1,000+ kilometers is increasingly exposed to fuel price volatility, highway toll escalations, and seasonal weather disruptions.",
      "Combining scheduled container rail rakes linking Inland Container Depots (ICDs) across North and Central India with short-haul GPS-monitored truck drayage delivers predictable transit windows and lower total logistics spend.",
      "Sublome Star Shipping plans end-to-end multimodal schedules that align factory stuffing, rail departure, port terminal gate-in, and ocean sailing cut-offs under a single tracking dashboard.",
    ],
    keyTakeaways: [
      "Rail-road multimodal routing cuts long-haul inland freight costs and reduces transit carbon intensity.",
      "ICD customs clearance near manufacturing hubs reduces port terminal congestion.",
      "Real-time telemetry links inland container movements directly to ocean carrier cut-off alerts.",
    ],
  },
  {
    slug: "protecting-agricultural-and-soft-commodities-during-monsoon-exports",
    title: "Protecting Agricultural & Soft Commodities During Peak Monsoon Export Windows",
    date: "October 05, 2026",
    category: "Maritime & Ports",
    readTime: "5 min read",
    image: "/images/commodity-soft.jpg",
    excerpt:
      "Best practices in container moisture desiccants, kraft-paper lining, and covered CFS stuffing for rice, spices, and coffee exports.",
    content: [
      "High ambient humidity during coastal monsoon months poses a constant threat of container rain and condensation damage for agricultural exporters shipping rice, coffee, spices, and oilmeals.",
      "Preventing cargo spoilage starts at container selection: inspecting door gaskets for light leaks, pre-conditioning wooden floors, installing full kraft-paper wall liners, and suspending high-absorption calcium chloride desiccant poles.",
      "Covered warehouse stuffing bays and rapid port gate-in minimize exposure between inland arrival and vessel loading.",
    ],
    keyTakeaways: [
      "Always conduct light-leak and floor moisture inspections prior to stuffing agri-commodities.",
      "Combine kraft-paper lining with engineered container desiccants for long ocean voyages.",
      "Use covered port-adjacent CFS bays to keep cargo dry during loading.",
    ],
  },
];
