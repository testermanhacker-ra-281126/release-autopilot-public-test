export function checkoutQuote(subtotal, express = false) {
  const amount = Number(subtotal);
  if (!Number.isFinite(amount) || amount < 0) {
    throw new TypeError("subtotal must be a non-negative number");
  }

  const shipping = express ? 12 : amount >= 50 ? 0 : 5;
  return {
    subtotal: amount,
    shipping,
    total: amount + shipping,
    deliveryDays: express ? 1 : 4,
  };
}
