import "./Hero.css";
import Button from "../Button/Button";
import { Link } from "react-router-dom"; /* для навигации по сайту выучить эту тему */

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>
          Подбор и поставка
          <br />
          электротехнического оборудования
        </h1>

        <p>
          Работаем по всей России с 2002 года
        </p>

        <div className="hero-buttons">
        <Link to="/catalog">
           <Button >
            Каталог продукции
            </Button>
          </Link>
        <Link to="/contacts">
          <Button >
            Оставить заявку
          </Button>
        </Link>
        </div>

        <div className="hero-stats">
          <div>
            <h3>20+</h3>
            <span>лет опыта</span>
          </div>

          <div>
            <h3>5000+</h3>
            <span>поставок</span>
          </div>

          <div>
            <h3>300+</h3>
            <span>партнеров</span>
          </div>
        </div>
      </div>

      <div className="hero-image">
        Изображение оборудования
      </div>
    </section>
  );
}

export default Hero;