import {
  Plane,
  Ship,
  FileCheck,
  PackageSearch,
  Truck,
  Sprout,
  Wheat,
  Apple,
  Shirt,
  Palette,
  Cog,
  MessageCircle,
  type LucideIcon,
} from "lucide-react";
import {
  LinkedinIcon,
  InstagramIcon,
  FacebookIcon,
  XIcon,
  YoutubeIcon,
  type SocialIcon,
} from "@/components/SocialIcons";

export const COMPANY = {
  name: "Avnik Exim International",
  tagline: "Service Beyond Standards",
  short: "Avnik Exim",
  email: "exports@avnikexim.com",
  phone: "+91 98765 43210",
  whatsapp: "919876543210",
  address: "Avnik Exim International, Ahmedabad, Gujarat 380001, India",
  hours: "Mon–Sat · 9:00 AM – 7:00 PM IST",
};

export const SOCIALS: { name: string; href: string; icon: SocialIcon }[] = [
  { name: "LinkedIn", href: "https://www.linkedin.com/company/avnikexim", icon: LinkedinIcon },
  { name: "Instagram", href: "https://www.instagram.com/avnikexim", icon: InstagramIcon },
  { name: "Facebook", href: "https://www.facebook.com/avnikexim", icon: FacebookIcon },
  { name: "X (Twitter)", href: "https://x.com/avnikexim", icon: XIcon },
  { name: "YouTube", href: "https://www.youtube.com/@avnikexim", icon: YoutubeIcon },
  {
    name: "WhatsApp",
    href: `https://wa.me/${COMPANY.whatsapp}`,
    icon: MessageCircle,
  },
];

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/destinations", label: "Destinations" },
  { href: "/why-us", label: "Why Us" },
  { href: "/contact", label: "Contact" },
];

export const STATS = [
  { value: 12, suffix: "+", label: "Years of export experience" },
  { value: 350, suffix: "+", label: "Products in our catalogue" },
  { value: 25, suffix: "+", label: "Countries served" },
  { value: 98, suffix: "%", label: "On-time dispatch rate" },
];

export type Category = {
  id: string;
  name: string;
  icon: LucideIcon;
  blurb: string;
  gradient: string;
};

export const CATEGORIES: Category[] = [
  {
    id: "spices",
    name: "Spices & Seasonings",
    icon: Sprout,
    blurb: "Turmeric, cumin, cardamom, chilli & blends",
    gradient: "from-amber-500 to-brand-600",
  },
  {
    id: "agro",
    name: "Agro & Food Grains",
    icon: Wheat,
    blurb: "Basmati rice, pulses, millets & oil seeds",
    gradient: "from-yellow-500 to-amber-700",
  },
  {
    id: "produce",
    name: "Fresh Produce",
    icon: Apple,
    blurb: "Alphonso mango, onion, banana & vegetables",
    gradient: "from-green-500 to-emerald-700",
  },
  {
    id: "textiles",
    name: "Textiles & Apparel",
    icon: Shirt,
    blurb: "Cotton fabrics, garments & home textiles",
    gradient: "from-sky-500 to-indigo-700",
  },
  {
    id: "handicrafts",
    name: "Handicrafts & Decor",
    icon: Palette,
    blurb: "Artisan decor, brassware & wooden crafts",
    gradient: "from-rose-500 to-pink-700",
  },
  {
    id: "industrial",
    name: "Engineering & Industrial",
    icon: Cog,
    blurb: "Auto parts, hardware & machinery spares",
    gradient: "from-slate-500 to-ink-800",
  },
];

export type Product = {
  name: string;
  category: string;
  hs: string;
  pack: string;
  moq: string;
  emoji: string;
};

