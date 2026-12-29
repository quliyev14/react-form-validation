import "./QuizList.css";

export default function QuizList({ quizzes, onSelect, onBack }) {
  return (
    <section className="panel center">
      <h2>Choose a quiz</h2>
      <div className="quiz-list">
        {
          quizzes.map((quiz) => (
            <button key={quiz.id} className="btn quiz-item" onClick={() => onSelect(quiz.id)}>
              <strong>{quiz.title}</strong>
              <span>{quiz.questions.length} questions</span>
            </button>
          ))
        }
      </div>
      <button className="btn" onClick={onBack}>Back</button>
    </section>
  );
}