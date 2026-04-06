import { Outlet } from 'react-router-dom';

export default function AuthLayout() {
  return (
    <div className="auth-shell">
      <div className="auth-card">
        <div className="brand-mark">Quiz Platform</div>
        <p className="auth-tagline">A focused quiz environment for students and teachers.</p>
        <Outlet />
      </div>
    </div>
  );
}
