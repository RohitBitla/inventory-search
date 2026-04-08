import { useState } from "react";
import axios from "axios";

function App() {
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [results, setResults] = useState([]);

  const handleSearch = async () => {
    try {
      const res = await axios.get("https://inventory-search-chpv.onrender.com", {
        params: { q, category, minPrice, maxPrice },
      });
      setResults(res.data);
    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Inventory Search</h1>

      <input placeholder="Search..." onChange={e => setQ(e.target.value)} />
      
      <select onChange={e => setCategory(e.target.value)}>
        <option value="">All</option>
        <option value="Furniture">Furniture</option>
        <option value="Electronics">Electronics</option>
        <option value="Kitchen">Kitchen</option>
      </select>

      <input placeholder="Min Price" onChange={e => setMinPrice(e.target.value)} />
      <input placeholder="Max Price" onChange={e => setMaxPrice(e.target.value)} />

      <button onClick={handleSearch}>Search</button>

      {results.length === 0 ? (
        <p>No results found</p>
      ) : (
        <ul>
          {results.map(item => (
            <li key={item.id}>
              {item.productName} - ₹{item.price}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
