export type DeliveryOption = {
  id: string;
  label: string;
  hint: string;
};

/** Код способа доставки: один для фронта и для сохранения в заказе */
export const deliveryOptions: DeliveryOption[] = [
  {
    id: "np-branch",
    label: "Новая почта — отделение",
    hint: "Населённый пункт и отделение из справочника Новой почты по Украине",
  },
  {
    id: "np-courier",
    label: "Новая почта — курьером",
    hint: "Населённый пункт и улица из справочника; дом и квартиру указываете вы",
  },
  {
    id: "np-postomat",
    label: "Новая почта — почтомат",
    hint: "Населённый пункт и почтомат из справочника Новой почты",
  },
  {
    id: "ukrposhta",
    label: "Укрпочта",
    hint: "Индекс отделения и полный адрес получателя",
  },
  {
    id: "meest",
    label: "Meest доставка",
    hint: "Пункт выдачи Meest или комментарий менеджеру",
  },
  {
    id: "samovyviz",
    label: "Самовывоз (Киев)",
    hint: "Заранее согласуем время — адрес уточним в сообщении к заказу",
  },
];

export function deliveryFeeDefault(): number {
  return 9.99;
}

export function resolveDeliveryLabel(id: string): string {
  return deliveryOptions.find((o) => o.id === id)?.label ?? id;
}
