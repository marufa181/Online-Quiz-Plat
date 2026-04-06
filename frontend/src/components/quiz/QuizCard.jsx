import { Link } from 'react-router-dom';
import Card from '../common/Card';

export default function QuizCard({ quiz, actionLabel = 'Start quiz', actionPath }) {
  return (
    <Card className="quiz-card">
      <div className="card-row">
        <div>
          <h3>{quiz.title}</h3>
          <p>{quiz.description || 'No description provided'}</p>
        </div>
        <span className="pill">{quiz.timeLimitMinutes} min</span>
      </div>
      <div className="card-actions">
        {actionPath ? <Link to={actionPath} className="button button-primary">{actionLabel}</Link> : null}
      </div>
    </Card>
  );
}
