const express = require("express");
const cors = require("cors");
const app = express();

const inventory = require("./data.json");

app.use(cors());

app.get("/search", (req, res) => {
  let { q, category, minPrice, maxPrice } = req.query;

  let filtered = [...inventory];

  // ❗ Invalid price range
  if (minPrice && maxPrice && Number(minPrice) > Number(maxPrice)) {
    return res.status(400).json({
      message: "Minimum price cannot be greater than maximum price",
    });
  }

  // 🔍 Search by name (case-insensitive)
  if (q) {
    filtered = filtered.filter(item =>
      item.productName.toLowerCase().includes(q.toLowerCase())
    );
  }

  // 📦 Category filter
  if (category) {
    filtered = filtered.filter(
      item => item.category.toLowerCase() === category.toLowerCase()
    );
  }

  // 💰 Price filters
  if (minPrice) {
    filtered = filtered.filter(item => item.price >= Number(minPrice));
  }

  if (maxPrice) {
    filtered = filtered.filter(item => item.price <= Number(maxPrice));
  }

  res.json(filtered);
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
