import { useState } from "react";

const TYPES = ["Tin", "Pouch", "Loose"];
const UNITS = ["Litre", "Kg"];

export default function App() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [type, setType] = useState("Tin");
  const [unit, setUnit] = useState("Litre");

  function addProduct(event) {
    event.preventDefault();
    if (!name.trim()) return;
    setProducts([...products, { name: name.trim(), type, unit }]);
    setName("");
  }

  return (
    <main>
      <h1>Products</h1>
      <form onSubmit={addProduct}>
        <label>
          Product name
          <input value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <label>
          Type
          <select value={type} onChange={(e) => setType(e.target.value)}>
            {TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <label>
          Unit
          <select value={unit} onChange={(e) => setUnit(e.target.value)}>
            {UNITS.map((u) => (
              <option key={u}>{u}</option>
            ))}
          </select>
        </label>
        <button type="submit">Add product</button>
      </form>

      {products.length > 0 && (
        <ul>
          {products.map((p, i) => (
            <li key={i}>
              {p.name} - {p.type} - {p.unit}
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}