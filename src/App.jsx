import { products } from "./data/products";
import Catalog from "./components/Catalog";
import CartSummary from "./components/CartSummary";
import CheckoutFlow from "./components/CheckoutFlow";
import HealthStatus from "./components/HealthStatus";
import { useCart } from "./hooks/useCart";
import { useCheckout } from "./hooks/useCheckout";
import { useServerHealth } from "./hooks/useServerHealth";

function App() {
  const { cart, addToCart, decreaseQuantity, removeFromCart, clearCart, totalItems, totalPrice } = useCart();
  const health = useServerHealth();
  const {
    checkout, openCheckout, closeCheckout, setField,
    nextStep, prevStep, finish, placeOrder,
  } = useCheckout();

  function handlePlaceOrder() {
    placeOrder({ items: cart, total: totalPrice, count: totalItems });
    clearCart();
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
          />
        ) : (
          <>
            <Catalog products={products} onAdd={addToCart} />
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