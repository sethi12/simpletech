/**
 * Sample Product Catalogue Data for SimpleTech Payments.
 *
 * NOTE: All product entries, descriptions, and specifications below are
 * illustrative sample content for demonstration purposes until official
 * SimpleTech hardware specifications are provided.
 */

export const productCategories = [
  "All Products",
  "Portable Terminals",
  "Countertop Terminals",
  "Smart POS",
  "Complete POS Systems",
  "Accessories",
];

export const featuredCategories = [
  {
    id: "portable",
    name: "Portable Payment Terminals",
    categoryFilter: "Portable Terminals",
    image: "/images/generated/portable-terminal-desktop.webp",
    description:
      "Wireless handheld payment terminals built for tableside service, delivery, and mobile checkout.",
    href: "/products/?category=Portable%20Terminals",
  },
  {
    id: "countertop",
    name: "Countertop Payment Terminals",
    categoryFilter: "Countertop Terminals",
    image: "/images/generated/countertop-terminal-desktop.webp",
    description:
      "Dedicated wired and wireless countertop terminals designed for fast, reliable front-counter checkout.",
    href: "/products/?category=Countertop%20Terminals",
  },
  {
    id: "smart-pos",
    name: "Smart POS Terminals",
    categoryFilter: "Smart POS",
    image: "/images/generated/smart-pos-terminal-desktop.webp",
    description:
      "All-in-one touchscreen smart terminals combining payment acceptance with business apps.",
    href: "/products/?category=Smart%20POS",
  },
  {
    id: "complete-pos",
    name: "Complete POS Systems",
    categoryFilter: "Complete POS Systems",
    image: "/images/generated/complete-pos-system-desktop.webp",
    description:
      "Full workstation setups with touchscreen displays, receipt printers, cash drawers, and terminals.",
    href: "/products/?category=Complete%20POS%20Systems",
  },
];

