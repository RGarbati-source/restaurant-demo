import { useState, useEffect, useRef } from "react";
import { dishes, deliveryInfo } from "./data";
import Menu from "./components/Menu";
import Cart from "./components/Cart";
import PaymentModal from "./components/PaymentModal";
import { addToCart as addItem, cartItemCount } from "./utils/cartQuantity";
import "./App.css";

export default function App() {
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showPayment, setShowPayment] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const cartButtonRef = useRef(null);

  // Closing the cart panel or the payment dialog gives focus back to the cart button.
  function closeCart() {
    setCartOpen(false);
    cartButtonRef.current?.focus();
  }

  function closePayment() {
    setShowPayment(false);
    cartButtonRef.current?.focus();
  }

  useEffect(() => {
    if (!cartOpen) return;
    const onKeyDown = (e) => {
      if (e.key !== "Escape") return;
      setCartOpen(false);
      cartButtonRef.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [cartOpen]);

  function addToCart(dish) {
    setCart((current) => addItem(current, dish));
  }

  function removeFromCart(id) {
    setCart((current) => current.filter((item) => item.id !== id));
  }

  const cartCount = cartItemCount(cart);

  return (
    <div className="app">
      <header className="app-header">
        <div style={{display:"flex",alignItems:"center",gap:"12px"}}>
          <img src={`${import.meta.env.BASE_URL}deliveroo-logo.png`} alt="Deliveroo" height="36" />
          <h1>roo<span style={{color:"#1a271f"}}>food</span></h1>
          <span className="delivery-eta">
            <span className="eta-dot" />
            <span className="eta-icon">🛵</span>
            Delivery in {deliveryInfo.etaMin}–{deliveryInfo.etaMax} min
          </span>
        </div>
        <button
          type="button"
          ref={cartButtonRef}
          className="cart-badge-wrapper"
          aria-label={`Your order: ${cartCount} item${cartCount === 1 ? "" : "s"}`}
          aria-expanded={cartOpen}
          aria-controls="cart-panel"
          onClick={() => setCartOpen((open) => !open)}
        >
          <span className="cart-icon" aria-hidden="true">🛒</span>
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </button>
      </header>

      <main className="app-main">
        <Menu
          dishes={dishes}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          onAddToCart={addToCart}
        />
      </main>
      <div
        className={`cart-backdrop ${cartOpen ? "cart-backdrop--visible" : ""}`}
        aria-hidden="true"
        onClick={closeCart}
      />
      <Cart
        cart={cart}
        isOpen={cartOpen}
        onClose={closeCart}
        onRemove={removeFromCart}
        onCheckout={() => { setCartOpen(false); setShowPayment(true); }}
      />
      {showPayment && (
        <PaymentModal
          cart={cart}
          onClose={closePayment}
          onSuccess={() => { setCart([]); closePayment(); }}
        />
      )}
    </div>
  );
}
