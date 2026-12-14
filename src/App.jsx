import { useState, useMemo } from "react";
import Catalog from "./components/Catalog";
import CartSummary from "./components/CartSummary";
import CheckoutFlow from "./components/CheckoutFlow";
import HealthStatus from "./components/HealthStatus";
import SearchBar from "./components/SearchBar";
import { useCart } from "./hooks/useCart";
import { useCheckout } from "./hooks/useCheckout";
import { useServerHealth } from "./hooks/useServerHealth";
import { useProducts } from "./hooks/useProducts";
import { useDebouncedValue } from "./hooks/useDebouncedValue";
import { filterMenu } from "./menuEngine";
import { submitOrder } from "./api/orders";

function App() {
  const { cart, addToCart, decreaseQuantity, removeFromCart, clearCart, totalItems, totalPrice } = useCart();
  const health = useServerHealth();
  const { products, status } = useProducts();
  const {
    checkout, openCheckout, closeCheckout, setField,
    nextStep, prevStep, finish, placeOrder,
  } = useCheckout();

  const [query, setQuery] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [orderError, setOrderError] = useState("");

  const debouncedQuery = useDebouncedValue(query, 250);
  const visibleProducts = useMemo(
    () => filterMenu(products, debouncedQuery),
    [products, debouncedQuery]
  );

  async function handlePlaceOrder() {
    setSubmitting(true);
    setOrderError("");
    try {
      const order = await submitOrder({ form: checkout.form, cart });
      placeOrder({ items: cart, total: order.total, count: totalItems }, order.id);
      clearCart();
    } catch (error) {
      setOrderError(
        error instanceof TypeError
          ? "Could not reach the server. Please try again."
          : error.message
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <HealthStatus health={health} />
      <header>
        <p>NoQs</p>
        <button type="button" onClick={() => document.getElementById("cart")?.scrollIntoView()}>
          Cart ({totalItems}) ₹{totalPrice}
        </button>
      </header>
      <nav aria-label="Product categories">
        <ul>
          <li><a href="#snacks">Snacks</a></li>
          <li><a href="#drinks">Drinks</a></li>
          <li><a href="#meals">Meals</a></li>
          <li><a href="#desserts">Desserts</a></li>
        </ul>
      </nav>
      <main>
        {checkout.open ? (
          <>
            {orderError && <p className="status" role="alert">{orderError}</p>}
            <CheckoutFlow
              checkout={checkout}
              cart={cart}
              totalItems={totalItems}
              totalPrice={totalPrice}
              onField={setField}
              onNext={nextStep}
              onBack={prevStep}
              onPlace={handlePlaceOrder}
              onClose={closeCheckout}
              onFinish={finish}
              submitting={submitting}
            />
          </>
        ) : (
          <>
            <SearchBar value={query} onChange={setQuery} />
            {status === "loading" && <p className="status">Loading menu…</p>}
            {status === "error" && (
              <p className="status" role="alert">
                Sorry, we couldn't load the menu. Please try again.
              </p>
            )}
            {status === "ready" && visibleProducts.length === 0 && (
              <p className="status" role="status">No items match your search.</p>
            )}
            <Catalog products={visibleProducts} onAdd={addToCart} />
            <CartSummary
              cart={cart}
              totalItems={totalItems}
              totalPrice={totalPrice}
              onAdd={addToCart}
              onDecrease={decreaseQuantity}
              onRemove={removeFromCart}
              onCheckout={openCheckout}
            />
          </>
        )}
      </main>
      <footer>
        <p>&copy; 2026 NoQs. All rights reserved.</p>
      </footer>
    </>
  );
}

export default App;