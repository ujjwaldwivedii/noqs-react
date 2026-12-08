function CartItem({ item, onAdd, onDecrease, onRemove }) {
  return (
    <li className="cart-item">
      <span className="cart-name">{item.name}</span>
      <button type="button" aria-label={`Decrease ${item.name}`} onClick={() => onDecrease(item.id)}>−</button>
      <span>{item.quantity}</span>
      <button type="button" aria-label={`Increase ${item.name}`} onClick={() => onAdd(item)}>+</button>
      <strong>₹{item.price * item.quantity}</strong>
      <button type="button" onClick={() => onRemove(item.id)}>Remove</button>
    </li>
  );
}

export default CartItem;