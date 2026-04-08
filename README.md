# Inventory Search API + UI

## 📌 Overview

This project is a simple inventory search system that allows users to search and filter products based on name, category, and price range.

---

## ⚙️ Tech Stack

* **Frontend:** React (Vite), Axios
* **Backend:** Node.js, Express
* **Data Source:** Static JSON

---

## 🔍 Features

* Search by product name (partial match)
* Filter by category
* Filter by price range
* Combine multiple filters
* Case-insensitive search
* Displays "No results found" when no matches exist

---

## 🧠 Search Logic

The API starts with the full inventory dataset and applies filters step-by-step based on query parameters (`q`, `category`, `minPrice`, `maxPrice`).
All filters are optional and combined using AND logic.

---

## ⚠️ Edge Cases Handled

* Empty search query returns all products
* Invalid price range returns an error
* No matching results returns an empty list

---

## 🚀 Deployment

* **Frontend (Vercel):** https://inventory-search-git-main-rohitbitlas-projects.vercel.app
* **Backend (Render):** https://inventory-search-chpv.onrender.com

---

## 📈 Performance Improvement

For large datasets, performance can be improved by:

* Adding indexing in a database
* Using a search engine like Elasticsearch
* Implementing pagination to limit results

---

## ▶️ How to Run Locally

### Backend

```bash
cd backend
npm install
node server.js
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```
