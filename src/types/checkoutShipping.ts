/** Поля адреси на checkout — синхрон з POST /api/orders та телеграмом */
export type CheckoutShippingState = {
  region: string;
  city: string;
  postalIndex: string;
  branchNumber: string;
  street: string;
  building: string;
  apartment: string;
  entrance: string;
  floor: string;
  npSettlementRef: string | null;
  npSettlementLabel: string;
  npWarehouseRef: string | null;
  npWarehouseLabel: string;
  npStreetRef: string | null;
  npStreetLabel: string;
};

export function emptyCheckoutShipping(): CheckoutShippingState {
  return {
    region: "",
    city: "",
    postalIndex: "",
    branchNumber: "",
    street: "",
    building: "",
    apartment: "",
    entrance: "",
    floor: "",
    npSettlementRef: null,
    npSettlementLabel: "",
    npWarehouseRef: null,
    npWarehouseLabel: "",
    npStreetRef: null,
    npStreetLabel: "",
  };
}

/** Клієнтська валідація адреси залежно від способу доставки */
export function validateCheckoutShipping(
  deliveryId: string,
  s: CheckoutShippingState,
): string | null {
  if (deliveryId === "np-branch" || deliveryId === "np-postomat") {
    if (!s.npSettlementRef) {
      return "Выберите населённый пункт из справочника Новой почты";
    }
    if (!s.npWarehouseRef) {
      return "Выберите отделение или почтомат из списка";
    }
    return null;
  }
  if (deliveryId === "np-courier") {
    if (!s.npSettlementRef) {
      return "Выберите населённый пункт из справочника Новой почты";
    }
    if (!s.street.trim()) {
      return "Укажите улицу (можно выбрать из подсказок)";
    }
    if (!s.building.trim()) {
      return "Укажите номер дома";
    }
    return null;
  }
  if (deliveryId === "ukrposhta" || deliveryId === "meest") {
    if (!s.city.trim()) return "Укажите населённый пункт";
    if (!s.postalIndex.trim()) return "Укажите почтовый индекс";
    if (!s.street.trim()) return "Укажите улицу";
    return null;
  }
  return null;
}
