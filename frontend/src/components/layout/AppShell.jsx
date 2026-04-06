import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function AppShell() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  const isTeacher = user?.role === 'teacher';

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Link to={isTeacher ? '/teacher' : '/dashboard'} className="sidebar-logo">
          Quiz Platform
        </Link>
        <nav className="sidebar-nav">
          {!isTeacher ? (
            <>
              <NavLink to="/dashboard">Dashboard</NavLink>
              <NavLink to="/history">History</NavLink>
            </>
          ) : (
            <>
              <NavLink to="/teacher">Teacher Home</NavLink>
              <NavLink to="/teacher/quizzes">Quizzes</NavLink>
              <NavLink to="/teacher/quizzes/new">Create Quiz</NavLink>
            </>
          )}
        </nav>
      </aside>

      <div className="app-main">
        <header className="topbar">
          <div>
            <h1>{isTeacher ? 'Teacher Workspace' : 'Student Workspace'}</h1>
            <p>{user?.name}</p>
          </div>
          <button type="button" className="button button-ghost" onClick={handleLogout}>
            Sign out
          </button>
        </header>

        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
