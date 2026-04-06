import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Card from '../components/common/Card';
import LeaderboardTable from '../components/quiz/LeaderboardTable';
import { fetchQuizResults } from '../services/resultService';

export default function QuizAnalyticsPage() {
  const { quizId } = useParams();
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    fetchQuizResults(quizId).then(setSummary).catch(() => setSummary(null));
  }, [quizId]);

  if (!summary) {
    return <div className="page-state">Loading analytics...</div>;
  }

  return (
    <section className="section-card stack">
      <div className="hero-card">
        <div>
          <p className="eyebrow">Analytics</p>
          <h2>{summary.quiz.title}</h2>
        </div>
        <Card className="stat-card">
          <span>Average score</span>
          <strong>{summary.summary.averageScore.toFixed(2)}</strong>
        </Card>
      </div>
      <LeaderboardTable attempts={summary.attempts} />
    </section>
  );
}
