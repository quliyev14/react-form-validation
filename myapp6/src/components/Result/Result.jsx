import { useEffect, useMemo, useState } from "react";
import "./Result.css";

export default function Result({ quiz, answers, onRetry, onExit }) {
  const score = useMemo(
    () => quiz.questions.filter((q, i) => answers[i] === q.answer).length,
    [quiz, answers]
  );

  const target = Math.round((score / quiz.questions.length) * 100);
  const [percent, setPercent] = useState(0);
  const done = percent >= target;

  useEffect(() => {
    if (percent >= target) return;

    const timer = setTimeout(() => setPercent((p) => Math.min(p + 2, target)), 30);

    return () => clearTimeout(timer);
  }, [percent, target]);

  return (
    <section className="panel center">
      <h2>{quiz.title} result</h2>
      <div className="score-ring" style={{ "--p": percent }}>
        <span>{percent}%</span>
      </div>
      {
        done && (
          <>
            <p>You got {score} of {quiz.questions.length} correct.</p>
            <ul className="review">
              {
                quiz.questions.map((q, i) => (
                  <li key={q.text} className={answers[i] === q.answer ? "right" : "wrong"}>
                    <strong>{i + 1}. {q.text}</strong>
                    <p>Your answer: {q.options[answers[i]] ?? "none"}. Correct: {q.options[q.answer]}.</p>
                    { q.explanation && <p>Explanation: {q.explanation}</p> }
                  </li>
                ))
              }
            </ul>
            <div className="result-actions">
              <button className="btn" onClick={onRetry}>Try again</button>
              <button className="btn primary" onClick={onExit}>Other quizzes</button>
            </div>
          </>
        )
      }
    </section>
  );
}