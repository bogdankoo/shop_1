"use client";

import useDebounce from "@/hooks/useDebounce";
import type { CheckoutShippingState } from "@/types/checkoutShipping";
import { useEffect, useState } from "react";

const inputCls =
  "w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gray-900";

type SettlementRow = {
  ref: string;
  label: string;
  mainDescription: string;
  area: string;
  region: string;
  warehouses: number;
  streetsAvailable: boolean;
};

type WarehouseOpt = {
  ref: string;
  number: string;
  description: string;
  shortAddress: string;
  postalCode: string;
};

type StreetOpt = {
  ref: string;
  label: string;
  description: string;
};

type Props = {
  deliveryId: string;
  shipping: CheckoutShippingState;
  onShippingChange: (patch: Partial<CheckoutShippingState>) => void;
};

function isNovaPoshtaDelivery(id: string) {
  return id === "np-branch" || id === "np-postomat" || id === "np-courier";
}

function addressHint(id: string): string | null {
  switch (id) {
    case "np-branch":
      return "Выберите город и отделение Новой почты из списков.";
    case "np-postomat":
      return "Выберите город и почтомат из списков.";
    case "np-courier":
      return "Выберите населённый пункт и улицу из списков, затем дом и квартиру.";
    case "ukrposhta":
      return "Укажите адрес для Укрпочты.";
    case "meest":
      return "Укажите адрес или пункт выдачи Meest.";
    default:
      return null;
  }
}

