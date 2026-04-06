import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/common/Card';
import QuizCard from '../components/quiz/QuizCard';
import StatCard from '../components/quiz/StatCard';
import { fetchQuizzes } from '../services/quizService';
import { fetchHistory } from '../services/resultService';

export default function StudentDashboardPage() {
  const [quizzes, setQuizzes] = useState([]);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    async function loadData() {
      const [quizData, historyData] = await Promise.all([fetchQuizzes(), fetchHistory().catch(() => [])]);
      setQuizzes(quizData);
      setHistory(historyData);
    }

    loadData();
  }, []);

  return (
    <div className="stack">
      <section className="hero-card">
        <div>
          <p className="eyebrow">Student view</p>
          <h2>Pick a quiz, start the timer, and submit before time runs out.</h2>
        </div>
        <Link to="/history" className="button button-ghost">View result history</Link>
      </section>

      <div className="stats-grid">
        <StatCard label="Available quizzes" value={quizzes.length} />
        <StatCard label="Completed attempts" value={history.length} />
      </div>

      <section className="section-card">
        <div className="section-header">
          <h3>Published quizzes</h3>
        </div>
        <div className="grid">
          {quizzes.map((quiz) => (
            <QuizCard key={quiz._id} quiz={quiz} actionPath={`/quiz/${quiz._id}/attempt`} />
          ))}
          {!quizzes.length ? <Card className="empty-state">No quizzes are published yet.</Card> : null}
        </div>
      </section>
    </div>
  );
}
