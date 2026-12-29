import { useController } from "react-hook-form";
import "./QuestionForm.css";

const ErrorText = ({ message }) =>
  message ? <small className="error">{message}</small> : null;

export default function QuestionForm({ id, index, register, control, errors, onRemove }) {
  const name = `questions.${index}`;
  // useController form daki bir saheninin deyerini oxumaq ve deyismek ucun istifade olunur
  const { field: answer } = useController({ control, name: `${name}.answer` });

  return (
    <div className="question-form">
      <h3>Question {index + 1}</h3>

      <textarea placeholder="Write your question" {...register(`${name}.text`)} />
      <ErrorText message={errors?.text?.message} />

      <p>Write 4 options and select the correct one:</p>

      {
        [0, 1, 2, 3].map((i) => (
          <div key={i}>
            <div className="option-row">
              <input type="radio" name={`answer-${id}`} aria-label={`Option ${i + 1} is correct`}
                checked={answer.value === i} onChange={() => answer.onChange(i)} />
              <input className="field" placeholder={`Option ${i + 1}`}
                {...register(`${name}.options.${i}`)} />
            </div>
            <ErrorText message={errors?.options?.[i]?.message} />
          </div>
        ))
      }
      <ErrorText message={errors?.options?.root?.message ?? errors?.options?.message} />
      <ErrorText message={errors?.answer?.message} />

      <input className="field" placeholder="Explanation (optional)" {...register(`${name}.explanation`)} />
      <ErrorText message={errors?.explanation?.message} />

      {
        onRemove && (
          <button type="button" className="btn" onClick={onRemove}>Remove question</button>
        )
      }
    </div>
  );
}