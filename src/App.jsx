import { useState } from "react";

export default function App() {
  const [name, setName] = useState("");
  const [products, setProducts] = useState([]);

  function addProduct(event) {
    event.preventDefault();
    if (!name.trim()) return;
    setProducts([...products, name.trim()]);
    setName("");
  }

  return (
    <main>
      <h1>Products</h1>
      <form onSubmit={addProduct}>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Product name" />
        <button type="submit">Add product</button>
      </form>
      <ul>
        {products.map((p, i) => (
          <li key={i}>{p}</li>
        ))}
      </ul>
    </main>
  );
}
