export default function FeatureCard({ icon, title, desc }) {
  return (
    <div className="feature-card">
      <div className="icon" style={{ fontSize: '2rem' }}>{icon}</div>
      <h3>{title}</h3>
      <p>{desc}</p>
    </div>
  );
}
