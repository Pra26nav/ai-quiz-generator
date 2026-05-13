import { RotateCcw, Home, CheckCircle, XCircle, HelpCircle } from "lucide-react";

export default function Results({ quiz, answers, score, onReset, onRetake }) {
  const grade =
    score.percent >= 80 ? { label: "Excellent", color: "var(--success)" } :
    score.percent >= 60 ? { label: "Good", color: "var(--accent2)" } :
    score.percent >= 40 ? { label: "Needs Work", color: "var(--accent)" } :
    { label: "Keep Studying", color: "var(--danger)" };

  return (
    <div>
      {/* Score card */}
      <div className="card" style={{ marginBottom: "2rem", textAlign: "center", padding: "2rem" }}>
        <div style={{
          fontSize: "64px", fontFamily: "var(--font-display)",
          fontWeight: 800, lineHeight: 1,
          color: grade.color,
          textShadow: `0 0 40px ${grade.color}55`,
          marginBottom: "8px",
        }}>
          {score.percent}%
        </div>
        <div style={{ fontSize: "14px", color: grade.color, fontWeight: 700, marginBottom: "6px" }}>
          {grade.label}
        </div>
        <div style={{ color: "var(--text-muted)", fontSize: "13px" }}>
          {score.correct} / {score.total} correct
          <span style={{ fontSize: "11px", marginLeft: "8px" }}>
            (short answers graded by length)
          </span>
        </div>

        <div style={{ display: "flex", gap: "10px", justifyContent: "center", marginTop: "1.5rem" }}>
          <button className="btn-primary" onClick={onRetake}>
            <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <RotateCcw size={13} /> Retake
            </span>
          </button>
          <button className="btn-ghost" onClick={onReset}>
            <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <Home size={13} /> New Quiz
            </span>
          </button>
        </div>
      </div>

      {/* MCQ Review */}
      <ReviewSection label="Multiple Choice Review">
        {quiz.mcq.map((q, i) => {
          const userAns = answers[q.id]?.trim().toUpperCase();
          const correct = q.correct.trim().toUpperCase();
          const isCorrect = userAns === correct;
          return (
            <ReviewItem key={q.id} num={i + 1} isCorrect={isCorrect} unanswered={!userAns}>
              <p style={{ fontSize: "13px", marginBottom: "6px" }}>{q.question}</p>
              <div style={{ fontSize: "12px", display: "flex", gap: "16px", flexWrap: "wrap" }}>
                <span>Your answer: <strong style={{ color: isCorrect ? "var(--success)" : "var(--danger)" }}>{userAns || "—"}</strong></span>
                <span>Correct: <strong style={{ color: "var(--success)" }}>{correct}</strong></span>
              </div>
              <p style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "6px" }}>
                💡 {q.explanation}
              </p>
            </ReviewItem>
          );
        })}
      </ReviewSection>

      {/* T/F Review */}
      <ReviewSection label="True / False Review">
        {quiz.true_false.map((q, i) => {
          const userAns = answers[q.id];
          const correct = String(q.correct);
          const isCorrect = userAns === correct;
          return (
            <ReviewItem key={q.id} num={i + 1} isCorrect={isCorrect} unanswered={!userAns}>
              <p style={{ fontSize: "13px", marginBottom: "6px" }}>{q.question}</p>
              <div style={{ fontSize: "12px", display: "flex", gap: "16px", flexWrap: "wrap" }}>
                <span>Your answer: <strong style={{ color: isCorrect ? "var(--success)" : "var(--danger)", textTransform: "capitalize" }}>{userAns || "—"}</strong></span>
                <span>Correct: <strong style={{ color: "var(--success)", textTransform: "capitalize" }}>{correct}</strong></span>
              </div>
              <p style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "6px" }}>
                💡 {q.explanation}
              </p>
            </ReviewItem>
          );
        })}
      </ReviewSection>

      {/* Short Answer Review */}
      <ReviewSection label="Short Answer Review">
        {quiz.short_answer.map((q, i) => (
          <ReviewItem key={q.id} num={i + 1} isCorrect={null} unanswered={false}>
            <p style={{ fontSize: "13px", marginBottom: "8px" }}>{q.question}</p>
            <div style={{ marginBottom: "8px" }}>
              <p style={{ fontSize: "11px", color: "var(--text-muted)", marginBottom: "4px" }}>YOUR ANSWER:</p>
              <p style={{ fontSize: "12px", color: "var(--text)", background: "var(--surface2)", padding: "8px 10px", borderRadius: "var(--radius-sm)" }}>
                {answers[q.id] || <em style={{ color: "var(--text-muted)" }}>No answer given</em>}
              </p>
            </div>
            <div>
              <p style={{ fontSize: "11px", color: "var(--text-muted)", marginBottom: "4px" }}>SAMPLE ANSWER:</p>
              <p style={{ fontSize: "12px", color: "var(--accent2)", background: "rgba(247,194,106,0.06)", padding: "8px 10px", borderRadius: "var(--radius-sm)", borderLeft: "2px solid var(--accent2)" }}>
                {q.sample_answer}
              </p>
            </div>
          </ReviewItem>
        ))}
      </ReviewSection>
    </div>
  );
}

function ReviewSection({ label, children }) {
  return (
    <div style={{ marginBottom: "2rem" }}>
      <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "14px", marginBottom: "1rem", paddingBottom: "0.6rem", borderBottom: "1px solid var(--border)" }}>
        {label}
      </h3>
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {children}
      </div>
    </div>
  );
}

function ReviewItem({ num, isCorrect, unanswered, children }) {
  const icon =
    isCorrect === null ? <HelpCircle size={15} color="var(--accent2)" /> :
    isCorrect ? <CheckCircle size={15} color="var(--success)" /> :
    <XCircle size={15} color="var(--danger)" />;

  return (
    <div className="card" style={{
      padding: "1rem 1.25rem",
      borderColor: isCorrect === null ? "var(--border)" : isCorrect ? "rgba(106,247,160,0.2)" : "rgba(247,106,106,0.2)",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
        {icon}
        <span style={{ fontSize: "10px", fontWeight: 600, color: "var(--text-muted)", letterSpacing: "0.1em", textTransform: "uppercase" }}>
          Q{num}
        </span>
      </div>
      {children}
    </div>
  );
}
