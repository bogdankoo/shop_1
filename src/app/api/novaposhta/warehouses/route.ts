import {
  NP_TYPE_WAREHOUSE_BRANCH,
  callNovaPoshta,
} from "@/lib/novaposhta";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

type WarehouseRow = {
  Ref: string;
  Description: string;
  ShortAddress?: string;
  Number?: string;
  Phone?: string;
  TypeOfWarehouse?: string;
  PostalCodeUA?: string;
};

function isPostomatRow(w: WarehouseRow): boolean {
  const t = `${w.TypeOfWarehouse ?? ""} ${w.Description ?? ""}`.toLowerCase();
  return t.includes("поштомат");
}

/** Відділення / поштомати в населеному пункті (getWarehouses + SettlementRef) */
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const settlementRef = (searchParams.get("settlementRef") ?? "").trim();
  const kind = searchParams.get("kind") === "postomat" ? "postomat" : "branch";
  const q = (searchParams.get("q") ?? "").trim();

  if (!settlementRef) {
    return NextResponse.json({ error: "settlementRef обов'язковий" }, { status: 400 });
  }

  const base: Record<string, unknown> = {
    SettlementRef: settlementRef,
    Limit: 100,
    Page: "1",
  };

  try {
    let rows: WarehouseRow[] = [];

    if (kind === "branch") {
      const props = {
        ...base,
        TypeOfWarehouseRef: NP_TYPE_WAREHOUSE_BRANCH,
        ...(q.length >= 1 ? { FindByString: q } : {}),
      };
      rows = await callNovaPoshta<WarehouseRow[]>("Address", "getWarehouses", props);

      if (!Array.isArray(rows)) rows = [];

      if (rows.length === 0 && q.length >= 1) {
        const loose = await callNovaPoshta<WarehouseRow[]>("Address", "getWarehouses", {
          ...base,
          FindByString: q,
        });
        rows = (Array.isArray(loose) ? loose : []).filter((w) => !isPostomatRow(w));
      }
    } else {
      const find = q.length >= 1 ? q : "Поштомат";
      const props = { ...base, FindByString: find };
      rows = await callNovaPoshta<WarehouseRow[]>("Address", "getWarehouses", props);
      if (!Array.isArray(rows)) rows = [];
      rows = rows.filter(isPostomatRow);
    }

    const warehouses = rows.map((w) => ({
      ref: w.Ref,
      number: String(w.Number ?? "").trim(),
      description: String(w.Description ?? "").trim(),
      shortAddress: String(w.ShortAddress ?? w.Description ?? "").trim(),
      postalCode: String(w.PostalCodeUA ?? "").trim(),
    }));

    return NextResponse.json({ warehouses });
  } catch (e) {
    console.error("[novaposhta/warehouses]", e);
    const msg = e instanceof Error ? e.message : "Nova Poshta error";
    return NextResponse.json({ error: msg }, { status: 502 });
  }
}
