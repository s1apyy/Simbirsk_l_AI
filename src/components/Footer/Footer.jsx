import "./Footer.css";
import { useState } from "react";
import { Link } from "react-router-dom"; /* для навигации по сайту выучить эту тему */
function Footer() {
const [isModalOpen, setIsModalOpen] = useState(false);

const copyEmail = () => {
  navigator.clipboard.writeText("info@simbirsk-l.ru");

  setIsModalOpen(true);

  setTimeout(() => {
    setIsModalOpen(false);
  }, 2000);
};
  return (
    <footer className="footer">
      <div className="footer-container">

        <div>
          <h3>Simbirsk-L</h3>
          <p>Электротехническое оборудование</p>
        </div>

        <div>
          <h4>Навигация</h4>
          <Link to="/">
            <p>Главная</p>
          </Link>
          <Link to="/catalog">
            <p>Каталог</p>
          </Link>
          <Link to="/about">
            <p>О компании</p>
          </Link>
        </div>

        <div>
          <h5>Контакты</h5>
          <p className="email" onClick={copyEmail}>
            info@simbirsk-l.ru
          </p>
          <p>+7 (xxx) xxx-xx-xx</p>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 Simbirsk-L. Все права защищены.
      </div>
        {isModalOpen && (
  <>
    <div className="overlay"></div>

    <div className="modal">
      <h3>✓ Email скопирован</h3>
    </div>
  </>
)}
    </footer>
  );
}


export default Footer;