function CheckoutFlow({ checkout, cart, totalItems, totalPrice, onField, onNext, onBack, onPlace, onClose, onFinish, submitting }) {
  const { step, form, orderId, summary } = checkout;
  const labels = ["Your details", "Review", "Done"];

  return (
    <section className="checkout" aria-labelledby="checkout-title">
      <h2 id="checkout-title">Checkout</h2>
      <ol className="steps">
        {labels.map((label, i) => (
          <li
            key={label}
            className={step === i + 1 ? "active" : ""}
            aria-current={step === i + 1 ? "step" : undefined}
          >
            {i + 1}. {label}
          </li>
        ))}
      </ol>

      {step === 1 && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onNext();
          }}
        >
          <label>
            Name
            <input required value={form.name} onChange={(e) => onField("name", e.target.value)} />
          </label>
          <label>
            Phone (10 digits)
            <input
              required
              type="tel"
              inputMode="numeric"
              pattern="[0-9]{10}"
              title="Enter a 10-digit phone number"
              value={form.phone}
              onChange={(e) => onField("phone", e.target.value)}
            />
          </label>
          <label>
            Table number
            <input required value={form.table} onChange={(e) => onField("table", e.target.value)} />
          </label>
          <label>
            Notes (optional)
            <textarea value={form.notes} onChange={(e) => onField("notes", e.target.value)} />
          </label>
          <div className="checkout-actions">
            <button type="button" onClick={onClose}>Back to menu</button>
            <button type="submit">Continue</button>
          </div>
        </form>
      )}

      {step === 2 && (
        <div>
          <h3>Review your order</h3>
          <ul className="review-list">
            {cart.map((item) => (
              <li key={item.id}>
                {item.name} × {item.quantity} <strong>₹{item.price * item.quantity}</strong>
              </li>
            ))}
          </ul>
          <p><strong>Total ({totalItems} items): ₹{totalPrice}</strong></p>
          <p>
            {form.name} · {form.phone} · Table {form.table}
            {form.notes && <><br />Notes: {form.notes}</>}
          </p>
          <div className="checkout-actions">
            <button type="button" onClick={onBack}>Back</button>
                        <button type="button" onClick={onPlace} disabled={cart.length === 0 || submitting}>
              {submitting ? "Placing order…" : "Place order"}
            </button>
          </div>
        </div>
      )}

      {step === 3 && summary && (
        <div>
          <h3>Thank you, {form.name}!</h3>
          <p>Your order number is <strong>{orderId}</strong>.</p>
          <ul className="review-list">
            {summary.items.map((item) => (
              <li key={item.id}>
                {item.name} × {item.quantity} <strong>₹{item.price * item.quantity}</strong>
              </li>
            ))}
          </ul>
          <p><strong>Total paid: ₹{summary.total}</strong></p>
          <div className="checkout-actions">
            <button type="button" onClick={onFinish}>Back to menu</button>
          </div>
        </div>
      )}
    </section>
  );
}

export default CheckoutFlow;