import "./Advantages.css";

function Advantages() {
  const advantages = [
    {
      id: 1,
      title: "20+ лет опыта",
      description: "Работаем на рынке электротехнического оборудования с 2002 года",
    },
    {
      id: 2,
      title: "Надежные поставщики",
      description: "Сотрудничаем с ведущими производителями оборудования",
    },
    {
      id: 3,
      title: "Подбор решений",
      description: "Помогаем подобрать оборудование под задачи заказчика",
    },
  ];

  return (
    <section className="advantages">
      <h2>Почему выбирают нас</h2>

      <div className="advantages-grid">
        {advantages.map((item) => (
          <div key={item.id} className="advantage-card">
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Advantages;