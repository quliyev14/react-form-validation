import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import QuestionForm from "../QuestionForm/QuestionForm";
import { LIMITS, quizSchema } from "../../schemas/quizSchema";
import "./CreateQuiz.css";

const emptyQuestion = () => ({
  text: "",
  options: ["", "", "", ""],
  answer: -1,
  explanation: "",
});

export default function CreateQuiz({ onSave, onBack }) {
  const {
    register,
    control,
    handleSubmit,
    trigger,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(quizSchema),
    defaultValues: { title: "", questions: [emptyQuestion()] },
  });

  // useFieldArray formdaki suallarin siyahisini saxlayir ve manual olaraq idare etmirik daha rahat olur
  const { fields, append, remove } = useFieldArray({ control, name: "questions" });

  const addQuestion = async () => {
    const valid = await trigger(`questions.${fields.length - 1}`);
    if (valid) append(emptyQuestion());
  };

  const questionsError = errors.questions?.root?.message ?? errors.questions?.message;

  return (
    <form className="panel create-quiz" onSubmit={handleSubmit(onSave)} noValidate>
      <h2>Create your quiz</h2>

      <input className="field" placeholder="Quiz title" {...register("title")} />
      {errors.title && <small className="error">{errors.title.message}</small>}

      {
        fields.map((field, i) => (
          <QuestionForm key={field.id} id={field.id} index={i} register={register} control={control}
            errors={errors.questions?.[i]} onRemove={fields.length > 1 ? () => remove(i) : undefined} />
        ))
      }

      {
        questionsError &&
          <small className="error">{questionsError}</small>
      }

      <div className="create-actions">
        <button type="button" className="btn" onClick={onBack}>Back</button>
        <button type="button" className="btn" onClick={addQuestion}
          disabled={fields.length >= LIMITS.maxQuestions} >
          Add another question
        </button>
        <button type="submit" className="btn primary">Save quiz</button>
      </div>
    </form>
  );
}