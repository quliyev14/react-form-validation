import { memo, useState } from "react";
import "./Navigator.css";

function Navigator({ total, current, answers, onJump }) {
  const [help, setHelp] = useState(false);

  const indexes = [...Array(total).keys()];

  const getClass = (i) => {
    let name = "dot";
    
    if (answers[i] !== undefined) name += " answered";
    if (i === current) name += " current";
    
    return name;
  };

  return (
    <div className="navigator">
      <div className="navigator-head">
        <span>Question {current + 1}/{total}</span>
        <button onClick={() => setHelp((h) => !h)}>Need Help?</button>
      </div>
      {
        help && (
          <>
            <p>Blue: answered. Red: not answered.</p>
            <p>Click a number to jump to that question.</p>
          </>
        )
      }
    <div className="navigator-grid">
      {
        indexes.map((i) => (
          <button key={i} className={getClass(i)} onClick={() => onJump(i)}>
            {i + 1}
          </button>
        ))
      }
    </div>
    </div>
  );
}

export default memo(Navigator);