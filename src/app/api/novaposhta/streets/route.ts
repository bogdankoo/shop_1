import { callNovaPoshta } from "@/lib/novaposhta";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

type StreetBlock = {
  TotalCount?: number;
  Addresses?: Array<{
    SettlementRef: string;
    SettlementStreetRef: string;
    Present: string;
    SettlementStreetDescription: string;
  }>;
};

/** Пошук вулиць у населеному пункті */
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const settlementRef = (searchParams.get("settlementRef") ?? "").trim();
  const q = (searchParams.get("q") ?? "").trim();

  if (!settlementRef) {
    return NextResponse.json({ error: "settlementRef обов'язковий" }, { status: 400 });
  }
  if (q.length < 2) {
    return NextResponse.json({ streets: [] as const });
  }

  try {
    const data = await callNovaPoshta<StreetBlock[]>(
      "Address",
      "searchSettlementStreets",
      {
        SettlementRef: settlementRef,
        StreetName: q,
        Limit: 30,
      },
    );

    const streets: Array<{
      ref: string;
      label: string;
      description: string;
    }> = [];

    for (const block of Array.isArray(data) ? data : []) {
      for (const a of block.Addresses ?? []) {
        if (!a?.SettlementStreetRef || !a.Present) continue;
        streets.push({
          ref: a.SettlementStreetRef,
          label: a.Present,
          description: a.SettlementStreetDescription ?? "",
        });
      }
    }

    return NextResponse.json({ streets });
  } catch (e) {
    console.error("[novaposhta/streets]", e);
    return NextResponse.json(
      { error: "Помилка пошуку вулиць" },
      { status: 502 },
    );
  }
}
