import { useEffect, useRef } from "react";
import { computeTotals, taxLabel } from "../pricing";
import { trapTab } from "../utils/focus";
import { lineCalories } from "../utils/calories";
import Kcal from "./Kcal";
import CaloriesSummary from "./CaloriesSummary";

export default function Cart({ cart, isOpen, onClose, onRemove, onCheckout }) {
  const { subtotal, tax, total } = computeTotals(cart);
  const panelRef = useRef(null);
  const closeRef = useRef(null);

  // Opening the panel moves keyboard focus into it.
  useEffect(() => {
    if (isOpen) closeRef.current?.focus();
  }, [isOpen]);

  return (
    <aside
      id="cart-panel"
      ref={panelRef}
      className={`cart ${isOpen ? "cart--open" : ""}`}
      aria-hidden={!isOpen}
      aria-label="Your order"
      inert={!isOpen}
      onKeyDown={(e) => trapTab(e, panelRef.current)}
    >
      <div className="cart-header">
        <h2>Your Order</h2>
        <button
          type="button"
          ref={closeRef}
          className="cart-close-btn"
          aria-label="Close order panel"
          onClick={onClose}
        >
          ✕
        </button>
      </div>

      {cart.length === 0 ? (
        <p className="cart-empty">No items yet.</p>
      ) : (
        <ul className="cart-list">
          {cart.map((item) => (
            <li key={item.id} className="cart-item">
              <span className="cart-item-emoji" aria-hidden="true">{item.emoji}</span>
              <div className="cart-item-details">
                <span className="cart-item-name">{item.name}</span>
                <span className="cart-item-qty">
                  x{item.quantity} · <Kcal value={lineCalories(item)} />
                </span>
              </div>
              <span className="cart-item-price">€{(item.price * item.quantity).toFixed(2)}</span>
              <button
                className="remove-btn"
                aria-label={`Remove ${item.name}`}
                onClick={() => onRemove(item.id)}
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="cart-totals">
        <div className="cart-totals-row">
          <span>Subtotal</span>
          <span>€{subtotal.toFixed(2)}</span>
        </div>
        <div className="cart-totals-row">
          <span>{taxLabel}</span>
          <span>€{tax.toFixed(2)}</span>
        </div>
        <div className="cart-totals-row total">
          <span>Total</span>
          <span>€{total.toFixed(2)}</span>
        </div>
      </div>

      <CaloriesSummary cart={cart} />

      <button
        className="checkout-btn"
        disabled={cart.length === 0}
        onClick={onCheckout}
      >
        Place Order
      </button>
    </aside>
  );
}
