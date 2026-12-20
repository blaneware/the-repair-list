export type Specialty = "vintage" | "sergers" | "embroidery" | "industrial" | "longarm";
export type ServiceOption = "mail-in" | "drop-off" | "house-calls";
export type ShopStatus = "accepting" | "waitlist" | "confirm";

export type Phone = {
  label: string;
  number: string;
};

export type Shop = {
  slug: string;
  name: string;
  city: string | null;
  state: string;
  address: string | null;
  phones: Phone[];
  email: string | null;
  website: string | null;
  brands: string[];
  brandsNote: string | null;
  specialties: Specialty[];
  services: ServiceOption[];
  status: ShopStatus;
  mailInPolicy: string | null;
  turnaround: string | null;
  summary: string;
  notes: string[];
  lastVerified: string;
  sources: string[];
  unverified: string[];
};

export type ShopDataset = {
  updated: string;
  verificationNote: string;
  shops: Shop[];
};
