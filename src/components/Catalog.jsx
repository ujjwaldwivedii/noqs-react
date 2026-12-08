import { Fragment } from "react";
import ProductCard from "./ProductCard";

function Catalog({ products, onAdd }) {
  const categories = [...new Set(products.map((p) => p.category))];

  return (
    <section className="product-grid" aria-labelledby="catalog-title">
      <h1 id="catalog-title">Scan &amp; Order</h1>
      <p>Pick your items and skip the queue.</p>

      {categories.map((category) => (
        <Fragment key={category}>
          <h2 id={category.toLowerCase()}>{category}</h2>
          {products
            .filter((p) => p.category === category)
            .map((p) => (
              <ProductCard key={p.id} product={p} onAdd={onAdd} />
            ))}
        </Fragment>
      ))}
    </section>
  );
}

export default Catalog;