export const PRODUCTS: Product[] = [
  // Spices
  { name: "Turmeric Powder & Fingers", category: "spices", hs: "HS 0910.30", pack: "25/50 kg PP bags or buyer brand retail packs", moq: "500 kg", emoji: "🟡" },
  { name: "Cumin Seeds", category: "spices", hs: "HS 0909.31", pack: "25/50 kg PP bags, vacuum options", moq: "1 MT", emoji: "🌿" },
  { name: "Green Cardamom", category: "spices", hs: "HS 0908.31", pack: "5/10 kg cartons, nitrogen flushed", moq: "100 kg", emoji: "🫛" },
  { name: "Dry Red Chilli (Stemless)", category: "spices", hs: "HS 0904.21", pack: "10/25 kg PP bags", moq: "500 kg", emoji: "🌶️" },
  { name: "Coriander Seeds & Powder", category: "spices", hs: "HS 0909.21", pack: "25/50 kg PP bags", moq: "1 MT", emoji: "🌱" },
  { name: "Fennel & Fenugreek Seeds", category: "spices", hs: "HS 0909.61", pack: "25 kg PP bags, food-grade liners", moq: "500 kg", emoji: "🍃" },
  // Agro
  { name: "Basmati Rice 1121 Steam", category: "agro", hs: "HS 1006.30", pack: "5/25/50 kg BOPP or non-woven bags", moq: "1 FCL", emoji: "🍚" },
  { name: "Chickpeas (Kabuli Chana)", category: "agro", hs: "HS 0713.20", pack: "25/50 kg PP bags", moq: "5 MT", emoji: "🫘" },
  { name: "Sesame Seeds (Hulled)", category: "agro", hs: "HS 1207.40", pack: "25/50 kg PP bags", moq: "1 MT", emoji: "⚪" },
  { name: "Foxtail & Pearl Millet", category: "agro", hs: "HS 1008.29", pack: "25/50 kg PP bags", moq: "2 MT", emoji: "🌾" },
  { name: "Toor & Moong Dal", category: "agro", hs: "HS 0713.60", pack: "25/50 kg PP bags, sortex cleaned", moq: "5 MT", emoji: "🥣" },
  { name: "Groundnut Kernels", category: "agro", hs: "HS 1202.42", pack: "25/50 kg vacuum or PP bags", moq: "5 MT", emoji: "🥜" },
  // Fresh produce
  { name: "Alphonso Mangoes", category: "produce", hs: "HS 0804.50", pack: "3/5 kg corrugated fruit boxes, air freight", moq: "300 kg", emoji: "🥭" },
  { name: "Fresh Red Onion", category: "produce", hs: "HS 0703.10", pack: "18/25 kg mesh bags", moq: "1 FCL", emoji: "🧅" },
  { name: "Cavendish Banana", category: "produce", hs: "HS 0803.90", pack: "13.5/18 kg telescopic cartons", moq: "1 FCL", emoji: "🍌" },
  { name: "Mixed Exotic Vegetables", category: "produce", hs: "HS 0709.99", pack: "5/10 kg insulated cartons, air freight", moq: "500 kg", emoji: "🥦" },
  { name: "Fresh Garlic & Ginger", category: "produce", hs: "HS 0703.20", pack: "10/25 kg mesh bags or cartons", moq: "1 MT", emoji: "🧄" },
  { name: "Pomegranate (Bhagwa)", category: "produce", hs: "HS 0810.70", pack: "4/5 kg fruit cartons, air or reefer", moq: "500 kg", emoji: "🍎" },
  // Textiles
  { name: "Combed Cotton Yarn", category: "textiles", hs: "HS 5205.23", pack: "Carton-packed cones, 24/25 kg", moq: "1 MT", emoji: "🧶" },
  { name: "Cotton Woven Fabrics", category: "textiles", hs: "HS 5208.52", pack: "Roll-packed, poly-bag wrapped", moq: "3,000 m", emoji: "🧵" },
  { name: "Ready Garments (Knits & Wovens)", category: "textiles", hs: "HS 6109/6203", pack: "Flat-pack polybags in master cartons", moq: "500 pcs", emoji: "👕" },
  { name: "Home Textiles & Bed Linen", category: "textiles", hs: "HS 6302.60", pack: "Retail packs, private label available", moq: "1,000 sets", emoji: "🛏️" },
  { name: "Denim & Shirting Fabrics", category: "textiles", hs: "HS 5209.42", pack: "Roll-packed on tubes, poly-wrapped", moq: "5,000 m", emoji: "👖" },
  { name: "Kitchen & Table Linen", category: "textiles", hs: "HS 6302.99", pack: "Retail / bulk cartons, custom labels", moq: "2,000 pcs", emoji: "🍽️" },
  // Handicrafts
  { name: "Brass & Metal Decor", category: "handicrafts", hs: "HS 8306.29", pack: "Bubble-wrapped cartons, palletised", moq: "200 pcs", emoji: "🏺" },
  { name: "Sheesham Wood Handicrafts", category: "handicrafts", hs: "HS 4420.90", pack: "Foam-cushioned export cartons", moq: "100 pcs", emoji: "🪵" },
  { name: "Handloom Rugs & Durries", category: "handicrafts", hs: "HS 5705.00", pack: "Bale-packed or rolled, poly-wrapped", moq: "500 pcs", emoji: "🧶" },
  { name: "Terracotta & Stoneware", category: "handicrafts", hs: "HS 6913.90", pack: "Honeycomb-protected cartons", moq: "300 pcs", emoji: "🏺" },
  { name: "Hand-Block Printed Textiles", category: "handicrafts", hs: "HS 6304.19", pack: "Poly-packed cartons, fumigated", moq: "300 pcs", emoji: "🎨" },
  { name: "Jute & Bamboo Lifestyle Goods", category: "handicrafts", hs: "HS 4602.19", pack: "Compressed bales / cartons", moq: "500 pcs", emoji: "🧺" },
  // Industrial
  { name: "Auto Components & Spares", category: "industrial", hs: "HS 8708.99", pack: "VCI-protected cartons, palletised", moq: "500 pcs", emoji: "⚙️" },
  { name: "Stainless Steel Hardware", category: "industrial", hs: "HS 7318.15", pack: "Box-packed, seaworthy palletising", moq: "1 MT", emoji: "🔩" },
  { name: "Agriculture Machine Parts", category: "industrial", hs: "HS 8433.90", pack: "Wooden-crate / pallet packing", moq: "200 pcs", emoji: "🚜" },
  { name: "Electric Motor Spares", category: "industrial", hs: "HS 8503.00", pack: "Anti-static cartons, palletised", moq: "300 pcs", emoji: "🔌" },
  { name: "Cast Iron & Forged Parts", category: "industrial", hs: "HS 7325.99", pack: "Rust-proofed, crated or palletised", moq: "1 MT", emoji: "🏗️" },
  { name: "Hand Tools & Garden Tools", category: "industrial", hs: "HS 8201.90", pack: "Inner boxes in master cartons", moq: "1,000 pcs", emoji: "🔧" },
];

