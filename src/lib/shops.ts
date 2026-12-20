import dataset from "@/data/shops.json";
import { brandSlug, stateSlug } from "./labels";
import type { Shop, ShopDataset } from "./types";

const data = dataset as ShopDataset;

export function getDataset(): ShopDataset {
  return data;
}

export function getShops(): Shop[] {
  return [...data.shops].sort((a, b) => {
    const state = a.state.localeCompare(b.state);
    if (state !== 0) return state;
    return a.name.localeCompare(b.name);
  });
}

export function getShop(slug: string): Shop | undefined {
  return data.shops.find((shop) => shop.slug === slug);
}

export function getStatesWithShops(): { code: string; slug: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const shop of data.shops) {
    counts.set(shop.state, (counts.get(shop.state) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([code, count]) => ({ code, slug: stateSlug(code), count }))
    .sort((a, b) => a.slug.localeCompare(b.slug));
}

export function getStateBySlug(slug: string): { code: string; slug: string; shops: Shop[] } | undefined {
  const match = getStatesWithShops().find((state) => state.slug === slug);
  if (!match) return undefined;
  return {
    code: match.code,
    slug: match.slug,
    shops: getShops().filter((shop) => shop.state === match.code),
  };
}

export function getBrandsWithShops(): { name: string; slug: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const shop of data.shops) {
    for (const brand of shop.brands) {
      counts.set(brand, (counts.get(brand) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .map(([name, count]) => ({ name, slug: brandSlug(name), count }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function getBrandBySlug(slug: string): { name: string; slug: string; shops: Shop[] } | undefined {
  const match = getBrandsWithShops().find((brand) => brand.slug === slug);
  if (!match) return undefined;
  return {
    name: match.name,
    slug: match.slug,
    shops: getShops().filter((shop) => shop.brands.includes(match.name)),
  };
}

export function getMailInShops(): Shop[] {
  return getShops().filter((shop) => shop.services.includes("mail-in"));
}

export function getVintageShops(): Shop[] {
  return getShops().filter((shop) => shop.specialties.includes("vintage"));
}

export function locationLine(shop: Shop): string {
  if (shop.city) return `${shop.city}, ${shop.state}`;
  return shop.state;
}
