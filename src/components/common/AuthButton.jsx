export default function AuthButton({
  children,
  onClick,
  className = "",
  id,
}) {
  return (
    <button
      id={id}
      className={`auth-button ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}