export type Destination = {
  id: string;
  name: string;
  flag: string;
  region: string;
  tagline: string;
  ports: string[];
  airTime: string;
  seaTime: string;
  compliance: string[];
  notes: string;
};

export const DESTINATIONS: Destination[] = [
  {
    id: "usa",
    name: "United States",
    flag: "🇺🇸",
    region: "North America",
    tagline: "Coast-to-coast coverage via air and ocean gateways",
    ports: ["New York / JFK", "Los Angeles / LAX", "Houston", "Newark", "Chicago ORD"],
    airTime: "2–4 days",
    seaTime: "18–28 days",
    compliance: ["FDA prior notice", "FSMA", "USDA / APHIS where applicable", "Textile labelling (FTC)"],
    notes:
      "Weekly consolidations ex-Ahmedabad/Mumbai to JFK and LAX. We manage FDA prior notice, ISF filing coordination, and drayage with US partner agents.",
  },
  {
    id: "uae",
    name: "Dubai & UAE",
    flag: "🇦🇪",
    region: "GCC",
    tagline: "Our fastest corridor — daily air uplift into DXB & AUH",
    ports: ["Jebel Ali / DXB", "Abu Dhabi / AUH", "Sharjah", "Port Khalifa"],
    airTime: "Same day – 1 day",
    seaTime: "3–6 days",
    compliance: ["ESMA / MoIAT conformity", "Dubai Municipality food registration", "Halal certification where required"],
    notes:
      "Daily air cargo ex-Ahmedabad/Mumbai/Delhi into Dubai. Jebel Ali ocean services for bulk and FCL. Re-export support across the GCC.",
  },
  {
    id: "mena",
    name: "Middle East",
    flag: "🇶🇦",
    region: "GCC & Levant",
    tagline: "Saudi Arabia, Qatar, Oman, Kuwait, Bahrain & Jordan",
    ports: ["Jeddah", "Hamad / Doha", "Sohar & Muscat", "Shuwaikh / Kuwait", "Khalifa bin Salman", "Aqaba"],
    airTime: "1–3 days",
    seaTime: "5–12 days",
    compliance: ["SASO / SABER (KSA)", "GSO conformity", "Halal & shelf-life labelling", "Country-specific food registration"],
    notes:
      "SABER/SASO documentation handled in-house for Saudi shipments. Regular consolidations to Doha, Muscat and Kuwait for FMCG and produce buyers.",
  },
  {
    id: "eu",
    name: "Europe",
    flag: "🇪🇺",
    region: "European Union & UK",
    tagline: "EU-wide delivery via Rotterdam, Hamburg, Felixstowe & CDG",
    ports: ["Rotterdam", "Hamburg", "Antwerp", "Felixstowe / London", "Le Havre / CDG", "Valencia"],
    airTime: "2–4 days",
    seaTime: "16–24 days",
    compliance: ["EU MRL & food-safety regs", "CE marking (industrial)", "REACH", "UKCA for UK-bound goods"],
    notes:
      "Ocean FCL/LCL to North-Europe base ports with onward trucking, plus freighter capacity into CDG and FRA for perishables and urgent cargo.",
  },
];

