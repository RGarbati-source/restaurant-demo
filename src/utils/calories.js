// Calorie helpers. Every dish carries an integer `kcal` per portion.

export const DAILY_REFERENCE_KCAL = 2000;

function hasKcal(item) {
  return Number.isFinite(item.kcal);
}

// kcal for one cart line (portion × quantity), or null when the dish has no value.
export function lineCalories(item) {
  return hasKcal(item) ? item.kcal * item.quantity : null;
}

// Sum of the known values; dishes without a value are left out (see isCaloriesComplete).
export function cartCalories(cart) {
  return cart.reduce((sum, item) => sum + (lineCalories(item) ?? 0), 0);
}

export function isCaloriesComplete(cart) {
  return cart.every(hasKcal);
}

export function formatKcal(value) {
  return `${value.toLocaleString("en-GB")} kcal`;
}
