export const PROMO_CODE = 'SALE20';
export const DISCOUNT_PERCENT = 20;
export const DELIVERY_RUB = 1500;

export interface SummaryLine {
  price: number;
  quantity: number;
}

export function summarize(lines: SummaryLine[], promoApplied: boolean) {
  const subtotal = lines.reduce(
    (sum, line) => sum + line.price * line.quantity,
    0,
  );
  const discount = promoApplied
    ? Math.round((subtotal * DISCOUNT_PERCENT) / 100)
    : 0;
  const delivery = lines.length > 0 ? DELIVERY_RUB : 0;
  return {
    subtotal,
    discount,
    delivery,
    total: subtotal - discount + delivery,
  };
}

export function isPromoCode(code: string) {
  return code.trim().toUpperCase() === PROMO_CODE;
}
