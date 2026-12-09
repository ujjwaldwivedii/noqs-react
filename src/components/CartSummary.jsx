import CartItem from "./CartItem";

function CartSummary({ cart, totalItems, totalPrice, onAdd, onDecrease, onRemove, onCheckout }) {
  return (
    <section id="cart" className="cart" aria-labelledby="cart-title">
      <h2 id="cart-title">Your Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty. Add something tasty.</p>
      ) : (
        <>
          <ul>
            {cart.map((item) => (
              <CartItem key={item.id} item={item} onAdd={onAdd} onDecrease={onDecrease} onRemove={onRemove} />
            ))}
          </ul>
          <p><strong>Total ({totalItems} items): ₹{totalPrice}</strong></p>
          <button type="button" className="checkout-btn" onClick={onCheckout}>
            Proceed to checkout
          </button>
        </>
      )}
    </section>
  );
}

export default CartSummary;