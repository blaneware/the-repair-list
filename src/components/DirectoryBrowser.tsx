"use client";

import { useMemo, useState } from "react";
import { ShopCard } from "@/components/ShopCard";
import {
  BRAND_FILTERS,
  REGIONS,
  SERVICE_LABELS,
  SPECIALTY_LABELS,
  STATUS_LABELS,
  stateName,
} from "@/lib/labels";
import type { ServiceOption, Shop, ShopStatus, Specialty } from "@/lib/types";

type Props = {
  shops: Shop[];
  initialState?: string;
  initialBrand?: string;
  initialService?: ServiceOption | "";
  initialSpecialty?: Specialty | "";
  heading?: string;
};

export function DirectoryBrowser({
  shops,
  initialState = "",
  initialBrand = "",
  initialService = "",
  initialSpecialty = "",
}: Props) {
  const [query, setQuery] = useState("");
  const [state, setState] = useState(initialState);
  const [region, setRegion] = useState("");
  const [brand, setBrand] = useState(initialBrand);
  const [specialty, setSpecialty] = useState<Specialty | "">(initialSpecialty);
  const [service, setService] = useState<ServiceOption | "">(initialService);
  const [status, setStatus] = useState<ShopStatus | "">("");

  const states = useMemo(
    () => [...new Set(shops.map((shop) => shop.state))].sort(),
    [shops],
  );

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return shops.filter((shop) => {
      if (state && shop.state !== state) return false;
      if (region && !(REGIONS[region] ?? []).includes(shop.state)) return false;
      if (brand && !shop.brands.includes(brand)) return false;
      if (specialty && !shop.specialties.includes(specialty)) return false;
      if (service && !shop.services.includes(service)) return false;
      if (status && shop.status !== status) return false;
      if (!needle) return true;
      const haystack = [
        shop.name,
        shop.city ?? "",
        shop.state,
        stateName(shop.state),
        shop.summary,
        shop.brands.join(" "),
        shop.brandsNote ?? "",
        shop.address ?? "",
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(needle);
    });
  }, [shops, query, state, region, brand, specialty, service, status]);

  return (
    <div>
      <div className="toolbar">
        <label>
          <span className="sr-only">Search shops</span>
          <input
            className="search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search shop, city, state, or brand"
            autoComplete="off"
          />
        </label>
        <div className="filters">
          <label>
            State
            <select value={state} onChange={(event) => setState(event.target.value)}>
              <option value="">All states</option>
              {states.map((code) => (
                <option key={code} value={code}>
                  {stateName(code)}
                </option>
              ))}
            </select>
          </label>
          <label>
            Region
            <select value={region} onChange={(event) => setRegion(event.target.value)}>
              <option value="">All regions</option>
              {Object.keys(REGIONS).map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Brand
            <select value={brand} onChange={(event) => setBrand(event.target.value)}>
              <option value="">Any listed brand</option>
              {BRAND_FILTERS.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Status
            <select
              value={status}
              onChange={(event) => setStatus(event.target.value as ShopStatus | "")}
            >
              <option value="">Any status</option>
              {(Object.keys(STATUS_LABELS) as ShopStatus[]).map((key) => (
                <option key={key} value={key}>
                  {STATUS_LABELS[key]}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="chips" role="group" aria-label="Specialties">
          {(Object.keys(SPECIALTY_LABELS) as Specialty[]).map((key) => (
            <button
              key={key}
              type="button"
              className="chip"
              aria-pressed={specialty === key}
              onClick={() => setSpecialty(specialty === key ? "" : key)}
            >
              {SPECIALTY_LABELS[key]}
            </button>
          ))}
        </div>
        <div className="chips" role="group" aria-label="Service options">
          {(Object.keys(SERVICE_LABELS) as ServiceOption[]).map((key) => (
            <button
              key={key}
              type="button"
              className="chip"
              aria-pressed={service === key}
              onClick={() => setService(service === key ? "" : key)}
            >
              {SERVICE_LABELS[key]}
            </button>
          ))}
        </div>
      </div>
      <div className="result-meta">
        <p>
          {filtered.length} {filtered.length === 1 ? "shop" : "shops"}
        </p>
        <p>Brand filters match brands named on the shop’s own pages.</p>
      </div>
      {filtered.length === 0 ? (
        <p className="notice">No shops match those filters. Try a wider search, or suggest a shop.</p>
      ) : (
        <ul className="shop-list">
          {filtered.map((shop) => (
            <ShopCard key={shop.slug} shop={shop} />
          ))}
        </ul>
      )}
    </div>
  );
}
