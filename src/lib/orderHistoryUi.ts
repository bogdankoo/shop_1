/** Підписи статусів замовлення для профілю / історії */
export function orderStatusLabel(code: string) {
  switch (code.toUpperCase()) {
    case "PLACED":
      return "Принят в обработку";
    case "PAID":
      return "Оплачен";
    case "SHIPPED":
      return "Отправлен";
    case "DELIVERED":
      return "Получен";
    case "CANCELLED":
      return "Отменён";
    default:
      return code;
  }
}

export function ruOrdersPhrase(n: number): string {
  const mod100 = Math.abs(n) % 100;
  const mod10 = mod100 % 10;
  if (mod100 > 10 && mod100 < 20) return `${n} заказов`;
  if (mod10 === 1) return `${n} заказ`;
  if (mod10 >= 2 && mod10 <= 4) return `${n} заказа`;
  return `${n} заказов`;
}
