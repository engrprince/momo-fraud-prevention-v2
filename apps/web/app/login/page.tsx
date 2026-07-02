export default function LoginPage() {
  return (
    <div className="content">
      <section className="page-title">
        <h1>Login</h1>
        <p>Secure access for regulator, FSP, fraud, compliance, settlement, and ML roles.</p>
      </section>
      <form className="card field-grid">
        <input aria-label="Email" placeholder="Email" />
        <input aria-label="Password" placeholder="Password" type="password" />
        <button className="button primary" type="button">
          Sign in
        </button>
      </form>
    </div>
  );
}