export default function CheckoutDeliveryAddressFields({
  deliveryId,
  shipping,
  onShippingChange,
}: Props) {
  const [settlementQuery, setSettlementQuery] = useState("");
  const debouncedSettlement = useDebounce(settlementQuery, 320);
  const [settlementRows, setSettlementRows] = useState<SettlementRow[]>([]);
  const [settlementLoading, setSettlementLoading] = useState(false);
  const [settlementOpen, setSettlementOpen] = useState(false);

  const [warehouseQuery, setWarehouseQuery] = useState("");
  const debouncedWarehouse = useDebounce(warehouseQuery, 320);
  const [warehouseRows, setWarehouseRows] = useState<WarehouseOpt[]>([]);
  const [warehouseLoading, setWarehouseLoading] = useState(false);
  const [warehouseOpen, setWarehouseOpen] = useState(false);

  const debouncedStreet = useDebounce(shipping.street, 320);

  const [streetRows, setStreetRows] = useState<StreetOpt[]>([]);
  const [streetLoading, setStreetLoading] = useState(false);
  const [streetOpen, setStreetOpen] = useState(false);

  useEffect(() => {
    if (!isNovaPoshtaDelivery(deliveryId)) return;
    if (debouncedSettlement.trim().length < 2) {
      /* eslint-disable react-hooks/set-state-in-effect -- скинути стан підказок без запиту */
      setSettlementLoading(false);
      setSettlementRows([]);
      /* eslint-enable react-hooks/set-state-in-effect */
      return;
    }
    let cancelled = false;
    setSettlementLoading(true);
    fetch(
      `/api/novaposhta/settlements?q=${encodeURIComponent(debouncedSettlement.trim())}`,
    )
      .then((r) => r.json())
      .then((j: { settlements?: SettlementRow[] }) => {
        if (!cancelled) setSettlementRows(j.settlements ?? []);
      })
      .catch(() => {
        if (!cancelled) setSettlementRows([]);
      })
      .finally(() => {
        if (!cancelled) setSettlementLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [debouncedSettlement, deliveryId]);

  useEffect(() => {
    if (deliveryId !== "np-branch" && deliveryId !== "np-postomat") return;
    if (!shipping.npSettlementRef) {
      /* eslint-disable react-hooks/set-state-in-effect -- нема населеного пункту НП */
      setWarehouseLoading(false);
      setWarehouseRows([]);
      /* eslint-enable react-hooks/set-state-in-effect */
      return;
    }
    let cancelled = false;
    setWarehouseLoading(true);
    const kind = deliveryId === "np-postomat" ? "postomat" : "branch";
    const q = debouncedWarehouse.trim();
    fetch(
      `/api/novaposhta/warehouses?settlementRef=${encodeURIComponent(shipping.npSettlementRef)}&kind=${kind}&q=${encodeURIComponent(q)}`,
    )
      .then((r) => r.json())
      .then((j: { warehouses?: WarehouseOpt[] }) => {
        if (!cancelled) setWarehouseRows(j.warehouses ?? []);
      })
      .catch(() => {
        if (!cancelled) setWarehouseRows([]);
      })
      .finally(() => {
        if (!cancelled) setWarehouseLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [
    deliveryId,
    shipping.npSettlementRef,
    debouncedWarehouse,
  ]);

  useEffect(() => {
    if (deliveryId !== "np-courier") return;
    if (!shipping.npSettlementRef || debouncedStreet.trim().length < 2) {
      /* eslint-disable react-hooks/set-state-in-effect -- нема бази для пошуку вулиць */
      setStreetLoading(false);
      setStreetRows([]);
      /* eslint-enable react-hooks/set-state-in-effect */
      return;
    }
    let cancelled = false;
    setStreetLoading(true);
    fetch(
      `/api/novaposhta/streets?settlementRef=${encodeURIComponent(shipping.npSettlementRef)}&q=${encodeURIComponent(debouncedStreet.trim())}`,
    )
      .then((r) => r.json())
      .then((j: { streets?: StreetOpt[] }) => {
        if (!cancelled) setStreetRows(j.streets ?? []);
      })
      .catch(() => {
        if (!cancelled) setStreetRows([]);
      })
      .finally(() => {
        if (!cancelled) setStreetLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [deliveryId, shipping.npSettlementRef, debouncedStreet]);

  function pickSettlement(row: SettlementRow) {
    const regionParts = [row.area, row.region].filter(Boolean).join(", ");
    onShippingChange({
      npSettlementRef: row.ref,
      npSettlementLabel: row.label,
      city: row.mainDescription || row.label,
      region: regionParts,
      npWarehouseRef: null,
      npWarehouseLabel: "",
      branchNumber: "",
      postalIndex: "",
      npStreetRef: null,
      npStreetLabel: "",
      street: "",
    });
    setSettlementQuery("");
    setSettlementOpen(false);
    setSettlementRows([]);
  }

  function pickWarehouse(w: WarehouseOpt) {
    onShippingChange({
      npWarehouseRef: w.ref,
      npWarehouseLabel: w.description,
      branchNumber: w.number,
      postalIndex: w.postalCode || "",
    });
    setWarehouseQuery("");
    setWarehouseOpen(false);
  }

  function pickStreet(s: StreetOpt) {
    onShippingChange({
      npStreetRef: s.ref,
      npStreetLabel: s.label,
      street: s.label,
    });
    setStreetOpen(false);
  }

  const subtitle = addressHint(deliveryId);

  return (
    <>
      <div className="pt-2 border-t border-gray-100">
        <h3 className="text-sm font-bold text-gray-900 mb-1">
          Адрес доставки
        </h3>
        {subtitle ? (
          <p className="text-xs text-gray-500 mb-5">{subtitle}</p>
        ) : null}

        {deliveryId === "samovyviz" ? (
          <p className="text-sm text-gray-600 bg-gray-50 rounded-xl border border-gray-100 px-4 py-3">
            Адрес и время самовывоза согласуем по телефону или уточните в
            комментарии к заказу.
          </p>
        ) : null}

        {(deliveryId === "ukrposhta" || deliveryId === "meest") && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-gray-600 mb-1.5">
                Область, район
              </label>
              <input
                className={inputCls}
                placeholder="Київська область"
                value={shipping.region}
                onChange={(e) =>
                  onShippingChange({ region: e.target.value })
                }
                autoComplete="address-level1"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-gray-600 mb-1.5">
                Населённый пункт <span className="text-red-500">*</span>
              </label>
              <input
                required
                className={inputCls}
                placeholder="Київ"
                value={shipping.city}
                onChange={(e) => onShippingChange({ city: e.target.value })}
                autoComplete="address-level2"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">
                Почтовый индекс <span className="text-red-500">*</span>
              </label>
              <input
                required
                className={inputCls}
                inputMode="numeric"
                placeholder="01001"
                value={shipping.postalIndex}
                onChange={(e) =>
                  onShippingChange({ postalIndex: e.target.value })
                }
                autoComplete="postal-code"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">
                Номер отделения связи (если есть)
              </label>
              <input
                className={inputCls}
                placeholder="12"
                value={shipping.branchNumber}
                onChange={(e) =>
                  onShippingChange({ branchNumber: e.target.value })
                }
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-gray-600 mb-1.5">
                Улица <span className="text-red-500">*</span>
              </label>
              <input
                required
                className={inputCls}
                placeholder="вул. Хрещатик"
                value={shipping.street}
                onChange={(e) =>
                  onShippingChange({ street: e.target.value })
                }
                autoComplete="address-line1"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">
                Дом, корпус
              </label>
              <input
                className={inputCls}
                placeholder="15, корп. 2"
                value={shipping.building}
                onChange={(e) =>
                  onShippingChange({ building: e.target.value })
                }
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">
                Квартира или офис
              </label>
              <input
                className={inputCls}
                placeholder="44"
                value={shipping.apartment}
                onChange={(e) =>
                  onShippingChange({ apartment: e.target.value })
                }
                autoComplete="address-line2"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">
                Подъезд
              </label>
              <input
                className={inputCls}
                placeholder="3"
                value={shipping.entrance}
                onChange={(e) =>
                  onShippingChange({ entrance: e.target.value })
                }
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">
                Этаж
              </label>
              <input
                className={inputCls}
                placeholder="7"
                value={shipping.floor}
                onChange={(e) => onShippingChange({ floor: e.target.value })}
              />
            </div>
          </div>
        )}

        {isNovaPoshtaDelivery(deliveryId) && (
          <div className="space-y-6">
            <div className="relative">
              <label className="block text-xs font-medium text-gray-600 mb-1.5">
                Населённый пункт (Новая почта){" "}
                <span className="text-red-500">*</span>
              </label>
              {shipping.npSettlementRef ? (
                <div className="flex flex-wrap items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5">
                  <p className="text-sm text-gray-900 flex-1 min-w-0">
                    {shipping.npSettlementLabel}
                  </p>
                  <button
                    type="button"
                    className="text-xs font-semibold text-gray-600 hover:text-black shrink-0"
                    onClick={() => {
                      onShippingChange({
                        npSettlementRef: null,
                        npSettlementLabel: "",
                        city: "",
                        region: "",
                        npWarehouseRef: null,
                        npWarehouseLabel: "",
                        branchNumber: "",
                        postalIndex: "",
                        npStreetRef: null,
                        npStreetLabel: "",
                        street: "",
                      });
                      setSettlementQuery("");
                    }}
                  >
                    Изменить
                  </button>
                </div>
              ) : (
                <>
                  <input
                    className={inputCls}
                    placeholder="Начните ввод: Київ, Львів, Одеса…"
                    value={settlementQuery}
                    onChange={(e) => {
                      setSettlementQuery(e.target.value);
                      setSettlementOpen(true);
                    }}
                    onFocus={() => setSettlementOpen(true)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") e.preventDefault();
                    }}
                    autoComplete="off"
                  />
                  {settlementOpen && settlementQuery.trim().length >= 2 ? (
                    <div className="absolute z-20 mt-1 w-full max-h-60 overflow-auto rounded-xl border border-gray-200 bg-white shadow-lg">
                      {settlementLoading ? (
                        <p className="px-4 py-3 text-sm text-gray-500">
                          Поиск…
                        </p>
                      ) : settlementRows.length === 0 ? (
                        <p className="px-4 py-3 text-sm text-gray-500">
                          Ничего не найдено
                        </p>
                      ) : (
                        <ul className="py-1">
                          {settlementRows.map((row) => (
                            <li key={row.ref}>
                              <button
                                type="button"
                                className="w-full text-left px-4 py-2.5 text-sm hover:bg-gray-50"
                                onMouseDown={(e) => e.preventDefault()}
                                onClick={() => pickSettlement(row)}
                              >
                                <span className="text-gray-900 block">
                                  {row.label}
                                </span>
                                {row.warehouses > 0 ? (
                                  <span className="text-[11px] text-gray-400">
                                    отделений НП: {row.warehouses}
                                  </span>
                                ) : null}
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ) : null}
                </>
              )}
            </div>

            {(deliveryId === "np-branch" || deliveryId === "np-postomat") &&
            shipping.npSettlementRef ? (
              <div className="relative">
                <label className="block text-xs font-medium text-gray-600 mb-1.5">
                  {deliveryId === "np-postomat"
                    ? "Почтомат"
                    : "Отделение Новой почты"}{" "}
                  <span className="text-red-500">*</span>
                </label>
                {shipping.npWarehouseRef ? (
                  <div className="flex flex-wrap items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-900 line-clamp-2">
                        {shipping.npWarehouseLabel}
                      </p>
                      {shipping.branchNumber ? (
                        <p className="text-xs text-gray-500 mt-0.5">
                          №{shipping.branchNumber}
                          {shipping.postalIndex
                            ? ` · индекс ${shipping.postalIndex}`
                            : ""}
                        </p>
                      ) : null}
                    </div>
                    <button
                      type="button"
                      className="text-xs font-semibold text-gray-600 hover:text-black shrink-0"
                      onClick={() => {
                        onShippingChange({
                          npWarehouseRef: null,
                          npWarehouseLabel: "",
                          branchNumber: "",
                          postalIndex: "",
                        });
                        setWarehouseQuery("");
                      }}
                    >
                      Изменить
                    </button>
                  </div>
                ) : (
                  <>
                    <input
                      className={inputCls}
                      placeholder={
                        deliveryId === "np-postomat"
                          ? "Поиск почтомата: номер или улица…"
                          : "Поиск отделения: номер или улица…"
                      }
                      value={warehouseQuery}
                      onChange={(e) => {
                        setWarehouseQuery(e.target.value);
                        setWarehouseOpen(true);
                      }}
                      onFocus={() => setWarehouseOpen(true)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") e.preventDefault();
                      }}
                      autoComplete="off"
                    />
                    {warehouseOpen ? (
                      <div className="absolute z-20 mt-1 w-full max-h-64 overflow-auto rounded-xl border border-gray-200 bg-white shadow-lg">
                        {warehouseLoading ? (
                          <p className="px-4 py-3 text-sm text-gray-500">
                            Загрузка списка…
                          </p>
                        ) : warehouseRows.length === 0 ? (
                          <p className="px-4 py-3 text-sm text-gray-500">
                            Нет подходящих пунктов — измените запрос
                          </p>
                        ) : (
                          <ul className="py-1">
                            {warehouseRows.map((w) => (
                              <li key={w.ref}>
                                <button
                                  type="button"
                                  className="w-full text-left px-4 py-2.5 text-sm hover:bg-gray-50"
                                  onMouseDown={(e) => e.preventDefault()}
                                  onClick={() => pickWarehouse(w)}
                                >
                                  <span className="text-gray-900 block">
                                    {w.shortAddress || w.description}
                                  </span>
                                  <span className="text-[11px] text-gray-400">
                                    №{w.number}
                                    {w.postalCode ? ` · ${w.postalCode}` : ""}
                                  </span>
                                </button>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ) : null}
                  </>
                )}
              </div>
            ) : null}

            {deliveryId === "np-courier" && shipping.npSettlementRef ? (
              <div className="space-y-4">
                <div className="relative">
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">
                    Улица <span className="text-red-500">*</span>
                  </label>
                  <input
                    className={inputCls}
                    placeholder="Начните ввод: Хрещатик, Бандери…"
                    value={shipping.street}
                    onChange={(e) => {
                      const v = e.target.value;
                      onShippingChange({
                        street: v,
                        npStreetRef: null,
                        npStreetLabel: "",
                      });
                      setStreetOpen(true);
                    }}
                    onFocus={() => {
                      if (!shipping.npStreetRef) setStreetOpen(true);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") e.preventDefault();
                    }}
                    autoComplete="off"
                  />
                  {streetOpen &&
                  !shipping.npStreetRef &&
                  debouncedStreet.trim().length >= 2 ? (
                    <div className="absolute z-20 mt-1 w-full max-h-52 overflow-auto rounded-xl border border-gray-200 bg-white shadow-lg">
                      {streetLoading ? (
                        <p className="px-4 py-3 text-sm text-gray-500">
                          Поиск улиц…
                        </p>
                      ) : streetRows.length === 0 ? (
                        <p className="px-4 py-3 text-sm text-gray-500">
                          Улицы не найдены — можно дописать адрес вручную ниже
                        </p>
                      ) : (
                        <ul className="py-1">
                          {streetRows.map((s) => (
                            <li key={s.ref}>
                              <button
                                type="button"
                                className="w-full text-left px-4 py-2.5 text-sm hover:bg-gray-50"
                                onMouseDown={(e) => e.preventDefault()}
                                onClick={() => pickStreet(s)}
                              >
                                {s.label}
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ) : null}
                  {shipping.npStreetRef ? (
                    <button
                      type="button"
                      className="mt-2 text-xs font-semibold text-gray-600 hover:text-black"
                      onClick={() => {
                        onShippingChange({
                          npStreetRef: null,
                          npStreetLabel: "",
                          street: "",
                        });
                      }}
                    >
                      Очистить улицу
                    </button>
                  ) : null}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">
                      Дом, корпус <span className="text-red-500">*</span>
                    </label>
                    <input
                      required
                      className={inputCls}
                      placeholder="15, корп. 2"
                      value={shipping.building}
                      onChange={(e) =>
                        onShippingChange({ building: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">
                      Квартира или офис
                    </label>
                    <input
                      className={inputCls}
                      placeholder="44"
                      value={shipping.apartment}
                      onChange={(e) =>
                        onShippingChange({ apartment: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">
                      Подъезд
                    </label>
                    <input
                      className={inputCls}
                      placeholder="3"
                      value={shipping.entrance}
                      onChange={(e) =>
                        onShippingChange({ entrance: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">
                      Этаж
                    </label>
                    <input
                      className={inputCls}
                      placeholder="7"
                      value={shipping.floor}
                      onChange={(e) =>
                        onShippingChange({ floor: e.target.value })
                      }
                    />
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        )}
      </div>
    </>
  );
}
