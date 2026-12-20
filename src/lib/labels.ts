import type { ServiceOption, ShopStatus, Specialty } from "./types";

export const SPECIALTY_LABELS: Record<Specialty, string> = {
  vintage: "Vintage / antique",
  sergers: "Sergers",
  embroidery: "Embroidery",
  industrial: "Industrial",
  longarm: "Longarm",
};

export const SERVICE_LABELS: Record<ServiceOption, string> = {
  "mail-in": "Mail-in repair",
  "drop-off": "In-shop drop-off",
  "house-calls": "House calls",
};

export const STATUS_LABELS: Record<ShopStatus, string> = {
  accepting: "Accepting drop-off",
  waitlist: "Waitlist",
  confirm: "Call to confirm",
};

export const BRAND_FILTERS = [
  "Singer",
  "Bernina",
  "Brother",
  "Janome",
  "Kenmore",
  "Pfaff",
  "Juki",
  "Baby Lock",
  "Husqvarna Viking",
  "Elna",
  "Consew",
] as const;

export const REGIONS: Record<string, string[]> = {
  Northeast: ["CT", "ME", "MA", "NH", "NJ", "NY", "PA", "RI", "VT"],
  South: ["AL", "AR", "DC", "DE", "FL", "GA", "KY", "LA", "MD", "MS", "NC", "OK", "SC", "TN", "TX", "VA", "WV"],
  Midwest: ["IA", "IL", "IN", "KS", "MI", "MN", "MO", "ND", "NE", "OH", "SD", "WI"],
  West: ["AK", "AZ", "CA", "CO", "HI", "ID", "MT", "NM", "NV", "OR", "UT", "WA", "WY"],
};

export const STATE_NAMES: Record<string, string> = {
  AL: "Alabama",
  AK: "Alaska",
  AZ: "Arizona",
  AR: "Arkansas",
  CA: "California",
  CO: "Colorado",
  CT: "Connecticut",
  DE: "Delaware",
  DC: "District of Columbia",
  FL: "Florida",
  GA: "Georgia",
  HI: "Hawaii",
  ID: "Idaho",
  IL: "Illinois",
  IN: "Indiana",
  IA: "Iowa",
  KS: "Kansas",
  KY: "Kentucky",
  LA: "Louisiana",
  ME: "Maine",
  MD: "Maryland",
  MA: "Massachusetts",
  MI: "Michigan",
  MN: "Minnesota",
  MS: "Mississippi",
  MO: "Missouri",
  MT: "Montana",
  NE: "Nebraska",
  NV: "Nevada",
  NH: "New Hampshire",
  NJ: "New Jersey",
  NM: "New Mexico",
  NY: "New York",
  NC: "North Carolina",
  ND: "North Dakota",
  OH: "Ohio",
  OK: "Oklahoma",
  OR: "Oregon",
  PA: "Pennsylvania",
  RI: "Rhode Island",
  SC: "South Carolina",
  SD: "South Dakota",
  TN: "Tennessee",
  TX: "Texas",
  UT: "Utah",
  VT: "Vermont",
  VA: "Virginia",
  WA: "Washington",
  WV: "West Virginia",
  WI: "Wisconsin",
  WY: "Wyoming",
};

export function stateName(code: string): string {
  return STATE_NAMES[code] ?? code;
}

export function stateSlug(code: string): string {
  return stateName(code).toLowerCase().replace(/\s+/g, "-");
}

export function brandSlug(brand: string): string {
  return brand.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function regionForState(code: string): string | null {
  for (const [region, states] of Object.entries(REGIONS)) {
    if (states.includes(code)) return region;
  }
  return null;
}
