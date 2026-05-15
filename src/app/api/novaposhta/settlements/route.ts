import { callNovaPoshta } from "@/lib/novaposhta";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

type SearchBlock = {
  TotalCount?: number;
  Addresses?: Array<{
    Ref: string;
    Present: string;
    MainDescription: string;
    Area: string;
    Region: string;
    DeliveryCity?: string;
    Warehouses?: number;
    AddressDeliveryAllowed?: boolean;
    StreetsAvailability?: boolean;
  }>;
};

/** Пошук населених пунктів (може працювати й без API-ключа) */
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = (searchParams.get("q") ?? "").trim();
  if (q.length < 2) {
    return NextResponse.json({ settlements: [] as const });
  }

  try {
    const data = await callNovaPoshta<SearchBlock[]>(
      "Address",
      "searchSettlements",
      {
        CityName: q,
        Limit: 25,
      },
    );

    const settlements: Array<{
      ref: string;
      label: string;
      mainDescription: string;
      area: string;
      region: string;
      warehouses: number;
      streetsAvailable: boolean;
    }> = [];

    for (const block of Array.isArray(data) ? data : []) {
      for (const a of block.Addresses ?? []) {
        if (!a?.Ref || !a.Present) continue;
        settlements.push({
          ref: a.Ref,
          label: a.Present,
          mainDescription: a.MainDescription ?? "",
          area: a.Area ?? "",
          region: a.Region ?? "",
          warehouses: typeof a.Warehouses === "number" ? a.Warehouses : 0,
          streetsAvailable: Boolean(a.StreetsAvailability),
        });
      }
    }

    return NextResponse.json({ settlements });
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    /* НП не приймає латиницю/короткі рядки на кшталт "rb" — не логувати як 502 */
    if (/invalid characters/i.test(msg)) {
      return NextResponse.json({ settlements: [] as const });
    }
    console.error("[novaposhta/settlements]", e);
    return NextResponse.json(
      { error: "Помилка пошуку населених пунктів" },
      { status: 502 },
    );
  }
}
