import Card from '../common/Card';

export default function StatCard({ label, value }) {
  return (
    <Card className="stat-card">
      <span>{label}</span>
      <strong>{value}</strong>
    </Card>
  );
}
