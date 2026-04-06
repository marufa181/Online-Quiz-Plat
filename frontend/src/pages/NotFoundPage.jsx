import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="auth-shell">
      <div className="auth-card">
        <p className="eyebrow">404</p>
        <h2>Page not found</h2>
        <Link to="/login" className="button button-primary">Go to login</Link>
      </div>
    </div>
  );
}
