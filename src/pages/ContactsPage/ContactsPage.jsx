import MainLayout from "../../layouts/MainLayout";
import "./ContactsPage.css";

function ContactsPage() {
  return (
    <MainLayout>
      <section className="contacts-hero">
        <div className="container">
          <h1>Контакты</h1>

          <p>
            Свяжитесь с нами любым удобным способом.
          </p>
        </div>
      </section>

      <section className="contacts-info">
        <div className="container">
          <div className="contacts-grid">

            <div className="contact-card">
              <h3>Телефон</h3>
              <p>+7 (8422) XX-XX-XX</p>
            </div>

            <div className="contact-card">
              <h3>Email</h3>
              <p>info@simbirsk-l.ru</p>
              <a href="mailto:info@simbirsk-l.ru"></a>
            </div>

            <div className="contact-card">
              <h3>Адрес</h3>
              <p>г. Ульяновск</p>
            </div>

          </div>
        </div>
      </section>

      <section className="contact-form-section">
        <div className="container">

          <h2>Обратная связь</h2>

          <form className="contact-form">
            <input
              type="text"
              placeholder="Ваше имя"
            />

            <input
              type="email"
              placeholder="Email"
            />

            <input
              type="tel"
              placeholder="Телефон"
            />

            <textarea
              rows="5"
              placeholder="Ваше сообщение"
            />

            <button type="submit">
              Отправить заявку
            </button>
          </form>

        </div>
      </section>

      <section className="map-section">
        <div className="container">
          <h2>Как нас найти</h2>

          <div className="map-placeholder">
            Здесь будет карта
          </div>
        </div>
      </section>
    </MainLayout>
  );
}

export default ContactsPage;