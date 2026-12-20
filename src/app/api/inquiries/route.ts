import { NextResponse } from "next/server";
import { sql } from "@/lib/db";

const KINDS = new Set(["submit", "claim", "closure", "featured"]);
const hits = new Map<string, number[]>();

function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || "local";
}

function limited(key: string): boolean {
  const now = Date.now();
  const windowMs = 60 * 60 * 1000;
  const recent = (hits.get(key) ?? []).filter((time) => now - time < windowMs);
  if (recent.length >= 8) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  return false;
}

function clean(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, max);
}

export async function POST(request: Request) {
  if (limited(clientKey(request))) {
    return NextResponse.json({ error: "Please wait before sending another note." }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Send the form as JSON." }, { status: 400 });
  }

  if (clean(body.company_website, 200)) {
    return NextResponse.json({ ok: true });
  }

  const kind = clean(body.kind, 20);
  const name = clean(body.name, 120);
  const email = clean(body.email, 160).toLowerCase();
  const shopName = clean(body.shopName, 160);
  const state = clean(body.state, 40);
  const website = clean(body.website, 300);
  const details = typeof body.details === "string" ? body.details.trim().slice(0, 4000) : "";

  if (!KINDS.has(kind) || name.length < 2 || details.length < 8) {
    return NextResponse.json({ error: "Add your name, a request type, and a few details." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  if (website && !/^https?:\/\/[^\s]+$/i.test(website)) {
    return NextResponse.json({ error: "Website links should start with http:// or https://." }, { status: 400 });
  }

  await sql(
    `insert into inquiries (kind, name, email, shop_name, state, website, details)
     values ($1, $2, $3, $4, $5, $6, $7)`,
    [kind, name, email, shopName || null, state || null, website || null, details],
  );

  return NextResponse.json({ ok: true });
}
