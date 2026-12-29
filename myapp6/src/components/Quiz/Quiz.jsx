import { useCallback, useState } from "react";
import QuestionCard from "../QuestionCard/QuestionCard";
import Options from "../Options/Options";
import Navigator from "../Navigator/Navigator";
import Result from "../Result/Result";
import "./Quiz.css";

export default function Quiz({ quiz, onExit }) {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const total = quiz.questions.length;
  const question = quiz.questions[current];
  const goTo = useCallback((index) => setCurrent(index), []);

  const submit = () => {
    const left = total - Object.keys(answers).length;

    if (left > 0 && !window.confirm(`${left} question(s) unanswered. Submit anyway?`)) return;
    
    setSubmitted(true);
  };

  const retry = () => {
    setAnswers({});
    setCurrent(0);
    setSubmitted(false);
  };

  if (submitted) {
    return <Result quiz={quiz} answers={answers} onRetry={retry} onExit={onExit} />;
  }

  return (
    <section className="panel">
      <h2 className="quiz-title">{quiz.title}</h2>
      <div className="quiz-layout">
        <div>
          <QuestionCard number={current + 1} text={question.text} />
          <Options options={question.options} selected={answers[current]}
            onSelect={(i) => setAnswers((prev) => ({ ...prev, [current]: i }))} />
          <div className="quiz-actions">
            <button className="btn" disabled={current === 0} onClick={() => goTo(current - 1)}>Prev</button>
            <button className="btn" disabled={current === total - 1} onClick={() => goTo(current + 1)}>Next</button>
            <button className="btn primary" onClick={submit}>Submit</button>
          </div>
        </div>
        <Navigator total={total} current={current} answers={answers} onJump={goTo} />
      </div>
      <button className="btn quiz-exit" onClick={onExit}>Back to quizzes</button>
    </section>
  );
}