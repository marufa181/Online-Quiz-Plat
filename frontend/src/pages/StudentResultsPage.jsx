import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Card from '../components/common/Card';
import { fetchResult } from '../services/resultService';

export default function StudentResultsPage() {
  const { attemptId } = useParams();
  const [attempt, setAttempt] = useState(null);

  useEffect(() => {
    fetchResult(attemptId).then(setAttempt).catch(() => setAttempt(null));
  }, [attemptId]);

  if (!attempt) {
    return <div className="page-state">Loading result...</div>;
  }

  return (
    <section className="section-card stack">
      <div className="hero-card">
        <div>
          <p className="eyebrow">Result summary</p>
          <h2>{attempt.quiz?.title}</h2>
        </div>
        <div className="score-badge">{attempt.score}/{attempt.maxScore}</div>
      </div>
      <div className="stack">
        {attempt.answers?.map((answer) => (
          <Card key={answer.question} className="answer-row">
            <span>Question ID: {String(answer.question)}</span>
            <strong>{answer.isCorrect ? 'Correct' : 'Incorrect'}</strong>
          </Card>
        ))}
      </div>
    </section>
  );
}
