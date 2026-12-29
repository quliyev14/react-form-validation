import "./Options.css";

export default function Options({ options, selected, onSelect }) {
  return (
    <>
      {
        options.map((option, i) => (
          <button key={option} className={`option ${selected === i ? "selected" : ""}`}
              aria-pressed={selected === i} onClick={() => onSelect(i)}>
            {option}
          </button>
        ))
      }
    </>
  );
}