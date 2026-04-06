import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/common/Card';
import StatCard from '../components/quiz/StatCard';
import { fetchQuizzes } from '../services/quizService';

export default function TeacherDashboardPage() {
  const [quizzes, setQuizzes] = useState([]);

  useEffect(() => {
    fetchQuizzes().then(setQuizzes).catch(() => setQuizzes([]));
  }, []);

  return (
    <div className="stack">
      <section className="hero-card">
        <div>
          <p className="eyebrow">Teacher view</p>
          <h2>Create quizzes, publish them, and track student performance.</h2>
        </div>
        <Link to="/teacher/quizzes/new" className="button button-primary">Create quiz</Link>
      </section>

      <div className="stats-grid">
        <StatCard label="My quizzes" value={quizzes.length} />
      </div>

      <section className="section-card">
        <div className="section-header">
          <h3>Recent quizzes</h3>
        </div>
        <div className="grid">
          {quizzes.map((quiz) => (
            <Card key={quiz._id} className="quiz-card">
              <h3>{quiz.title}</h3>
              <p>{quiz.description || 'No description provided'}</p>
              <div className="card-actions">
                <Link className="button button-ghost" to={`/teacher/quizzes/${quiz._id}/edit`}>Edit</Link>
                <Link className="button button-primary" to={`/teacher/quizzes/${quiz._id}/analytics`}>Analytics</Link>
              </div>
            </Card>
          ))}
          {!quizzes.length ? <Card className="empty-state">No teacher quizzes yet.</Card> : null}
        </div>
      </section>
    </div>
  );
}
