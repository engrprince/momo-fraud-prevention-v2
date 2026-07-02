export default function SessionExpiredPage() {
  return (
    <div className="content">
      <section className="page-title">
        <h1>Session Expired</h1>
        <p>Authentication session ended.</p>
      </section>
      <a className="button primary" href="/login">
        Login
      </a>
    </div>
  );
}
