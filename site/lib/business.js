// Master business data — single source of truth for NAP, services, locations.
// NAP must stay identical everywhere (site, schema, llm.txt): edit HERE or in Admin → Settings.

export const BUSINESS = {
  name: "SANGHA BRO'S CONCRETE INC.",
  phone: "226-883-2185",
  phoneHref: "+12268832185",
  whatsapp: "12268832185",
  whatsappPrefill:
    "Hi SANGHA BRO'S CONCRETE INC., I'd like a free quote. I can send 3 photos of my project.",
  email: "sanghabrosconcrete@gmail.com",
  address: {
    street: "8 Huttonville Dr",
    city: "Brampton",
    province: "ON",
    postal: "L6X 0C1",
    country: "CA",
  },
  hours: "Mon–Sat · 7am–7pm",
  founded: "Family-owned · Brampton HQ",
  languages: ["English", "Punjabi"],
  differentiators: [
    "Punjabi-speaking family team",
    "Permits + drawings handled in-house",
    "Side entrance + egress window + slab bundled for legal second units",
    "Brampton-based, GTA-wide service",
    "Free estimates",
    "WSIB-insured crews",
  ],
  serviceArea: [
    "Brampton",
    "Mississauga",
    "Caledon",
    "Georgetown",
    "Milton",
    "Vaughan",
    "Etobicoke",
    "Toronto",
    "GTA",
  ],
};

export const SERVICES = [
  {
    slug: "basement-side-entrance",
    name: "Side Entrance",
    formKey: "side-entrance",
    short: "Below-grade basement entrances with excavation, poured concrete stairs, waterproofing and permits.",
    icon: "stairs",
  },
  {
    slug: "side-door-installation",
    name: "Side Door",
    formKey: "side-door",
    short: "Above-grade and garage-side door cut-outs — steel entry doors, lintels, fire-rated options for second units.",
    icon: "door",
  },
  {
    slug: "egress-windows",
    name: "Enlargement of Windows",
    formKey: "egress",
    short: "Window enlargement and OBC-compliant egress windows cut into poured concrete foundation walls.",
    icon: "window",
  },
  {
    slug: "concrete-slabs",
    name: "Concrete Slabs",
    formKey: "slab",
    short: "Basement floor slabs, garage slabs, shed pads and flatwork — 32 MPa air-entrained concrete.",
    icon: "slab",
  },
  {
    slug: "city-permits",
    name: "City Permits",
    formKey: "permits",
    short: "Building permit drawings and applications handled in-house — Brampton Building Division and GTA municipalities.",
    icon: "permit",
  },
];

export const LOCATIONS = [
  { slug: "mississauga", name: "Mississauga" },
  { slug: "caledon", name: "Caledon" },
  { slug: "georgetown", name: "Georgetown" },
  { slug: "milton", name: "Milton" },
  { slug: "vaughan", name: "Vaughan" },
  { slug: "etobicoke", name: "Etobicoke" },
  { slug: "toronto", name: "Toronto" },
  { slug: "gta", name: "GTA" },
];

export function waLink(message = BUSINESS.whatsappPrefill) {
  return `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function fullAddress() {
  const a = BUSINESS.address;
  return `${a.street}, ${a.city}, ${a.province} ${a.postal}`;
}
