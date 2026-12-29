 import { useEffect, useState } from "react";
import Home from "./components/Home/Home";
import QuizList from "./components/QuizList/QuizList";
import Quiz from "./components/Quiz/Quiz";
import CreateQuiz from "./components/CreateQuiz/CreateQuiz";
import initialQuizzes from "./data/quizzes";
import { quizSchema } from "./schemas/quizSchema";
import "./App.css";

const STORAGE_KEY = "my-quizzes";

const loadQuizzes = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [];
    const valid = saved.filter((q) => quizSchema.safeParse(q).success);

    return [...initialQuizzes, ...valid];
  }
  catch {
    return initialQuizzes;
  }
};

export default function App() {
  const [quizzes, setQuizzes] = useState(loadQuizzes);
  const [page, setPage] = useState("home");
  const [activeId, setActiveId] = useState(null);

  const activeQuiz = quizzes.find((q) => q.id === activeId);

  useEffect(() => {
    const own = quizzes.filter((q) => q.id.startsWith("user-"));

    localStorage.setItem(STORAGE_KEY, JSON.stringify(own));
  }, [quizzes]);

  const startQuiz = (id) => {
    setActiveId(id);
    setPage("quiz");
  };

  const saveQuiz = (quiz) => {
    setQuizzes((prev) => [...prev, { ...quiz, id: `user-${Date.now()}` }]);
    setPage("list");
  };

  return (
    <main className="app">
      <h1 className="app-title">Welcome Quiz Application</h1>

      {
        page === "home" && (
          <Home onCreate={() => setPage("create")} onSolve={() => setPage("list")} />
        )
      }

      {
        page === "list" && (
          <QuizList quizzes={quizzes} onSelect={startQuiz} onBack={() => setPage("home")} />
        )
      }

      {
        page === "quiz" && activeQuiz && (
          <Quiz key={activeQuiz.id} quiz={activeQuiz} onExit={() => setPage("list")} />
        )
      }

      {
        page === "create" && (
          <CreateQuiz onSave={saveQuiz} onBack={() => setPage("home")} />
        )
      }
    </main>
  );
}