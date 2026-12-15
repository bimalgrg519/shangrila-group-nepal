export const site = {
  name: "Shangrila Group Nepal",
  url: "https://www.shangrilagroupnepal.com",
  headline: "Building Opportunities. Creating Experiences.",
  tagline:
    "Bringing together projects, properties and professional services under the Shangrila Group Nepal identity.",
  positioning:
    "A diversified business group with interests in real estate, hospitality, construction, design and professional services.",
  address: "Baluwatar-04, Kathmandu, Nepal",
  phones: [
    { label: "+977 9712090849", href: "tel:+9779712090849" },
    { label: "01-4500036", href: "tel:+97714500036" },
  ],
  email: "shangrilagroupnepal@gmail.com",
  hotelUrl: "https://www.shangrilahotel.com",
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/businesses", label: "Businesses" },
  { href: "/projects", label: "Projects" },
  { href: "/law-firm", label: "Law Firm" },
  { href: "/news", label: "News" },
  { href: "/contact", label: "Contact" },
] as const;

export const apartmentUnits = [
  {
    type: "1BHK APT.",
    floors: "G.F.–10th",
    areaSqFt: 548,
    count: 11,
    totalSellableSqFt: 6028,
  },
  {
    type: "2BHK APT.-1",
    floors: "G.F.–10th",
    areaSqFt: 957,
    count: 11,
    totalSellableSqFt: 10527,
  },
  {
    type: "2BHK APT.-2",
    floors: "1st–10th",
    areaSqFt: 1011,
    count: 10,
    totalSellableSqFt: 10110,
  },
  {
    type: "2BHK APT.-3",
    floors: "2nd–9th",
    areaSqFt: 990,
    count: 8,
    totalSellableSqFt: 7920,
  },
  {
    type: "3BHK APT.",
    floors: "2nd–9th",
    areaSqFt: 1388,
    count: 8,
    totalSellableSqFt: 11104,
  },
  {
    type: "PENT HOUSE-1",
    floors: "11th",
    areaSqFt: 2185,
    count: 1,
    totalSellableSqFt: 2185,
  },
  {
    type: "PENT HOUSE-2",
    floors: "11th",
    areaSqFt: 1937,
    count: 1,
    totalSellableSqFt: 1937,
  },
] as const;

export const apartmentTotals = {
  units: 51,
  sellableSqFt: 49811,
  floors: "G + 11",
  projectAreaSqFt: 64450,
} as const;
