export function AuthBackground() {
  return (
    <div className="auth-background" aria-hidden="true">
      {Array.from({ length: 18 }, (_, index) => (
        <span key={index} />
      ))}
      <div className="auth-background-horizontal" />
      <div className="auth-background-vertical" />
    </div>
  );
}
