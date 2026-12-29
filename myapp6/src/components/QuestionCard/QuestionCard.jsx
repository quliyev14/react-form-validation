import { memo } from "react";
import "./QuestionCard.css";

function QuestionCard({ number, text }) {
  return (
    <div className="question-card">
      <h3>Question {number}</h3>
      <p>{text}</p>
    </div>
  );
}

export default memo(QuestionCard);