export default function ForgotPasswordPage() {
  return (
    <div className="content">
      <section className="page-title">
        <h1>Forgot Password</h1>
        <p>Password recovery request.</p>
      </section>
      <form className="card field-grid">
        <input aria-label="Email" placeholder="Email" />
        <button className="button primary" type="button">
          Send
        </button>
      </form>
    </div>
  );
}
