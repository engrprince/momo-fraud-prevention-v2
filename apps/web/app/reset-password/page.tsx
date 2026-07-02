export default function ResetPasswordPage() {
  return (
    <div className="content">
      <section className="page-title">
        <h1>Reset Password</h1>
        <p>Set a new credential.</p>
      </section>
      <form className="card field-grid">
        <input aria-label="Token" placeholder="Token" />
        <input aria-label="New password" placeholder="New password" type="password" />
        <button className="button primary" type="button">
          Reset
        </button>
      </form>
    </div>
  );
}
