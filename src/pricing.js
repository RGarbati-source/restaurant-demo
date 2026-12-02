import { cartSubtotal } from "./utils/cartQuantity.js";

export const TAX_RATE = 0.2;

export function computeTotals(cart) {
  const subtotal = cartSubtotal(cart);
  const tax = subtotal * TAX_RATE;
  return { subtotal, tax, total: subtotal + tax };
}

export const taxLabel = `Tax (${Math.round(TAX_RATE * 100)}%)`;
