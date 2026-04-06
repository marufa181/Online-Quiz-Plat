import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import Input from '../components/common/Input';
import Select from '../components/common/Select';
import TextArea from '../components/common/TextArea';
import { addQuestion, createQuiz, fetchQuiz, fetchQuestions, updateQuiz } from '../services/quizService';
import { emptyQuizForm } from '../utils/constants';

export default function QuizBuilderPage() {
  const { quizId } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(emptyQuizForm);
  const [questions, setQuestions] = useState([]);
  const [questionForm, setQuestionForm] = useState({ text: '', options: ['Option 1', 'Option 2'], correctOptionIndex: 0, points: 1, explanation: '' });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!quizId) {
      return;
    }

    async function loadQuiz() {
      const data = await fetchQuiz(quizId);
      setForm({
        title: data.quiz.title,
        description: data.quiz.description || '',
        timeLimitMinutes: data.quiz.timeLimitMinutes,
        isPublished: data.quiz.isPublished
      });
      setQuestions(data.questions || []);
    }

    loadQuiz().catch(() => null);
    fetchQuestions(quizId).then(setQuestions).catch(() => setQuestions([]));
  }, [quizId]);

  async function handleQuizSubmit(event) {
    event.preventDefault();
    setSaving(true);

    try {
      const savedQuiz = quizId ? await updateQuiz(quizId, form) : await createQuiz(form);
      navigate(`/teacher/quizzes/${savedQuiz._id || quizId}/edit`, { replace: true });
    } finally {
      setSaving(false);
    }
  }

  async function handleQuestionSubmit(event) {
    event.preventDefault();
    if (!quizId) {
      return;
    }

    setSaving(true);
    try {
      const question = await addQuestion(quizId, {
        ...questionForm,
        points: Number(questionForm.points)
      });
      setQuestions((current) => [...current, question]);
      setQuestionForm({ text: '', options: ['Option 1', 'Option 2'], correctOptionIndex: 0, points: 1, explanation: '' });
    } finally {
      setSaving(false);
    }
  }

  function updateOption(index, value) {
    setQuestionForm((current) => {
      const nextOptions = [...current.options];
      nextOptions[index] = value;
      return { ...current, options: nextOptions };
    });
  }

  return (
    <div className="stack">
      <section className="section-card">
        <h2>{quizId ? 'Edit quiz' : 'Create quiz'}</h2>
        <form className="form-grid" onSubmit={handleQuizSubmit}>
          <Input id="title" label="Title" value={form.title} onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))} required />
          <TextArea id="description" label="Description" rows={4} value={form.description} onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))} />
          <Input id="timeLimitMinutes" label="Time limit (minutes)" type="number" min="1" value={form.timeLimitMinutes} onChange={(event) => setForm((current) => ({ ...current, timeLimitMinutes: Number(event.target.value) }))} />
          <Select id="isPublished" label="Publish status" value={String(form.isPublished)} onChange={(event) => setForm((current) => ({ ...current, isPublished: event.target.value === 'true' }))}>
            <option value="false">Draft</option>
            <option value="true">Published</option>
          </Select>
          <div className="actions-row">
            <Button type="submit" disabled={saving}>{saving ? 'Saving...' : 'Save quiz'}</Button>
          </div>
        </form>
      </section>

      {quizId ? (
        <section className="section-card">
          <h2>Add question</h2>
          <form className="form-grid" onSubmit={handleQuestionSubmit}>
            <TextArea id="questionText" label="Question" rows={3} value={questionForm.text} onChange={(event) => setQuestionForm((current) => ({ ...current, text: event.target.value }))} />
            <Input id="option1" label="Option 1" value={questionForm.options[0]} onChange={(event) => updateOption(0, event.target.value)} />
            <Input id="option2" label="Option 2" value={questionForm.options[1]} onChange={(event) => updateOption(1, event.target.value)} />
            <Input id="points" label="Points" type="number" min="1" value={questionForm.points} onChange={(event) => setQuestionForm((current) => ({ ...current, points: Number(event.target.value) }))} />
            <Input id="correctOptionIndex" label="Correct option index" type="number" min="0" value={questionForm.correctOptionIndex} onChange={(event) => setQuestionForm((current) => ({ ...current, correctOptionIndex: Number(event.target.value) }))} />
            <TextArea id="explanation" label="Explanation" rows={3} value={questionForm.explanation} onChange={(event) => setQuestionForm((current) => ({ ...current, explanation: event.target.value }))} />
            <div className="actions-row">
              <Button type="submit" disabled={saving}>{saving ? 'Adding...' : 'Add question'}</Button>
            </div>
          </form>
        </section>
      ) : null}

      {questions.length ? (
        <section className="section-card">
          <h2>Questions</h2>
          <div className="stack">
            {questions.map((question) => (
              <Card key={question._id || question.id} className="question-card compact">
                <strong>{question.text}</strong>
                <p>{question.options?.join(' • ')}</p>
              </Card>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
