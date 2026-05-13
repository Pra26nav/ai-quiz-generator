import { useState } from "react";
import { Toaster } from "react-hot-toast";
import URLInput from "./components/URLInput";
import Loader from "./components/Loader";
import QuizCard from "./components/QuizCard";
import Results from "./components/Results";
import "./index.css";

export default function App() {
  const [stage, setStage] = useState("input"); // input | loading | quiz | results
  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);

  const handleQuizReady = (quizData) => {
    setQuiz(quizData);
    setAnswers({});
    setScore(null);
    setStage("quiz");
  };

  const handleAnswer = (id, value) => {
    setAnswers((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = () => {
    let correct = 0;
    let total = 0;

    quiz.mcq.forEach((q) => {
      total++;
      const userAns = answers[q.id]?.trim().toUpperCase();
      const correctAns = q.correct.trim().toUpperCase();
      if (userAns === correctAns) correct++;
    });

    quiz.true_false.forEach((q) => {
      total++;
      const userAns = answers[q.id];
      if (userAns === String(q.correct)) correct++;
    });

    // short answer = not auto-graded, counted as attempted
    quiz.short_answer.forEach((q) => {
      total++;
      if (answers[q.id]?.trim().length > 10) correct++;
    });

    setScore({ correct, total, percent: Math.round((correct / total) * 100) });
    setStage("results");
  };

  const handleReset = () => {
    setStage("input");
    setQuiz(null);
    setAnswers({});
    setScore(null);
  };

  const handleRetake = () => {
    setAnswers({});
    setScore(null);
    setStage("quiz");
  };

  return (
    <div>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#1a1a24",
            color: "#e8e8f0",
            border: "1px solid #2a2a3a",
            fontFamily: "DM Mono, monospace",
            fontSize: "13px",
          },
        }}
      />

      {/* Header */}
      <header style={{ marginBottom: "2.5rem", paddingTop: "1rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px" }}>
          <span style={{
            background: "var(--accent)",
            width: 10, height: 10,
            borderRadius: "50%",
            display: "inline-block",
            boxShadow: "0 0 12px var(--accent)"
          }} />
          <span className="tag">AI Quiz Generator</span>
        </div>
        <h1 style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(2rem, 5vw, 3.2rem)",
          fontWeight: 800,
          lineHeight: 1.1,
          letterSpacing: "-0.02em",
          color: "var(--text)"
        }}>
          Turn any lecture<br />
          <span style={{ color: "var(--accent)" }}>into a quiz.</span>
        </h1>
        <p style={{ color: "var(--text-muted)", marginTop: "0.75rem", fontSize: "13px" }}>
          Paste a YouTube URL → Whisper transcribes → Claude generates MCQ, True/False & Short Answer
        </p>
      </header>

      {/* Stages */}
      {stage === "input" && (
        <URLInput onLoading={() => setStage("loading")} onQuizReady={handleQuizReady} />
      )}
      {stage === "loading" && <Loader />}
      {stage === "quiz" && quiz && (
        <QuizCard
          quiz={quiz}
          answers={answers}
          onAnswer={handleAnswer}
          onSubmit={handleSubmit}
        />
      )}
      {stage === "results" && quiz && score && (
        <Results
          quiz={quiz}
          answers={answers}
          score={score}
          onReset={handleReset}
          onRetake={handleRetake}
        />
      )}
    </div>
  );
}
