import { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Header.css";

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <header className="header">
      <div className="logo">Simbirsk-L</div>

      {/* бургер кнопка */}
      <div className="burger" onClick={toggleMenu}>
        ☰
      </div>

      {/* меню */}
      <nav className={`nav ${isOpen ? "open" : ""}`}>
        <NavLink to="/" onClick={closeMenu}>Главная</NavLink>
        <NavLink to="/catalog" onClick={closeMenu}>Каталог</NavLink>
        <NavLink to="/about" onClick={closeMenu}>О компании</NavLink>
        <NavLink to="/contacts" onClick={closeMenu}>Контакты</NavLink>
      </nav>

      {/* затемнение фона */}
      {isOpen && (
        <div className="overlay" onClick={closeMenu}></div>
      )}
    </header>
  );
}

export default Header;