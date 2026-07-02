export function MetricCard({ label, value, tone = "low" }: { label: string; value: string; tone?: string }) {
  return (
    <div className="card">
      <div className="metric-label">{label}</div>
      <div className="metric-value">{value}</div>
      <span className={`badge ${tone}`}>{tone.toUpperCase()}</span>
    </div>
  );
}
