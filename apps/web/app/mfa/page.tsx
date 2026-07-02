export default function MfaPage() {
  return (
    <div className="content">
      <section className="page-title">
        <h1>MFA Verification</h1>
        <p>Second-factor verification.</p>
      </section>
      <form className="card field-grid">
        <input aria-label="Verification code" placeholder="Verification code" />
        <button className="button primary" type="button">
          Verify
        </button>
      </form>
    </div>
  );
}
