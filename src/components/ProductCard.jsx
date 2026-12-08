function ProductCard({ product, onAdd }) {
  return (
    <article>
      <img src={import.meta.env.BASE_URL + product.image.slice(1)} alt={product.name} />
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <p className="price">₹{product.price}</p>
      <button type="button" onClick={() => onAdd(product)}>
        Add to Cart
      </button>
    </article>
  );
}

export default ProductCard;