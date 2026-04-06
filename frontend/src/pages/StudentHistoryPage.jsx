import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/common/Card';
import { fetchHistory } from '../services/resultService';
import { formatDateTime } from '../utils/formatters';

export default function StudentHistoryPage() {
  const [attempts, setAttempts] = useState([]);

  useEffect(() => {
    fetchHistory().then(setAttempts).catch(() => setAttempts([]));
  }, []);

  return (
    <section className="section-card">
      <div className="section-header">
        <h2>Your result history</h2>
      </div>
      <div className="stack">
        {attempts.map((attempt) => (
          <Card key={attempt._id} className="history-row">
            <div>
              <strong>{attempt.quiz?.title}</strong>
              <p>{formatDateTime(attempt.submittedAt || attempt.createdAt)}</p>
            </div>
            <div>
              <p>{attempt.score}/{attempt.maxScore}</p>
              <Link to={`/results/${attempt._id}`} className="button button-ghost">Open</Link>
            </div>
          </Card>
        ))}
        {!attempts.length ? <Card className="empty-state">No attempts yet.</Card> : null}
      </div>
    </section>
  );
}
