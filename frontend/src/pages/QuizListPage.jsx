import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/common/Card';
import QuizCard from '../components/quiz/QuizCard';
import { deleteQuiz, fetchQuizzes } from '../services/quizService';

export default function QuizListPage() {
  const [quizzes, setQuizzes] = useState([]);

  useEffect(() => {
    fetchQuizzes().then(setQuizzes).catch(() => setQuizzes([]));
  }, []);

  async function handleDelete(quizId) {
    await deleteQuiz(quizId);
    setQuizzes((current) => current.filter((quiz) => quiz._id !== quizId));
  }

  return (
    <section className="section-card stack">
      <div className="section-header">
        <h2>Manage quizzes</h2>
        <Link to="/teacher/quizzes/new" className="button button-primary">New quiz</Link>
      </div>
      <div className="grid">
        {quizzes.map((quiz) => (
          <Card key={quiz._id} className="quiz-card">
            <h3>{quiz.title}</h3>
            <p>{quiz.description || 'No description provided'}</p>
            <div className="card-actions">
              <Link className="button button-ghost" to={`/teacher/quizzes/${quiz._id}/edit`}>Edit</Link>
              <Link className="button button-primary" to={`/teacher/quizzes/${quiz._id}/analytics`}>Analytics</Link>
              <button type="button" className="button button-danger" onClick={() => handleDelete(quiz._id)}>Delete</button>
            </div>
          </Card>
        ))}
        {!quizzes.length ? <Card className="empty-state">No quizzes found.</Card> : null}
      </div>
    </section>
  );
}
