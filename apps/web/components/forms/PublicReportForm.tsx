export function PublicReportForm() {
  return (
    <form className="card field-grid">
      <input aria-label="Reporter name" placeholder="Reporter name" />
      <input aria-label="Phone" placeholder="Phone" />
      <select aria-label="Complaint type" defaultValue="UNAUTHORIZED_TRANSACTION">
        <option>UNAUTHORIZED_TRANSACTION</option>
        <option>FAILED_TRANSACTION_DEBITED</option>
        <option>WRONG_RECIPIENT</option>
        <option>AGENT_MISCONDUCT</option>
        <option>SOCIAL_ENGINEERING</option>
      </select>
      <input aria-label="Amount disputed" placeholder="Amount disputed" />
      <textarea aria-label="Description" placeholder="Description" />
      <button className="button primary" type="button">
        Submit
      </button>
    </form>
  );
}