export const products = [
  {
    slug: "simpletech-move-pro",
    name: "SimpleTech Move Pro (Sample)",
    category: "Portable Terminals",
    badge: "Sample Product",
    image: "/images/generated/portable-terminal-desktop.webp",
    gallery: [
      "/images/generated/portable-terminal-desktop.webp",
      "/images/generated/restaurant-cafe-desktop.webp",
    ],
    shortDescription:
      "A compact wireless handheld payment terminal designed for flexible tableside, patio, and mobile checkout environments.",
    fullDescription:
      "The SimpleTech Move Pro (Sample) is an illustrative wireless terminal profile representing a lightweight, battery-powered payment device suited for restaurants, cafés, pop-ups, and on-the-go Canadian merchants. Contact our team for current hardware availability and exact specifications.",
    features: [
      "Ergonomic wireless handheld form factor for tableside and mobile use",
      "High-contrast colour touchscreen interface for clear customer prompts",
      "Built-in thermal receipt printer option for on-the-spot receipts",
      "Designed for multi-shift battery operation with charging dock support",
      "Supports tipping prompts and split-bill workflows (POS dependent)",
    ],
    specifications: [
      { label: "Form Factor", value: "Handheld Wireless Terminal (Illustrative)" },
      { label: "Display", value: "Colour Capacitive Touchscreen (Sample Spec)" },
      { label: "Printer", value: "Integrated Thermal Receipt Printer (Sample Spec)" },
      { label: "Battery", value: "Rechargeable Lithium-Ion (Sample Spec)" },
      { label: "Status", value: "Illustrative Product — Contact for Official Specs" },
    ],
    connectivity: [
      "Dual-band Wi-Fi (Illustrative)",
      "4G LTE Cellular SIM option (Illustrative)",
      "Bluetooth & USB-C charging base (Illustrative)",
    ],
    paymentMethods: [
      "Contactless Tap (NFC)",
      "EMV Chip & PIN",
      "Magnetic Stripe",
      "Mobile Wallets (Apple Pay, Google Pay — processor dependent)",
    ],
    industries: ["Restaurants & Cafés", "Concerts & Events", "Hospitality", "Retail"],
  },
  {
    slug: "simpletech-counter-one",
    name: "SimpleTech Counter One (Sample)",
    category: "Countertop Terminals",
    badge: "Sample Product",
    image: "/images/generated/countertop-terminal-desktop.webp",
    gallery: [
      "/images/generated/countertop-terminal-desktop.webp",
      "/images/generated/retail-checkout-desktop.webp",
    ],
    shortDescription:
      "A dependable countertop payment terminal built for high-volume retail checkouts and front-desk environments.",
    fullDescription:
      "The SimpleTech Counter One (Sample) illustrates a dedicated countertop payment terminal engineered for consistent front-counter checkout speed. Ideal for retail boutiques, quick-service counters, and reception desks. Reach out to SimpleTech Payments for exact hardware models and availability.",
    features: [
      "Compact footprint that keeps checkout counters clean and organized",
      "Angled customer-facing tap and PIN entry area for comfortable checkout",
      "Fast thermal receipt printing with easy paper-roll loading",
      "Can operate standalone or paired with compatible POS software",
      "Built for continuous daily counter operation",
    ],
    specifications: [
      { label: "Form Factor", value: "Stationary Countertop Terminal (Illustrative)" },
      { label: "Display", value: "Backlit Colour Display (Sample Spec)" },
      { label: "Printer", value: "High-Speed Integrated Thermal Printer (Sample Spec)" },
      { label: "Power", value: "AC Power Adapter / Powered Base (Sample Spec)" },
      { label: "Status", value: "Illustrative Product — Contact for Official Specs" },
    ],
    connectivity: [
      "Ethernet LAN (Primary)",
      "Wi-Fi Backup Connectivity (Illustrative)",
      "USB / Serial POS Integration Port (Illustrative)",
    ],
    paymentMethods: [
      "Contactless Tap (NFC)",
      "EMV Chip & PIN",
      "Magnetic Stripe",
      "Interac Debit & Major Credit Networks (merchant account dependent)",
    ],
    industries: ["Retail", "Hospitality", "Restaurants & Cafés"],
  },
  {
    slug: "simpletech-smart-touch",
    name: "SimpleTech Smart Touch (Sample)",
    category: "Smart POS",
    badge: "Sample Product",
    image: "/images/generated/smart-pos-terminal-desktop.webp",
    gallery: [
      "/images/generated/smart-pos-terminal-desktop.webp",
      "/images/generated/complete-pos-system-desktop.webp",
    ],
    shortDescription:
      "An all-in-one Android-style smart POS terminal with a generous touchscreen and integrated payment acceptance.",
    fullDescription:
      "The SimpleTech Smart Touch (Sample) represents a modern smart terminal that brings point-of-sale software, order management, and card acceptance together into a single sleek device. Connect with our team to discuss supported POS applications and configurations.",
    features: [
      "Large edge-to-edge touchscreen for intuitive staff and customer interaction",
      "All-in-one design reduces counter clutter and extra cabling",
      "Supports modern POS apps, item catalogues, and digital receipts",
      "Integrated contactless reader positioned for quick tap checkout",
      "Suitable for both countertop stations and portable service",
    ],
    specifications: [
      { label: "Form Factor", value: "Smart All-in-One Touchscreen Terminal (Illustrative)" },
      { label: "Display", value: "Large HD Multi-Touch Screen (Sample Spec)" },
      { label: "Operating System", value: "Smart POS OS Environment (Sample Spec)" },
      { label: "Camera / Scanner", value: "Integrated Barcode / QR Camera (Sample Spec)" },
      { label: "Status", value: "Illustrative Product — Contact for Official Specs" },
    ],
    connectivity: [
      "Wi-Fi & 4G LTE Cellular (Illustrative)",
      "Bluetooth Peripheral Support (Illustrative)",
      "USB-C & Optional Docking Station (Illustrative)",
    ],
    paymentMethods: [
      "Contactless Tap (NFC)",
      "EMV Chip & PIN",
      "Mobile Wallets",
      "Digital & Printed Receipts",
    ],
    industries: ["Restaurants & Cafés", "Retail", "Hospitality", "Concerts & Events"],
  },
  {
    slug: "simpletech-station-complete",
    name: "SimpleTech Station Complete (Sample)",
    category: "Complete POS Systems",
    badge: "Sample Product",
    image: "/images/generated/complete-pos-system-desktop.webp",
    gallery: [
      "/images/generated/complete-pos-system-desktop.webp",
      "/images/generated/restaurant-cafe-desktop.webp",
    ],
    shortDescription:
      "A complete countertop POS workstation featuring a touchscreen terminal, receipt printer, cash drawer, and payment device.",
    fullDescription:
      "The SimpleTech Station Complete (Sample) demonstrates a full-scale point-of-sale workstation tailored for busy restaurants, cafés, retail stores, and hospitality venues. Our team helps configure hardware bundles to match your counter layout and workflow.",
    features: [
      "Coordinated workstation bundle for seamless front-of-house operations",
      "Wide operator touchscreen for rapid order entry and inventory lookup",
      "Dedicated high-speed thermal receipt printer and heavy-duty cash drawer",
      "Customer-facing payment terminal integration for smooth checkout",
      "Expandable with kitchen printers, barcode scanners, and secondary displays",
    ],
    specifications: [
      { label: "Bundle Includes", value: "POS Display, Printer, Cash Drawer, Payment Terminal (Illustrative)" },
      { label: "Operator Display", value: "Countertop Touchscreen Monitor (Sample Spec)" },
      { label: "Cash Drawer", value: "Heavy-Duty RJ11/RJ12 Triggered Drawer (Sample Spec)" },
      { label: "Printer", value: "80mm Thermal Receipt Printer (Sample Spec)" },
      { label: "Status", value: "Illustrative Bundle — Contact for Custom Configuration" },
    ],
    connectivity: [
      "Ethernet LAN & Wi-Fi (Illustrative)",
      "USB & Powered Peripheral Hub (Illustrative)",
      "Cloud POS Sync Ready (Software Dependent)",
    ],
    paymentMethods: [
      "Contactless Tap (NFC)",
      "EMV Chip & PIN",
      "Cash & Split Tender",
      "Gift Cards & Loyalty (POS Software Dependent)",
    ],
    industries: ["Restaurants & Cafés", "Retail", "Hospitality"],
  },
  {
    slug: "simpletech-event-kit",
    name: "SimpleTech Event Pro Kit (Sample)",
    category: "Portable Terminals",
    badge: "Sample Product",
    image: "/images/industries/event-payments.webp",
    gallery: [
      "/images/industries/event-payments.webp",
      "/images/products/portable-terminal.webp",
    ],
    shortDescription:
      "Multi-terminal wireless payment setup designed for concerts, festivals, pop-ups, and high-throughput event booths.",
    fullDescription:
      "The SimpleTech Event Pro Kit (Sample) represents a flexible deployment of wireless terminals configured for fast-paced event environments, merchandise booths, and concession stands. Contact SimpleTech Payments to plan hardware for your upcoming event.",
    features: [
      "Rapid deployment for temporary booths and outdoor venues",
      "Cellular-capable wireless terminals minimize reliance on venue Wi-Fi",
      "Quick tap-first checkout flow to keep event queues moving",
      "Multi-unit charging cradles for back-to-back event days",
      "Dedicated pre-event setup consultation with our team",
    ],
    specifications: [
      { label: "Configuration", value: "Multi-Unit Wireless Event Package (Illustrative)" },
      { label: "Connectivity", value: "Cellular + Wi-Fi Failover (Sample Spec)" },
      { label: "Battery Life", value: "Extended Shift Operation (Sample Spec)" },
      { label: "Status", value: "Illustrative Package — Contact for Event Inquiries" },
    ],
    connectivity: [
      "4G LTE Cellular (Illustrative)",
      "Dual-band Wi-Fi (Illustrative)",
    ],
    paymentMethods: [
      "Contactless Tap (NFC)",
      "Mobile Wallets",
      "EMV Chip & PIN",
    ],
    industries: ["Concerts & Events", "Restaurants & Cafés", "Retail"],
  },
  {
    slug: "simpletech-charging-dock-accessories",
    name: "Charging Docks & POS Accessories (Sample)",
    category: "Accessories",
    badge: "Sample Product",
    image: "/images/products/countertop-terminal.webp",
    gallery: [
      "/images/products/countertop-terminal.webp",
      "/images/products/complete-pos-system.webp",
    ],
    shortDescription:
      "Protective cases, multi-bay charging docks, thermal paper rolls, and counter stands to support daily terminal operations.",
    fullDescription:
      "Keep your payment hardware protected, powered, and organized with SimpleTech-compatible accessories (illustrative catalogue entry). Contact our team to confirm accessory compatibility with your terminal model.",
    features: [
      "Weighted swivel and tilt counter stands for ergonomic customer tap",
      "Single and multi-bay charging cradles for wireless terminals",
      "Protective silicone sleeves and screen protectors",
      "Thermal receipt paper rolls and replacement power cables",
    ],
    specifications: [
      { label: "Category", value: "Terminal & POS Accessories (Illustrative)" },
      { label: "Compatibility", value: "Matched to Terminal Model (Verify with Sales)" },
      { label: "Status", value: "Illustrative Entry — Contact for Availability" },
    ],
    connectivity: ["USB-C / Barrel Power & Base Contacts (Model Dependent)"],
    paymentMethods: ["Supports all SimpleTech payment hardware"],
    industries: ["Restaurants & Cafés", "Retail", "Hospitality", "Concerts & Events"],
  },
];

export function getProductBySlug(slug) {
  return products.find((product) => product.slug === slug);
}

export function getRelatedProducts(currentSlug, limit = 3) {
  return products.filter((p) => p.slug !== currentSlug).slice(0, limit);
}
