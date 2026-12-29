interface StatCardProps {
  label: string;
  value: string | number;
  helper: string;
}

export default function StatCard({ label, value, helper }: StatCardProps) {
  return (
    <article className="stat-card">
      <p className="stat-label">{label}</p>
      <p className="stat-value">{value}</p>
      <p className="stat-helper">{helper}</p>
    </article>
  );
}
