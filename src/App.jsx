import { products } from "./data/products";
import Catalog from "./components/Catalog";
import { useCart } from "./hooks/useCart";
import CartSummary from "./components/CartSummary";
import HealthStatus from "./components/HealthStatus";
import { useServerHealth } from "./hooks/useServerHealth";
function App() {
    const { cart, addToCart, decreaseQuantity, removeFromCart, totalItems, totalPrice } = useCart();
    const health = useServerHealth();

  return (
    <>
    <HealthStatus health={health} />
      <header>
        <p>NoQs</p>
        <button type="button" onClick={() => document.getElementById("cart").scrollIntoView()}>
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
        <Catalog products={products} onAdd={addToCart} />
      </main>
      <CartSummary
  cart={cart}
  totalItems={totalItems}
  totalPrice={totalPrice}
  onAdd={addToCart}
  onDecrease={decreaseQuantity}
  onRemove={removeFromCart}
/>
      <footer>
        <p>&copy; 2026 NoQs. All rights reserved.</p>
      </footer>
    </>
  );
}

export default App;