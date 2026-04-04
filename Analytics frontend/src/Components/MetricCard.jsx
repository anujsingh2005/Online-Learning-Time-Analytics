export default function MetricCard({ title, value, subtitle }) {
  return (
    <div className="card">
      <div className="muted">{title}</div>
      <div className="metric-value">{value}</div>
      <div className="muted">{subtitle}</div>
    </div>
  );
}