export const PROCESS_STEPS = [
  {
    icon: PackageSearch,
    step: "01",
    title: "Sourcing & Vendor Audit",
    text: "We source from audited farms, mills and factories, and match each order to the right supplier cluster across India.",
  },
  {
    icon: FileCheck,
    step: "02",
    title: "Quality Inspection",
    text: "Pre-shipment QC with lab testing where needed — moisture, grade, weight, and packaging checks documented with photos.",
  },
  {
    icon: FileCheck,
    step: "03",
    title: "Documentation & Compliance",
    text: "Invoice, packing list, CoO, phytosanitary, fumigation, FDA/SASO/ESMA filings — handled end-to-end.",
  },
  {
    icon: Plane,
    step: "04",
    title: "Air & Sea Freight",
    text: "Daily air consolidations for urgent and perishable cargo, plus competitive FCL/LCL ocean rates on all major lanes.",
  },
  {
    icon: Truck,
    step: "05",
    title: "Delivery & After-Sales",
    text: "Door delivery through destination partners, real-time tracking, and claims support until final receipt.",
  },
];

export const CERTIFICATIONS = [
  { abbr: "IEC", name: "Import Export Code", detail: "DGFT registered exporter" },
  { abbr: "FSSAI", name: "Food Safety License", detail: "Food exports compliant" },
  { abbr: "APEDA", name: "APEDA RCMC", detail: "Agricultural export council member" },
  { abbr: "ISO 9001", name: "Quality Management", detail: "Certified QMS processes" },
  { abbr: "MSME", name: "Udyam Registered", detail: "Govt. of India recognised" },
  { abbr: "FIEO", name: "FIEO Member", detail: "Federation of Indian Export Orgs" },
];

export const TESTIMONIALS = [
  {
    quote:
      "Avnik moved our mango season from stressful to seamless — air freight to Dubai landed fresh, on time, every single week.",
    name: "Rashid Al Mansoori",
    role: "Procurement Head, Gulf Fresh Trading LLC",
    country: "Dubai, UAE",
  },
  {
    quote:
      "Their documentation is immaculate. FDA holds used to cost us days; with Avnik we cleared four containers without a single query.",
    name: "Melissa Grant",
    role: "Director, Atlantic Spice Imports",
    country: "New Jersey, USA",
  },
  {
    quote:
      "From sampling to SABER paperwork to delivery in Riyadh — one team handled it all. Communication was fast and honest.",
    name: "Fahad Al-Otaibi",
    role: "Founder, Noor Retail Group",
    country: "Riyadh, Saudi Arabia",
  },
  {
    quote:
      "Consistent fabric quality across twelve shipments to Hamburg. Their QC photos before dispatch give us real confidence.",
    name: "Jonas Weber",
    role: "Sourcing Manager, Weber Textil GmbH",
    country: "Hamburg, Germany",
  },
  {
    quote:
      "We tested them with a 400 kg air shipment of cardamom. Two years later they handle our entire India sourcing — spices, pulses, everything.",
    name: "Omar Khoury",
    role: "Managing Partner, Levant Foods Co.",
    country: "Doha, Qatar",
  },
  {
    quote:
      "The pre-shipment reports are better than some third-party inspections we've paid for. Containers arrive exactly as documented.",
    name: "Elena Petrova",
    role: "Import Director, NordHaus Retail",
    country: "Rotterdam, Netherlands",
  },
];

