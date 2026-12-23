export const CONTACT = {
  email: "hello@petradot.com",
  phone: "+234 916 142 7809",
  phoneHref: "tel:+2349161427809",
  whatsapp: "https://wa.me/2349161427809",
  city: "Lagos, Nigeria",
};

export const clients = [
  // { name: "Heirs Technologies", sector: "IT & cloud services", href: "https://heirstechnologies.com/" },
  { name: "RAD5 Tech Hub", sector: "Tech hub, Aba", href: "https://rad5.com.ng" },
  { name: "BSSL Technologies", sector: "Technology", href: "https://bssl.com.ng" },
  { name: "The Investor Side", sector: "Investment education", href: "https://theinvestorside.com/" },
];

export const softwareServices = [
  { name: "Mobile app development", short: "iOS & Android, native and cross-platform", long: "iOS and Android apps, from banking to telemedicine." },
  { name: "UI/UX design", short: "Research, flows, prototypes", long: "Research, user flows and tested prototypes." },
  { name: "Backend engineering", short: "APIs, payments, integrations", long: "APIs, payment integrations and admin systems." },
  { name: "Cloud infrastructure", short: "Deployment, scaling, monitoring", long: "Deployment, scaling and monitoring." },
  { name: "MVP development", short: "Idea to launch in weeks", long: "A launchable first version, fast." },
];

export const hardwareServices = [
  { name: "Mobile smart POS terminals", short: "PAX, SUNMI, Ingenico, Verifone, Newland" },
  { name: "Countertop terminals", short: "Fixed counters, supermarkets, banks" },
  { name: "POS software, batteries & accessories", short: "Apps, paper rolls, chargers, cases" },
  { name: "Staff laptops", short: "Configured for office work, in bulk" },
];

export type PosCategory = "Mobile smart POS" | "Countertop";

export type PosDevice = {
  brand: string;
  model: string;
  category: PosCategory;
  image: string;
  /** Photo used on the home page's POS cards, where it differs from the catalog. */
  showcaseImage?: string;
  summary: string;
  use: string;
  specs: { k: string; v: string }[];
};

export const posDevices: PosDevice[] = [
  {
    brand: "PAX Technology",
    model: "A920 Pro",
    category: "Mobile smart POS",
    image: "/Payment-terminal-section-1.png",
    showcaseImage: "/Payment-terminal-section-1.png",
    summary: '5.5" · 4G/Wi-Fi · 5,150mAh',
    use: "Banks, retail, supermarkets, logistics, field collections",
    specs: [
      { k: "OS", v: "Android" },
      { k: "Display", v: '5.5" touchscreen' },
      { k: "Connectivity", v: "4G, Wi-Fi, Bluetooth" },
      { k: "Payments", v: "Chip & PIN, NFC, magstripe" },
      { k: "Battery", v: "5,150mAh" },
      { k: "Extras", v: "Printer, camera, barcode" },
    ],
  },
  {
    brand: "SUNMI",
    model: "P2 Pro",
    category: "Mobile smart POS",
    image: "/Products & Services-selection-2.jpg",
    showcaseImage: "/Payment-terminal-section-2.png",
    summary: "Android · NFC · QR scan",
    use: "Retail, restaurants, supermarkets, mobile collections",
    specs: [
      { k: "OS", v: "Android" },
      { k: "Display", v: "Large touchscreen" },
      { k: "Connectivity", v: "4G, Wi-Fi, Bluetooth" },
      { k: "Payments", v: "Chip & PIN, NFC" },
      { k: "Printer", v: "Integrated thermal" },
      { k: "Extras", v: "Barcode / QR scan" },
    ],
  },
  {
    brand: "Ingenico",
    model: "AXIUM DX8000",
    category: "Mobile smart POS",
    image: "/Products & Services-selection-3.jpg",
    showcaseImage: "/Payment-terminal-section-3.png",
    summary: '6" · Android 10 · 3GB RAM',
    use: "Banks, enterprise retail, hospitality, high-volume merchants",
    specs: [
      { k: "OS", v: "Android 10" },
      { k: "Display", v: 'Up to 6" touchscreen' },
      { k: "Processor", v: "Quad-core Cortex-A53" },
      { k: "Memory", v: "Up to 3GB / 32GB" },
      { k: "Payments", v: "Chip & PIN, NFC, magstripe" },
      { k: "Battery", v: "3,350mAh" },
    ],
  },
  {
    brand: "Verifone",
    model: "T650p",
    category: "Mobile smart POS",
    image: "/Products & Services-selection-4.jpg",
    showcaseImage: "/Payment-terminal-section-4.png",
    summary: '5.5" · 4G/3G/2G · 2GB RAM',
    use: "Mobile banking, retail, field collections, payment services",
    specs: [
      { k: "OS", v: "Secure OS (Android 8.1)" },
      { k: "Display", v: '5.5" touchscreen' },
      { k: "Processor", v: "Quad-core Cortex-A7" },
      { k: "Memory", v: "2GB / 16GB" },
      { k: "Connectivity", v: "4G/3G/2G, Wi-Fi, BT" },
      { k: "Battery", v: "2,600mAh" },
    ],
  },
  {
    brand: "Newland",
    model: "N910",
    category: "Mobile smart POS",
    image: "/Products & Services-selection-5.jpg",
    summary: "Android · Contactless · Printer",
    use: "Retail, payment processing, hospitality, merchant services",
    specs: [
      { k: "OS", v: "Android" },
      { k: "Display", v: "Colour touchscreen" },
      { k: "Connectivity", v: "Wireless (by config)" },
      { k: "Payments", v: "Chip & PIN, contactless" },
      { k: "Printer", v: "Integrated thermal" },
      { k: "Extras", v: "Barcode on some variants" },
    ],
  },
  {
    brand: "PAX Technology",
    model: "A80",
    category: "Countertop",
    image: "/Products & Services-selection-6.jpg",
    summary: "Countertop · Ethernet · Printer",
    use: "Banks, supermarkets, retail outlets, fixed payment counters",
    specs: [
      { k: "OS", v: "Android" },
      { k: "Display", v: "Colour touchscreen" },
      { k: "Connectivity", v: "Ethernet (+ wireless opt.)" },
      { k: "Payments", v: "Chip & PIN, NFC, magstripe" },
      { k: "Printer", v: "Integrated thermal" },
      { k: "Form", v: "Countertop terminal" },
    ],
  },
];

