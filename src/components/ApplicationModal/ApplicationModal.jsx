import "./ApplicationModal.css";

function ApplicationModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <>
      <div
        className="modal-overlay"
        onClick={onClose}
      />

      <div className="application-modal">
        <button
          className="close-btn"
          onClick={onClose}
        >
          ✕
        </button>

        <h2>Оставить заявку</h2>

        <p>
          Заполните форму и наш менеджер свяжется с вами.
        </p>

        <form>
          <input
            type="text"
            placeholder="Ваше имя"
          />

          <input
            type="tel"
            placeholder="Телефон"
          />

          <textarea
            placeholder="Комментарий"
            rows="5"
          />

          <button
            type="button"
            className="submit-btn"
          >
            Отправить заявку
          </button>
        </form>
      </div>
    </>
  );
}

export default ApplicationModal;