const NP_JSON_URL = "https://api.novaposhta.ua/v2.0/json/";

export type NovaPoshtaJsonBase = {
  success: boolean;
  errors?: string[];
  data?: unknown;
};

/** Відділення (поштове відділення) — TypeOfWarehouseRef для getWarehouses */
export const NP_TYPE_WAREHOUSE_BRANCH = "841339c7-591a-42e2-8233-7a0a00f0ed6f";

export async function callNovaPoshta<T = unknown>(
  modelName: string,
  calledMethod: string,
  methodProperties: Record<string, unknown> = {},
): Promise<T> {
  const apiKey = process.env.NOVAPOSHTA_API_KEY ?? "";
  const res = await fetch(NP_JSON_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      apiKey,
      modelName,
      calledMethod,
      methodProperties,
    }),
    cache: "no-store",
  });
  const json = (await res.json()) as NovaPoshtaJsonBase & { data: T };
  if (!json.success) {
    throw new Error(
      Array.isArray(json.errors) ? json.errors.join("; ") : "Nova Poshta error",
    );
  }
  return json.data;
}
