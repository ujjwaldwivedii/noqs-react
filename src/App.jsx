import { products } from "./data/products";

function App() {
  return (
    <main>
      <h1>NoQs</h1>
      {products.map((product) => (
        <p key={product.id}>
          {product.name}: ₹{product.price}
        </p>
      ))}
    </main>
  );
}

export default App;