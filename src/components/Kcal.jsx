import { formatKcal } from "../utils/calories";

// Shows "1,250 kcal" and lets screen readers hear "1,250 kilocalories".
export default function Kcal({ value, prefix = "", className = "" }) {
  if (value == null) {
    return (
      <span className={`kcal ${className}`}>
        <span aria-hidden="true">kcal n/a</span>
        <span className="sr-only">calories not available</span>
      </span>
    );
  }
  return (
    <span className={`kcal ${className}`}>
      <span aria-hidden="true">{prefix}{formatKcal(value)}</span>
      <span className="sr-only">{prefix}{value.toLocaleString("en-GB")} kilocalories</span>
    </span>
  );
}
