export interface LegalPageData {
  slug: string;
  title: string;
  updated: string;
  summary: string;
  sections: {
    heading: string;
    body: string[];
  }[];
}

export const LEGAL_PAGES: Record<string, LegalPageData> = {
  "privacy-policy": {
    slug: "privacy-policy",
    title: "Privacy Policy",
    updated: "November 2026",
    summary:
      "Sublome Star Shipping Pvt. Ltd. is committed to safeguarding personal and commercial data shared across our digital channels, quote requests, and logistics operations.",
    sections: [
      {
        heading: "1. Information We Collect",
        body: [
          "We collect contact and shipment details that you voluntarily submit through our quote forms, partnership applications, consultation requests, and newsletter subscriptions—including your name, business email, phone number, company name, commodity description, and routing preferences.",
          "Technical telemetry such as browser type, device viewport, and anonymized page visit metrics may be logged strictly to maintain website security and reliability.",
        ],
      },
      {
        heading: "2. How We Use Your Data",
        body: [
          "Information submitted to Sublome Star Shipping Pvt. Ltd. is used solely to prepare freight quotations, coordinate customs and shipping operations, evaluate carrier or agency partnerships, and respond to client inquiries.",
          "We never sell, rent, or trade client personal data to third-party data brokers.",
        ],
      },
      {
        heading: "3. Data Security & Retention",
        body: [
          "Commercial and personal records are protected through access controls and encrypted transport protocols, and retained only for as long as necessary to fulfill contractual, maritime regulatory, and customs audit requirements.",
        ],
      },
      {
        heading: "4. Your Rights & Contact",
        body: [
          "You may request access, correction, or deletion of your personal contact details at any time by writing to compliance@sublomestar.com.",
        ],
      },
    ],
  },
  "terms-and-conditions": {
    slug: "terms-and-conditions",
    title: "Terms and Conditions",
    updated: "November 2026",
    summary:
      "Terms governing access to and use of the Sublome Star Shipping Pvt. Ltd. corporate website and digital inquiry services.",
    sections: [
      {
        heading: "1. Website Use",
        body: [
          "All content, service descriptions, route summaries, and market insights published on this website are provided by Sublome Star Shipping Pvt. Ltd. for general commercial information and do not constitute a binding freight rate or vessel charter commitment until confirmed in writing.",
        ],
      },
      {
        heading: "2. Intellectual Property",
        body: [
          "The Sublome Star Shipping Pvt. Ltd. brand name, logo mark, text, and editorial materials are protected under applicable copyright and trademark laws. Unauthorized reproduction or commercial redistribution is prohibited.",
        ],
      },
      {
        heading: "3. Governing Law",
        body: [
          "These website terms are governed by the laws of India, with courts in Mumbai, Maharashtra holding exclusive jurisdiction over any disputes arising from website usage.",
        ],
      },
    ],
  },
  "standard-trading-terms-conditions-with-customers": {
    slug: "standard-trading-terms-conditions-with-customers",
    title: "Standard Trading Terms & Conditions with Customers",
    updated: "November 2026",
    summary:
      "Standard trading conditions applicable to freight forwarding, customs brokerage, warehousing, inland transport, and project cargo services rendered by Sublome Star Shipping Pvt. Ltd.",
    sections: [
      {
        heading: "1. Scope of Application",
        body: [
          "Unless superseded by a signed Master Services Agreement or Bill of Lading, all logistics, forwarding, warehousing, and customs clearing services provided by Sublome Star Shipping Pvt. Ltd. are subject to these Standard Trading Conditions and applicable international maritime conventions.",
        ],
      },
      {
        heading: "2. Customer Cargo Declarations",
        body: [
          "The Customer warrants the accuracy of all cargo weights (including SOLAS Verified Gross Mass), commodity descriptions, HS codes, dangerous goods declarations (IMDG/IATA), and packaging suitability prior to handover.",
        ],
      },
      {
        heading: "3. Payment, Lien & Liability",
        body: [
          "Invoices are payable in accordance with agreed credit terms without set-off. Sublome Star Shipping Pvt. Ltd. reserves a general and particular lien on cargo and documents for all freight, customs duties, port charges, and disbursements due. Liability is governed by applicable Hague-Visby, Warsaw/Montreal, or Indian Multimodal Transportation of Goods Act provisions.",
        ],
      },
    ],
  },
  "supplier-terms-conditions": {
    slug: "supplier-terms-conditions",
    title: "Supplier Terms & Conditions",
    updated: "November 2026",
    summary:
      "Mandatory operational, safety, compliance, and commercial terms governing fleet partners, port contractors, warehousing vendors, and service suppliers working with Sublome Star Shipping Pvt. Ltd.",
    sections: [
      {
        heading: "1. Fleet & Service Standards",
        body: [
          "All transport, stevedoring, and logistics vendors must maintain valid operating licenses, roadworthiness certificates, marine/carrier liability insurance, and trained personnel.",
        ],
      },
      {
        heading: "2. Health, Safety & Environment (HSE)",
        body: [
          "Suppliers must comply with all port terminal safety regulations, PPE mandates, axle-load limits, and hazardous cargo handling protocols across every Sublome Star Shipping engagement.",
        ],
      },
      {
        heading: "3. Subcontracting & Confidentiality",
        body: [
          "No portion of an assigned movement may be re-brokered or subcontracted without prior written consent from Sublome Star Shipping Operations. Client manifests and commercial rates are strictly confidential.",
        ],
      },
    ],
  },
  "anti-bribery-and-anti-corruption-policy": {
    slug: "anti-bribery-and-anti-corruption-policy",
    title: "Anti-Bribery & Anti-Corruption Policy",
    updated: "November 2026",
    summary:
      "Sublome Star Shipping Pvt. Ltd. enforces a zero-tolerance policy against bribery, facilitation payments, and corrupt practices across all ports, borders, and commercial transactions.",
    sections: [
      {
        heading: "1. Zero-Tolerance Commitment",
        body: [
          "Offering, giving, soliciting, or accepting bribes, kickbacks, or improper facilitation payments to or from any public official, port authority, customs officer, or private commercial counterparty is strictly prohibited.",
        ],
      },
      {
        heading: "2. Third-Party Due Diligence",
        body: [
          "All port agents, customs representatives, joint-venture partners, and subcontractors undergo compliance screening and must contractually commit to our anti-corruption standards.",
        ],
      },
      {
        heading: "3. Transparent Record-Keeping",
        body: [
          "Every disbursement, port fee, and agency charge must be supported by official receipts and recorded accurately in our financial ledgers.",
        ],
      },
    ],
  },
  "code-of-conduct": {
    slug: "code-of-conduct",
    title: "Code of Conduct",
    updated: "November 2026",
    summary:
      "Our ethical principles guiding employees, port officers, leadership, and global partners in delivering reliable, transparent maritime logistics.",
    sections: [
      {
        heading: "1. Integrity & Fair Dealing",
        body: [
          "We compete fairly, honor contractual commitments, and maintain complete transparency in freight quotations, transit milestones, and customs reporting.",
        ],
      },
      {
        heading: "2. Workplace Safety & Respect",
        body: [
          "Every warehouse, port berth, and office operates under strict zero-harm safety protocols and a respectful, inclusive workplace culture free from discrimination or harassment.",
        ],
      },
      {
        heading: "3. Trade Sanctions & Export Controls",
        body: [
          "Sublome Star Shipping complies fully with international maritime sanctions, dual-use export controls, and customs regulations across every trade corridor we serve.",
        ],
      },
    ],
  },
  "whistle-blower-policy": {
    slug: "whistle-blower-policy",
    title: "Whistle Blower Policy",
    updated: "November 2026",
    summary:
      "Protected channel for employees, customers, carriers, and stakeholders to report suspected ethical, safety, or compliance violations confidentially.",
    sections: [
      {
        heading: "1. Protected Disclosures",
        body: [
          "Any stakeholder may report suspected fraud, bribery, safety breaches, customs irregularities, or violations of our Code of Conduct in good faith without fear of retaliation.",
        ],
      },
      {
        heading: "2. How to Report",
        body: [
          "Confidential reports may be submitted directly to our Compliance Committee at compliance@sublomestar.com. All disclosures are reviewed independently and investigated promptly.",
        ],
      },
      {
        heading: "3. Non-Retaliation Guarantee",
        body: [
          "Sublome Star Shipping Pvt. Ltd. strictly prohibits retaliation against any person who raises a genuine concern in good faith.",
        ],
      },
    ],
  },
};
