import "./Categories.css";
import { categories } from "../../data/categories";
import Button from "../Button/Button";

function Categories() {
  return (
    <section className="categories">
      <h2>Каталог оборудования</h2>

      <div className="categories-grid">
        {categories.map((category) => (
          <div
            key={category.id}
            className="category-card"
          >
            <h3>{category.title}</h3>

            <p>{category.description}</p>

            <Button>
              Подробнее
            </Button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Categories;