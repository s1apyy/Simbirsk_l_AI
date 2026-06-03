import { useState } from "react";
import { products } from "../../data/products";
import "./CatalogPage.css";
import MainLayout from "../../layouts/MainLayout";

function CatalogPage() {
  const [search, setSearch] = useState("");

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <MainLayout>
      <div className="catalog">
        <h1>Каталог оборудования</h1>

      {/* поиск */}
      <input
        type="text"
        placeholder="Поиск..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search"
      />

      {/* список */}
      <div className="grid">
        {filteredProducts.map((product) => (
          <div key={product.id} className="card">
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <span>{product.category}</span>

            <button>Подробнее</button>
          </div>
        ))}
      </div>
    </div>
    </MainLayout>
  );
}

export default CatalogPage;