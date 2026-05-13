import { CheckSquare, ToggleLeft, FileText, Send } from "lucide-react";

export default function QuizCard({ quiz, answers, onAnswer, onSubmit }) {
  const totalQ = quiz.mcq.length + quiz.true_false.length + quiz.short_answer.length;
  const answered = Object.keys(answers).filter((k) => answers[k]?.toString().trim()).length;
  const progress = Math.round((answered / totalQ) * 100);

  return (
    <div>
      {/* Topic + Progress */}
      <div style={{ marginBottom: "1.75rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "20px" }}>
            {quiz.topic}
          </span>
          <span style={{ color: "var(--text-muted)", fontSize: "12px" }}>
            {answered}/{totalQ} answered
          </span>
        </div>
        <div style={{ height: 4, background: "var(--surface2)", borderRadius: 2 }}>
          <div style={{
            height: "100%", width: `${progress}%`,
            background: "var(--accent)", borderRadius: 2,
            transition: "width 0.3s ease",
          }} />
        </div>
      </div>

      {/* MCQ Section */}
      <Section icon={<CheckSquare size={15} />} label="Multiple Choice" count={quiz.mcq.length}>
        {quiz.mcq.map((q, i) => (
          <QuestionBlock key={q.id} num={i + 1}>
            <p style={{ marginBottom: "0.75rem", fontSize: "14px" }}>{q.question}</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              {q.options.map((opt) => {
                const letter = opt.charAt(0).toUpperCase();
                const selected = answers[q.id] === letter;
                return (
                  <button
                    key={opt}
                    onClick={() => onAnswer(q.id, letter)}
                    style={{
                      textAlign: "left", padding: "9px 14px",
                      borderRadius: "var(--radius-sm)",
                      border: `1px solid ${selected ? "var(--accent)" : "var(--border)"}`,
                      background: selected ? "rgba(124,106,247,0.12)" : "var(--surface2)",
                      color: selected ? "var(--accent)" : "var(--text)",
                      fontSize: "13px", transition: "all 0.15s",
                    }}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </QuestionBlock>
        ))}
      </Section>

      {/* True/False Section */}
      <Section icon={<ToggleLeft size={15} />} label="True / False" count={quiz.true_false.length}>
        {quiz.true_false.map((q, i) => (
          <QuestionBlock key={q.id} num={i + 1}>
            <p style={{ marginBottom: "0.75rem", fontSize: "14px" }}>{q.question}</p>
            <div style={{ display: "flex", gap: "8px" }}>
              {["true", "false"].map((val) => {
                const selected = answers[q.id] === val;
                return (
                  <button
                    key={val}
                    onClick={() => onAnswer(q.id, val)}
                    style={{
                      padding: "8px 24px",
                      borderRadius: "var(--radius-sm)",
                      border: `1px solid ${selected ? (val === "true" ? "var(--success)" : "var(--danger)") : "var(--border)"}`,
                      background: selected
                        ? val === "true" ? "rgba(106,247,160,0.1)" : "rgba(247,106,106,0.1)"
                        : "var(--surface2)",
                      color: selected
                        ? val === "true" ? "var(--success)" : "var(--danger)"
                        : "var(--text-muted)",
                      fontSize: "13px", fontWeight: 600,
                      textTransform: "capitalize",
                      transition: "all 0.15s",
                    }}
                  >
                    {val}
                  </button>
                );
              })}
            </div>
          </QuestionBlock>
        ))}
      </Section>

      {/* Short Answer Section */}
      <Section icon={<FileText size={15} />} label="Short Answer" count={quiz.short_answer.length}>
        {quiz.short_answer.map((q, i) => (
          <QuestionBlock key={q.id} num={i + 1}>
            <p style={{ marginBottom: "0.75rem", fontSize: "14px" }}>{q.question}</p>
            <textarea
              value={answers[q.id] || ""}
              onChange={(e) => onAnswer(q.id, e.target.value)}
              placeholder="Write your answer here (2–3 sentences)..."
              rows={3}
              style={{
                width: "100%", padding: "10px 12px",
                background: "var(--surface2)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius-sm)",
                color: "var(--text)", fontSize: "13px",
                resize: "vertical", lineHeight: 1.6,
                transition: "border-color 0.2s",
              }}
              onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
              onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
            />
          </QuestionBlock>
        ))}
      </Section>

      {/* Submit */}
      <div style={{ marginTop: "1.5rem", display: "flex", alignItems: "center", gap: "12px" }}>
        <button className="btn-primary" onClick={onSubmit}>
          <span style={{ display: "flex", alignItems: "center", gap: "7px" }}>
            <Send size={14} />
            Submit Quiz
          </span>
        </button>
        {answered < totalQ && (
          <span style={{ color: "var(--text-muted)", fontSize: "12px" }}>
            {totalQ - answered} questions unanswered
          </span>
        )}
      </div>
    </div>
  );
}

function Section({ icon, label, count, children }) {
  return (
    <div style={{ marginBottom: "2rem" }}>
      <div style={{
        display: "flex", alignItems: "center", gap: "7px",
        marginBottom: "1rem", paddingBottom: "0.6rem",
        borderBottom: "1px solid var(--border)",
      }}>
        <span style={{ color: "var(--accent)" }}>{icon}</span>
        <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "14px" }}>
          {label}
        </span>
        <span className="tag" style={{ marginLeft: "auto" }}>{count}q</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {children}
      </div>
    </div>
  );
}

function QuestionBlock({ num, children }) {
  return (
    <div className="card" style={{ padding: "1rem 1.25rem" }}>
      <span style={{
        fontSize: "10px", fontWeight: 600, color: "var(--accent)",
        letterSpacing: "0.1em", textTransform: "uppercase", display: "block",
        marginBottom: "6px",
      }}>
        Q{num}
      </span>
      {children}
    </div>
  );
}