export const heroPosImage = "/Home-landing-pos.png";

export const otherManufacturers = [
  { name: "PAX Technology", models: "A920, A77, A35", use: "Mobile, unattended, countertop" },
  { name: "Verifone", models: "X990", use: "Payment terminal" },
  { name: "Urovo", models: "i9100", use: "Mobile smart POS" },
  { name: "Castles Technology", models: "S1F2, VEGA series", use: "Retail & financial services" },
  { name: "BBPOS", models: "WisePOS E", use: "Compact smart terminal" },
  { name: "Kozen", models: "N2, P10, P12", use: "Subject to local availability" },
];

export const posTypes = [
  { name: "Android smart POS", detail: "Touchscreen, apps, printer. Banks, retail, supermarkets." },
  { name: "Traditional POS", detail: "Keypad terminal for secure card payments. Banks." },
  { name: "Mobile POS (mPOS)", detail: "Compact reader paired to a phone. SMEs, mobile merchants." },
  { name: "Countertop POS", detail: "Fixed at the checkout, often Ethernet. Hotels, restaurants." },
];

export const laptopTiers = [
  {
    name: "Essential",
    image: "/Ryzen 5 laptop.jpg",
    tagline: "Admin & office",
    roles: "Admin, front desk, customer service",
    featured: false,
    specs: [
      { k: "Processor", v: "Core i5 / Ryzen 5" },
      { k: "Memory", v: "8GB RAM" },
      { k: "Storage", v: "256GB SSD" },
      { k: "Display", v: '14–15.6"' },
    ],
  },
  {
    name: "Professional",
    image: "/Ryzen 7 laptop.jpg",
    tagline: "Finance & dev",
    roles: "Finance, analysts, developers",
    featured: true,
    specs: [
      { k: "Processor", v: "Core i7 / Ryzen 7" },
      { k: "Memory", v: "16GB RAM" },
      { k: "Storage", v: "512GB SSD" },
      { k: "Display", v: '14–15.6" FHD' },
    ],
  },
  {
    name: "Executive",
    image: "/Apple M-series laptop.avif",
    tagline: "Light & mobile",
    roles: "Management, travel, client meetings",
    featured: false,
    specs: [
      { k: "Processor", v: "Core Ultra 7 / Apple M-series" },
      { k: "Memory", v: "16GB+ RAM" },
      { k: "Storage", v: "512GB+ SSD" },
      { k: "Display", v: '13–14", thin & light' },
    ],
  },
];

export const supportServices = [
  { name: "Installation & configuration", detail: "Devices set up, enrolled and ready for your team." },
  { name: "Software installation", detail: "Your POS app or office software loaded and integrated." },
  { name: "Certification checks", detail: "PCI PTS, EMV and acquirer approval confirmed before deployment." },
  { name: "Genuine accessories", detail: "Chargers, docks, batteries, paper rolls and spare parts." },
  { name: "Maintenance & repairs", detail: "Screens, printers and batteries replaced, plus technical support." },
  { name: "Warranty management", detail: "We handle claims with the manufacturer on your behalf." },
];

export const projects = [
  {
    name: "Ucee MFB",
    tag: "Banking",
    description: "Mobile banking app for a microfinance bank.",
    image: "/ucee.webp",
    href: "https://play.google.com/store/apps/details?id=com.mfb.unitedcapital",
  },
  {
    name: "JuluPay",
    tag: "Fintech",
    description: "Digital card issuing and purchasing.",
    image: "/Julupay.png",
    href: "https://play.google.com/store/apps/details?id=com.julupay.app.julupay",
  },
  {
    name: "StableDoc",
    tag: "Health",
    description: "Telemedicine — consult a doctor from your phone.",
    image: "/stabledoc.webp",
    href: "https://play.google.com/store/apps/details?id=com.stabledoc.customer",
  },
];

export const processSteps = [
  { name: "Discovery & strategy", duration: "1–2 weeks" },
  { name: "Design & prototyping", duration: "2–4 weeks" },
  { name: "Development", duration: "4–12 weeks" },
  { name: "Testing & QA", duration: "1–2 weeks" },
  { name: "Launch", duration: "1 week" },
  { name: "Support & growth", duration: "Ongoing" },
];