export const FAQS = [
  {
    q: "What is your minimum order quantity?",
    a: "It depends on the product and freight mode. Air shipments start from ~100–500 kg (ideal for samples, fresh produce and trials); ocean LCL from ~1 CBM; and FCL from one container. Check each product card for its MOQ, or just ask — we consolidate small orders where lanes allow.",
  },
  {
    q: "Which Incoterms do you work with?",
    a: "EXW, FOB, CFR/CIF and DDP are standard. Most buyers choose FOB Nhava Sheva/Mundra or CIF to their port. For first-time importers we recommend CIF or DDP so we handle freight and delivery while you learn the ropes.",
  },
  {
    q: "How do I pay, and what are the terms?",
    a: "Standard terms are 30–40% advance by T/T with balance against scan of B/L or AWB. For established relationships we offer DP/LC terms. We also accept payment in USD, EUR, AED and GBP to our bank account in India.",
  },
  {
    q: "Can I get samples before placing a bulk order?",
    a: "Yes — samples ship by express courier or the next air consolidation, usually within 3–7 days. Sample costs are credited against your first bulk order.",
  },
  {
    q: "Do you handle private labelling and custom packaging?",
    a: "Absolutely. Retail packs, buyer branding, barcode/label compliance for US, GCC and EU retail — send us your artwork or we'll prepare designs for your approval before production.",
  },
  {
    q: "What documents come with each shipment?",
    a: "Every shipment includes commercial invoice, packing list, certificate of origin, and B/L or AWB. Depending on product and destination: phytosanitary certificate, fumigation certificate, health certificate, lab test reports, FDA prior notice, SABER/ESMA conformity — we prepare them all in-house.",
  },
  {
    q: "How do you ensure quality if I'm not in India?",
    a: "Three layers: supplier pre-qualification, in-process checks, and pre-shipment inspection with dated photos/videos of your actual goods. Third-party inspection (SGS, Intertek, Bureau Veritas) can be arranged on request.",
  },
  {
    q: "How long does shipping take to my country?",
    a: "By air: same-day to Dubai, 2–4 days to USA and Europe. By sea: 3–6 days to Jebel Ali, 5–12 days across the Gulf, 16–24 days to North Europe, 18–28 days to the US East/West coasts. See our Destinations page for lane-by-lane detail.",
  },
  {
    q: "What happens if cargo is damaged or short-shipped?",
    a: "All cargo is insured options-wise — we offer marine/air cargo insurance on request. Claims are handled by us end-to-end with documented evidence from QC and loading photos.",
  },
  {
    q: "Can you source a product that's not in your catalogue?",
    a: "Yes — custom sourcing is a core service. Send the product spec, target price and destination; we'll quote from vetted suppliers within 2–4 working days.",
  },
];

export const INCOTERMS = [
  {
    code: "EXW",
    name: "Ex Works",
    who: "You arrange everything from our factory gate",
    best: "Experienced importers with their own forwarder in India",
  },
  {
    code: "FOB",
    name: "Free On Board",
    who: "We deliver onto the vessel; you take over at the Indian port",
    best: "Buyers with negotiated ocean/air rates",
  },
  {
    code: "CIF",
    name: "Cost, Insurance & Freight",
    who: "We ship and insure to your destination port",
    best: "Most buyers — predictable landed cost",
  },
  {
    code: "DDP",
    name: "Delivered Duty Paid",
    who: "We handle everything to your door, duties included",
    best: "First-time importers and e-commerce sellers",
  },
];

