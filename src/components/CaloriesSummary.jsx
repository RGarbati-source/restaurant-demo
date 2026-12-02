import Kcal from "./Kcal";
import { cartCalories, isCaloriesComplete, DAILY_REFERENCE_KCAL } from "../utils/calories";

// Total kcal for an order, shown in the cart, the payment summary and the receipt.
export default function CaloriesSummary({ cart, label = "Calories", showNote = true }) {
  if (cart.length === 0) return null;
  const total = cartCalories(cart);
  const complete = isCaloriesComplete(cart);

  return (
    <div className="calories-summary">
      <div className="calories-row">
        <span>{label}</span>
        <Kcal value={total} prefix={complete ? "" : "at least "} />
      </div>
      {showNote && (
        <p className="calories-note">
          Adults need around {DAILY_REFERENCE_KCAL.toLocaleString("en-GB")} kcal a day. Values are indicative.
        </p>
      )}
    </div>
  );
}
