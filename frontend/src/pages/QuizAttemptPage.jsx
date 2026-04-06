import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Button from '../components/common/Button';
import QuestionPicker from '../components/quiz/QuestionPicker';
import TimerBar from '../components/quiz/TimerBar';
import useTimer from '../hooks/useTimer';
import { startAttempt, submitAttempt } from '../services/attemptService';
import { fetchQuiz } from '../services/quizService';

export default function QuizAttemptPage() {
  const { quizId } = useParams();
  const navigate = useNavigate();
  const [quiz, setQuiz] = useState(null);
  const [attempt, setAttempt] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadAttempt() {
      try {
        const started = await startAttempt(quizId);
        const quizData = await fetchQuiz(quizId);
        setAttempt(started.attempt);
        setQuiz(quizData.quiz);
        setQuestions(quizData.questions || started.questions || []);
      } catch (loadError) {
        setError(loadError.message);
      } finally {
        setLoading(false);
      }
    }

    loadAttempt();
  }, [quizId]);

  const durationSeconds = useMemo(() => (quiz?.timeLimitMinutes || 10) * 60, [quiz]);
  const { remainingSeconds, progress } = useTimer(durationSeconds, () => {
    if (!submitting && attempt) {
      handleSubmit(true);
    }
  });

  function handleAnswerChange(questionId, selectedOptionIndex) {
    setAnswers((current) => ({ ...current, [String(questionId)]: selectedOptionIndex }));
  }

  async function handleSubmit(isAutoSubmit = false) {
    if (!attempt || submitting) {
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      const payload = questions.map((question) => ({
        questionId: question.id || question._id,
        selectedOptionIndex: answers[String(question.id || question._id)] ?? 0
      }));

      const result = await submitAttempt(attempt._id, payload);
      navigate(`/results/${result.id || attempt._id}`, { replace: true });
    } catch (submitError) {
      setError(submitError.message);
      if (!isAutoSubmit) {
        setSubmitting(false);
      }
      return;
    }

    setSubmitting(false);
  }

  if (loading) {
    return <div className="page-state">Loading quiz...</div>;
  }

  if (error && !attempt) {
    return <div className="page-state error-state">{error}</div>;
  }

  return (
    <div className="stack">
      <section className="hero-card">
        <div>
          <p className="eyebrow">Quiz in progress</p>
          <h2>{quiz?.title}</h2>
          <p>{quiz?.description}</p>
        </div>
        <TimerBar remainingSeconds={remainingSeconds} progress={progress} />
      </section>

      {error ? <p className="form-error">{error}</p> : null}

      <QuestionPicker questions={questions} answers={answers} onChange={handleAnswerChange} />

      <div className="actions-row">
        <Button type="button" variant="ghost" onClick={() => navigate('/dashboard')}>Cancel</Button>
        <Button type="button" onClick={() => handleSubmit(false)} disabled={submitting}>
          {submitting ? 'Submitting...' : 'Submit answers'}
        </Button>
      </div>
    </div>
  );
}