export const EXPORT_DOCS = [
  { name: "Commercial Invoice", note: "Customs valuation & payment reference" },
  { name: "Packing List", note: "Carton-wise weights, dims & marks" },
  { name: "Certificate of Origin", note: "Chamber-issued; preferential CoO where applicable" },
  { name: "Bill of Lading / AWB", note: "Negotiable or seaway, telex release available" },
  { name: "Phytosanitary Certificate", note: "For agro, produce & plant-based goods" },
  { name: "Fumigation Certificate", note: "Wood packing & agri cargo where required" },
  { name: "Health / Lab Test Reports", note: "FSSAI lab, NABL-accredited third parties" },
  { name: "Insurance Certificate", note: "Marine / air cargo cover on request" },
  { name: "FDA Prior Notice (USA)", note: "Filed before uplift for food shipments" },
  { name: "SABER / ESMA (Gulf)", note: "KSA & UAE conformity certificates" },
];

export const SOURCING_HUBS = [
  { city: "Unjha, Gujarat", focus: "Cumin, fennel, sesame — Asia's biggest spice mandi" },
  { city: "Ahmedabad & Surat", focus: "Textiles, denim, home linen & our HQ" },
  { city: "Ratnagiri & Junagadh", focus: "Alphonso mangoes and fresh produce" },
  { city: "Ludhiana & Rajkot", focus: "Engineering goods, fasteners, agri machinery" },
  { city: "Jaipur & Moradabad", focus: "Handicrafts, block prints, brass & metal decor" },
  { city: "Kanpur & Tirupur", focus: "Leather accessories & knit garments" },
];

export const MILESTONES = [
  { year: "2013", title: "Founded in Ahmedabad", text: "Started with spice consolidations to the Gulf — three pallets, one weekly flight." },
  { year: "2016", title: "First US food shipment", text: "FDA-registered lanes opened; added textiles and agro grains to the catalogue." },
  { year: "2019", title: "In-house QC lab", text: "Moisture, aflatoxin and grade testing brought in-house for faster dispatch." },
  { year: "2022", title: "European expansion", text: "Rotterdam & Hamburg ocean programs; CE/REACH documentation desk added." },
  { year: "2025", title: "350+ SKU catalogue", text: "Six categories, 25+ destination countries, daily air consolidations." },
];

export const TEAM = [
  { name: "Avinash N.", role: "Founder & Managing Director", detail: "15+ yrs in international trade; ex-freight forwarding" },
  { name: "Nikita P.", role: "Head of Sourcing & QC", detail: "Runs supplier audits and the pre-shipment inspection desk" },
  { name: "Kunal S.", role: "Documentation & Compliance", detail: "DGFT, customs and destination-market certifications" },
  { name: "Meera D.", role: "Logistics Coordination", detail: "Air & ocean bookings, tracking and last-mile partners" },
];

export const MARQUEE_ITEMS = [
  "🌶️ Spices", "🍚 Basmati Rice", "🥭 Alphonso Mangoes", "🧵 Cotton Textiles",
  "🏺 Handicrafts", "⚙️ Auto Parts", "🫘 Pulses & Lentils", "🧅 Fresh Onion",
  "👕 Ready Garments", "🔩 SS Hardware", "🌾 Millets", "🎨 Block Prints",
];

export const VALUES = [
  {
    icon: FileCheck,
    title: "Compliance-first",
    text: "Every shipment leaves with complete, verified documentation — no surprises at destination customs.",
  },
  {
    icon: PackageSearch,
    title: "Quality you can audit",
    text: "Photo-documented QC, third-party lab tests on request, and batch traceability from source to port.",
  },
  {
    icon: Plane,
    title: "Speed by air, scale by sea",
    text: "Daily air consolidations for urgent cargo; FCL/LCL ocean programs for volume buyers.",
  },
  {
    icon: Ship,
    title: "One partner, end to end",
    text: "Sourcing, QC, docs, freight, and last-mile — a single accountable team from India to your door.",
  },
];
