import MainLayout from "../../layouts/MainLayout";
import "./AboutPage.css";
import { Link } from "react-router-dom";
import { useState } from "react";
import ApplicationModal from "../../components/ApplicationModal/ApplicationModal";

function AboutPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <MainLayout>
      <section className="about-hero">
        <div className="container">
          <h1>О компании</h1>

          <p>
            Simbirsk-L занимается производством и поставкой
            электротехнического оборудования для промышленных,
            коммерческих и инфраструктурных объектов.
          </p>
        </div>
      </section>

      <section className="about-info">
        <div className="container">
          <h2>Кто мы</h2>

          <p>
            Мы разрабатываем и производим решения для распределения,
            учета и управления электроэнергией. Наша продукция
            используется на предприятиях, строительных объектах,
            производственных площадках и коммерческих зданиях.
          </p>
        </div>
      </section>

      <section className="advantages">
        <div className="container">
          <h2>Почему выбирают нас</h2>

          <div className="advantages-grid">
            <div className="advantage-card">
              <h3>Качество</h3>
              <p>
                Контроль на каждом этапе производства.
              </p>
            </div>

            <div className="advantage-card">
              <h3>Опыт</h3>
              <p>
                Реализованные проекты различной сложности.
              </p>
            </div>

            <div className="advantage-card">
              <h3>Поддержка</h3>
              <p>
                Консультации и сопровождение клиентов.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="stats">
        <div className="container">
          <h2>Наши показатели</h2>

          <div className="stats-grid">
            <div>
              <h3>10+</h3>
              <p>лет на рынке</p>
            </div>

            <div>
              <h3>500+</h3>
              <p>реализованных проектов</p>
            </div>

            <div>
              <h3>100+</h3>
              <p>постоянных клиентов</p>
            </div>

            <div>
              <h3>24/7</h3>
              <p>техническая поддержка</p>
            </div>
          </div>
        </div>
      </section>

      <section className="workflow">
        <div className="container">
          <h2>Как мы работаем</h2>

          <div className="workflow-grid">
            <div>1. Получаем заявку</div>
            <div>2. Подбираем решение</div>
            <div>3. Производим оборудование</div>
            <div>4. Отгружаем заказчику</div>
          </div>
        </div>
      </section>

      <section className="about-cta">
        <div className="container">
          <h2>Готовы обсудить проект?</h2>

          <p>
            Свяжитесь с нами и мы подберем оптимальное решение.
          </p>

          <button
            onClick={() => setIsModalOpen(true)}
          >
            Оставить заявку
          </button>
        </div>
      </section>
    </MainLayout>
  );
}

export default AboutPage;