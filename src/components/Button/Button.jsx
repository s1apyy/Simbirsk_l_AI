import "./Button.css";

function Button({
  children,
  variant = "primary",
}) {
  return (
    <button
      className={`custom-button ${variant}`}
    >
      {children}
    </button>
  );
}

export default Button;