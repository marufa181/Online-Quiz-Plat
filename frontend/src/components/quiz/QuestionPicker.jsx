export default function QuestionPicker({ questions, answers, onChange }) {
  return (
    <div className="question-stack">
      {questions.map((question, index) => (
        <article key={question.id} className="question-card">
          <div className="question-header">
            <strong>{index + 1}. {question.text}</strong>
            <span className="pill">{question.points} pts</span>
          </div>
          <div className="option-grid">
            {question.options.map((option, optionIndex) => {
              const checked = answers[String(question.id)] === optionIndex;
              return (
                <button
                  type="button"
                  key={`${question.id}-${optionIndex}`}
                  className={checked ? 'option option-selected' : 'option'}
                  onClick={() => onChange(question.id, optionIndex)}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </article>
      ))}
    </div>
  );
}
